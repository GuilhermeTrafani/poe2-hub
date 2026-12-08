/* CONTROLLER: preços ao vivo.
   Busca o JSON de economia a cada N minutos (App.config.liveEconomy), só quando a aba está visível,
   e redesenha economia e resumo se vier um dado mais novo. Se falhar, mantém os dados embutidos. */
App.controllers.Live = {
  ok: null,        // null = ainda não tentou, true = última busca deu certo, false = falhou
  failures: 0,
  timer: null,
  lastFetch: 0,

  init: function () {
    var self = this, cfg = App.config.liveEconomy;
    /* Abrindo o arquivo direto do disco (file://) o navegador bloqueia a busca: usa só os dados embutidos */
    if (!cfg || !cfg.url || location.protocol === "file:") { this.renderStatus(); return; }
    this.tick();
    setInterval(function () { self.renderStatus(); }, 60000);       // atualiza o "há X min"
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && Date.now() - self.lastFetch > cfg.everyMinutes * 60000) self.tick();
    });
  },

  tick: function () {
    var self = this, cfg = App.config.liveEconomy, E = App.models.Economy;
    clearTimeout(this.timer);
    this.lastFetch = Date.now();
    fetch(cfg.url + "?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var before = JSON.stringify(E.meta()) + E.updatedOn();
        if (!E.replace(data)) throw new Error("formato inválido");
        if (before !== JSON.stringify(E.meta()) + E.updatedOn()) { App.controllers.Economy.refresh(); App.views.Summary.render(); }
        self.ok = true; self.failures = 0;
      })
      .catch(function () { self.ok = false; self.failures++; })
      .then(function () { self.renderStatus(); self.schedule(); });
  },

  /* Próxima checagem: a cada N minutos; se falhar, espera mais (até 6x) para não insistir */
  schedule: function () {
    var self = this, base = App.config.liveEconomy.everyMinutes * 60000;
    this.timer = setTimeout(function () { if (document.hidden) self.schedule(); else self.tick(); }, base * Math.min(1 + this.failures, 6));
  },

  renderStatus: function () {
    var el = App.utils.$("live-status"), meta = App.models.Economy.meta(), cls = "pill", txt;
    if (!meta) {   // só há os dados embutidos no site, sem horário de coleta
      txt = "Preços embutidos de " + App.utils.formatDate(App.models.Economy.updatedOn());
      cls += " wa";
    } else {
      var min = Math.max(0, Math.round((Date.now() - new Date(meta.updatedAt)) / 60000));
      var ago = min < 60 ? min + " min" : min < 1440 ? Math.round(min / 60) + " h" : Math.round(min / 1440) + " d";
      txt = (this.ok === false ? "Sem atualização, preços de há " : "Preços de há ") + ago;
      cls += (this.ok === false || min > 180) ? " wa" : " ok";
    }
    el.textContent = txt; el.className = cls;
  }
};
