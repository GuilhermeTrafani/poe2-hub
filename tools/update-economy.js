#!/usr/bin/env node
/*
 * Atualiza js/data/economy.js e data/economy.json com os preços da API pública de economia do poe.ninja (PoE 2).
 * Documentação: https://poe.ninja/docs/api
 *
 * Uso:
 *   node tools/update-economy.js              atualiza o arquivo
 *   node tools/update-economy.js --dry-run    só mostra o que seria gravado
 *   node tools/update-economy.js --reset-trend zera o histórico do gráfico (use no início de uma liga nova)
 *
 * Requer Node 18 ou mais novo. Não tem dependências.
 * Variáveis opcionais: LEAGUE (id da liga; padrão = liga atual da API), LEAGUE_START (AAAA-MM-DD),
 * CONTACT (seu contato, vai no User-Agent como a documentação pede).
 *
 * Se a resposta da API não tiver o formato esperado, o script para com erro e NÃO altera o arquivo.
 */
const fs = require("fs");
const path = require("path");

const BASE = process.env.NINJA_BASE || "https://poe.ninja";
const LEAGUE_START = process.env.LEAGUE_START || "2026-09-05"; // dia 0 do gráfico
const MAX_ROWS = 30;       // moedas na tabela (as de maior volume)
const MAX_TREND = 14;      // pontos guardados no gráfico
const UA = "poe2-hub/1.0 (projeto pessoal; " + (process.env.CONTACT || "sem contato informado") + ")";
const FILE = path.join(__dirname, "..", "js", "data", "economy.js");          // usado ao abrir direto do disco
const FILE_JSON = path.join(__dirname, "..", "data", "economy.json");           // buscado ao vivo pela página
const DRY = process.argv.includes("--dry-run");
const RESET = process.argv.includes("--reset-trend");
const REQUIRED = ["Divine Orb", "Chaos Orb", "Exalted Orb"]; // o conversor do site depende destas
const ID_NAMES = { divine: "Divine Orb", chaos: "Chaos Orb", exalted: "Exalted Orb" };
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

async function getJson(p) {
  const res = await fetch(BASE + p, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!res.ok) throw new Error("HTTP " + res.status + " em " + p);
  return res.json();
}

/* "items" pode vir como lista ou como mapa: devolve { id: nome } */
function nameMap(items) {
  var m = {};
  if (Array.isArray(items)) items.forEach(function (i) { if (i && i.id != null) m[i.id] = i.name || i.text || String(i.id); });
  else if (items && typeof items === "object") Object.keys(items).forEach(function (k) { var v = items[k]; m[k] = (v && (v.name || v.text)) || k; });
  return m;
}

function sig(n) { return Number(n.toPrecision(5)); }

function readOld() {
  try {
    var m = fs.readFileSync(FILE, "utf8").match(/App\.data\.economy = (\{[\s\S]*\});/);
    return m ? JSON.parse(m[1]) : { currencies: [], trend: [] };
  } catch (e) { return { currencies: [], trend: [] }; }
}

async function main() {
  var leagues = await getJson("/poe2/api/economy/leagues");
  if (!Array.isArray(leagues) || !leagues.length) throw new Error("A lista de ligas veio vazia ou em formato inesperado.");
  var league = process.env.LEAGUE || leagues[0].id;

  var data = await getJson("/poe2/api/economy/exchange/current/overview?league=" + encodeURIComponent(league) + "&type=Currency");
  var core = data.core || {}, lines = data.lines;
  if (!Array.isArray(lines) || lines.length < 10) throw new Error("Poucas moedas na resposta (" + (lines ? lines.length : 0) + "). Formato mudou?");

  var names = nameMap(core.items);
  var nameOf = function (id) { return names[id] || ID_NAMES[id] || String(id); };
  var rows = lines.map(function (l) { return { name: nameOf(l.id), price: Number(l.primaryValue), vol: Number(l.volumePrimaryValue) || 0 }; })
    .filter(function (r) { return isFinite(r.price) && r.price > 0; });

  /* A moeda primária (a que serve de régua) não aparece nas linhas: ela vale 1 nela mesma */
  var primaryName = nameOf(core.primary);
  if (core.primary != null && !rows.some(function (r) { return r.name === primaryName; })) rows.push({ name: primaryName, price: 1, vol: 0 });

  var divine = rows.filter(function (r) { return r.name === "Divine Orb"; })[0];
  if (!divine) throw new Error("Divine Orb não encontrado. Nomes recebidos: " + rows.slice(0, 8).map(function (r) { return r.name; }).join(", "));

  var all = rows.map(function (r) { return { name: r.name, div: r.price / divine.price, vol: r.vol }; });
  var picked = all.slice().sort(function (a, b) { return b.vol - a.vol; }).slice(0, MAX_ROWS);
  REQUIRED.forEach(function (n) {
    var c = all.filter(function (x) { return x.name === n; })[0];
    if (!c) throw new Error("Moeda obrigatória ausente: " + n);
    if (picked.indexOf(c) < 0) picked.push(c);
  });
  var currencies = picked.sort(function (a, b) { return b.div - a.div; }).map(function (c) { return { name: c.name, div: sig(c.div) }; });

  var exalted = currencies.filter(function (c) { return c.name === "Exalted Orb"; })[0];
  var chaos = currencies.filter(function (c) { return c.name === "Chaos Orb"; })[0];
  var exPerDiv = Math.round(1 / exalted.div);

  var now = new Date();
  var point = { day: Math.round((now - new Date(LEAGUE_START + "T12:00:00")) / 864e5), ex: exPerDiv, label: now.getDate() + "/" + MONTHS[now.getMonth()] };
  var trend = RESET ? [] : (readOld().trend || []).filter(function (t) { return t.label !== point.label; });
  trend.push(point);
  trend = trend.sort(function (a, b) { return a.day - b.day; }).slice(-MAX_TREND);

  var out = { meta: { league: league, source: "poe.ninja", updatedAt: now.toISOString() }, currencies: currencies, trend: trend };
  console.log("Liga:", league, "| 1 Divine =", Math.round(1 / chaos.div * 10) / 10, "Chaos =", exPerDiv, "Exalted |", currencies.length, "moedas |", trend.length, "pontos no gráfico");
  if (DRY) { console.log("(--dry-run: nada foi gravado)"); return; }
  fs.writeFileSync(FILE, "/* DADOS: economy (gerado por tools/update-economy.js; div = valor em Divine; trend.day = dias desde o início da liga) */\nApp.data.economy = " + JSON.stringify(out, null, 2) + ";\n");
  fs.mkdirSync(path.dirname(FILE_JSON), { recursive: true });
  fs.writeFileSync(FILE_JSON, JSON.stringify(out, null, 2) + "\n");
  console.log("Gravado:", FILE, "e", FILE_JSON);
}

main().catch(function (e) { console.error("ERRO:", e.message, "\nO arquivo NÃO foi alterado."); process.exit(1); });
