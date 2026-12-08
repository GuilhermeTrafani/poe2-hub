/* VIEW: aba Resumo (destaque do 1.0, indicadores e novidades) */
App.views.Summary = {
  render: function () {
    var $ = App.utils.$, C = App.components, M = App.models, d = M.Release.daysLeft();
    var num = d > 0 ? '<div class="hero-num">' + d + "</div>" : "";
    var title = d > 1 ? "dias para o PoE 2 1.0" : d === 1 ? "dia para o PoE 2 1.0" : d === 0 ? "Hoje é o lançamento do PoE 2 1.0" : "O PoE 2 1.0 já foi lançado";
    $("hero").innerHTML = '<div class="hero">' + num + '<div class="hero-text"><h2>' + title + "</h2><p>" + M.Release.launchNote() + "</p></div></div>";
    $("summary-cards").innerHTML = C.Stats(M.Summary.cards().slice(1));
    $("news").innerHTML = M.Summary.news().join("");
    var auto = App.models.Economy.meta();
    $("update-note").innerHTML = "<b>Como atualizar:</b> " + (auto
      ? "os preços da aba Economia são atualizados automaticamente (script em tools/). "
      : "") + "Novidades, builds, farms e lançamento 1.0 são de " + App.utils.formatDate(App.config.updated) +
      " e são editados à mão em js/data ou por pedido no chat. O aviso no topo muda quando passarem " + App.config.staleAfterDays + " dias.";
  }
};
