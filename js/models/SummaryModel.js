/* MODEL: cards do Resumo e conteúdo fixo da aba */
App.models.Summary = {
  cards: function () {
    var days = Math.max(0, App.models.Date.daysToRelease());
    var E = App.models.Economy, f = App.utils.formatNumber;
    var one = E.convert(1, E.indexOf("Divine Orb"));
    var divine = "≈ " + f(one.chaos) + " Chaos / ~" + f(one.exalted) + " Exalted";
    return App.data.summary.map(function (c) {
      return {
        label: c.label,
        note: c.note.replace("{ecoDate}", App.utils.formatDate(E.updatedOn())),
        value: c.value.replace("{dias}", days).replace("{divine}", divine)
      };
    });
  },
  news: function () { return App.data.content.news; }
};
