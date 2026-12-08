/* VIEW: etiqueta de atualização no topo */
App.views.Header = {
  render: function () {
    var $ = App.utils.$, days = App.models.Date.daysSinceUpdate(), stale = App.models.Date.isStale();
    $("freshness").textContent = stale ? "Conteúdo de há " + days + " dias (desatualizado)" : days === 0 ? "Conteúdo atualizado hoje" : "Conteúdo de há " + days + (days === 1 ? " dia" : " dias");
    $("freshness").className = "pill " + (stale ? "wa" : "ok");
  }
};
