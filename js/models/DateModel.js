/* MODEL: datas (atualização dos dados e contagem para o 1.0) */
App.models.Date = {
  daysSinceUpdate: function () {
    var ms = Date.now() - new Date(App.config.updated + "T12:00:00");
    return Math.max(0, Math.floor(ms / 864e5));
  },
  isStale: function () { return this.daysSinceUpdate() > App.config.staleAfterDays; },
  /* Dias de calendário até o lançamento: 3 = faltam 3 dias, 0 = é hoje, negativo = já lançou */
  daysToRelease: function () {
    var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var p = App.config.releaseDate.split("-");
    return Math.round((new Date(+p[0], +p[1] - 1, +p[2]) - today) / 864e5);
  }
};
