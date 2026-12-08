/* CONTROLLER: conversor e busca da tabela de preços */
App.controllers.Economy = {
  init: function () {
    var self = this, $ = App.utils.$;
    App.views.Economy.renderStatic();
    $("conv-amount").addEventListener("input", function () { self.convert(); });
    $("conv-currency").addEventListener("change", function () { self.convert(); });
    $("eco-search").addEventListener("input", function (e) { App.views.Economy.renderRows(App.models.Economy.rows(e.target.value)); });
    this.convert();
    App.views.Economy.renderRows(App.models.Economy.rows(""));
  },
  /* Redesenha com dados novos sem perder a moeda, o valor e a busca que o usuário já escolheu */
  refresh: function () {
    var $ = App.utils.$, E = App.models.Economy, name = E.currencies()[$("conv-currency").value].name;
    App.views.Economy.renderStatic();
    var i = E.indexOf(name);
    $("conv-currency").value = i >= 0 ? i : E.indexOf("Divine Orb");
    this.convert();
    App.views.Economy.renderRows(E.rows($("eco-search").value));
  },
  convert: function () {
    var $ = App.utils.$, amount = Math.max(0, parseFloat($("conv-amount").value) || 0);   // sem valores negativos
    App.views.Economy.renderConversion(App.models.Economy.convert(amount, $("conv-currency").value));
  }
};
