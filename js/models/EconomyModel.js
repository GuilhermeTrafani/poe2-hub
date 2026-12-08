/* MODEL: economia (valores em Divine, conversão, tabela e tendência) */
App.models.Economy = {
  /* Troca os dados por uma versão nova (vinda do JSON ao vivo). Devolve false se o formato for inválido. */
  replace: function (obj) {
    var ok = obj && Array.isArray(obj.currencies) && Array.isArray(obj.trend) && obj.trend.length > 0 &&
      ["Divine Orb", "Chaos Orb", "Exalted Orb"].every(function (n) {
        return obj.currencies.some(function (c) { return c.name === n && c.div > 0; });
      });
    if (ok) App.data.economy = obj;
    return !!ok;
  },
  meta: function () { return App.data.economy.meta || null; },
  /* Data (AAAA-MM-DD) da última coleta de preços */
  updatedOn: function () { return this.meta() ? this.meta().updatedAt.slice(0, 10) : "2026-11-19"; },
  currencies: function () { return App.data.economy.currencies; },
  trend: function () { return App.data.economy.trend; },
  divOf: function (name) {
    var c = this.currencies().filter(function (x) { return x.name === name; })[0];
    return c ? c.div : 1;
  },
  indexOf: function (name) {
    var i = -1;
    this.currencies().forEach(function (c, k) { if (c.name === name) i = k; });
    return i;
  },
  /* Converte "amount" da moeda de índice "index" para Divine, Chaos e Exalted */
  convert: function (amount, index) {
    var div = amount * this.currencies()[index].div;
    return { divine: div, chaos: div / this.divOf("Chaos Orb"), exalted: div / this.divOf("Exalted Orb") };
  },
  rows: function (query) {
    var q = (query || "").toLowerCase(), self = this;
    return this.currencies().filter(function (c) { return c.name.toLowerCase().indexOf(q) > -1; })
      .map(function (c) { return { name: c.name, divine: c.div, chaos: c.div / self.divOf("Chaos Orb"), exalted: c.div / self.divOf("Exalted Orb") }; });
  }
};
