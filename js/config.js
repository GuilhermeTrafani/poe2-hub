/* CONFIGURAÇÃO: datas que controlam os avisos e a contagem regressiva. */
App.config = {
  updated: "2026-11-19",        // data da última atualização dos dados (AAAA-MM-DD)
  releaseDate: "2026-12-11",    // lançamento do 1.0
  staleAfterDays: 7,            // depois disso o topo mostra "Desatualizado"
  /* Preços ao vivo: a página busca este JSON a cada N minutos (a fonte, poe.ninja, atualiza ~1x por hora).
     Use um endereço do mesmo site ("data/economy.json") ou de um proxy seu. Só funciona via http(s), não em file://. */
  liveEconomy: { url: "data/economy.json", everyMinutes: 5 }
};
