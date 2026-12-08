# PoE 2 Hub (estrutura MVC)

Abra `index.html` no navegador (duplo clique). Não precisa de servidor nem de internet.

## Estrutura
```
index.html              estrutura das abas (só contêineres vazios)
css/
  base.css              TOKENS: cores (claro/escuro), tipografia, espaçamento, reset
  layout.css            menu lateral / barra inferior, seções
  components.css        painéis, listas, chips, botões, filtros, tabela, gráfico
js/
  app.js                namespace window.App
  config.js             data da atualização, data do 1.0, dias para "Desatualizado"
  data/                 DADOS: é aqui que você edita o conteúdo
    summary.js release.js builds.js farms.js streamers.js content.js  e economy.js (gerado pelo script em tools/)
  models/               MODEL: regras e consultas sobre os dados (sem HTML)
  components/           COMPONENTES: Tag, Card, Notice, List, Button, Kpis, Details...
  views/                VIEW: desenham HTML nos contêineres (sem regras)
  controllers/          CONTROLLER: eventos (cliques, busca) ligando model e view
  main.js               ponto de entrada
```

Fontes dos streamers: Streams Charts (últimos 7 dias), FollowerCharts, PoE Snipe e Twitchmetrics. Os links da Twitch são montados pelo nome do canal.

## Fluxo
Evento (controller) → pergunta ao model → entrega o resultado à view → view usa components e escreve no HTML.

## Tarefas comuns
- **Atualizar a semana:** mude `updated` em `js/config.js` e os dados em `js/data/`.
- **Nova build:** copie um bloco em `js/data/builds.js`.
- **Nova moeda:** adicione em `currencies` em `js/data/economy.js` (div = valor em Divine).
- **Nova aba:** crie `<section id="tab-y">` e um botão `data-t="y"` no `index.html`, depois model, view e controller, e registre os `<script>` no `index.html` e a chamada em `AppController.js`.
- **Identidade visual:** tokens em `css/base.css` (cor de destaque `--accent`, fontes `--font-*`, espaçamento `--s1..s7`, cantos `--r-*`).
- **Tema:** botão no topo alterna automático, claro e escuro (fica salvo no navegador).
- **Link direto:** `index.html#e` abre direto a aba Economia.

Os scripts usam o namespace `window.App` (sem módulos ES) para funcionar abrindo o arquivo direto do disco.

## Preços ao vivo (economia)
**Limite real:** o poe.ninja atualiza os preços de PoE 2 cerca de 1 vez por hora e guarda cada resposta por ~5 minutos. Então "tempo real" aqui significa: a fonte é renovada de hora em hora e a página checa a cada 5 minutos, sem recarregar.

Como funciona:
1. `tools/update-economy.js` busca os preços na API pública do poe.ninja (https://poe.ninja/docs/api) e grava `data/economy.json` e `js/data/economy.js`. Se a API mudar de formato, ele para com erro e não altera nada.
2. O workflow `.github/workflows/update-economy.yml` roda esse script de hora em hora no GitHub e faz commit.
3. Com o site hospedado (GitHub Pages), o `LiveController` busca `data/economy.json` a cada 5 minutos (só com a aba visível) e redesenha economia e resumo. O selo no topo mostra "Preços de há X min". Se a busca falhar, o site mantém os dados embutidos e avisa.

Teste o script antes: `node tools/update-economy.js --dry-run` (Node 18+).

**Hospedar:** suba a pasta para um repositório no GitHub (com `index.html` na raiz), em Settings > Pages publique a branch principal e teste o workflow em Actions > Atualizar economia > Run workflow. O GitHub pode atrasar a execução em alguns minutos e desativa agendamentos de repositórios públicos sem atividade por 60 dias: de vez em quando confira a aba Actions.

**Abrindo o `index.html` direto do disco (file://):** o navegador bloqueia a busca ao vivo, então o site usa os dados embutidos de `js/data/economy.js` e o selo fica amarelo. Para ver ao vivo localmente, rode `npx serve` na pasta.

**Outras opções:** no computador, agende `node tools/update-economy.js` (Linux: `0 * * * * cd /caminho/poe2-hub && node tools/update-economy.js`; Windows: Agendador de Tarefas com repetição de 1 hora). Para chamar a API do poe.ninja direto do navegador, a documentação deles recomenda um proxy seu com cache.

**Não é automático:** novidades, builds, farms, lançamento 1.0 e streamers (edite js/data). No início de uma liga nova, rode uma vez com `--reset-trend` e ajuste `LEAGUE_START` no script.
