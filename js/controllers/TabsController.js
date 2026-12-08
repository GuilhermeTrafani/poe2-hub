/* CONTROLLER: abas. A aba ativa fica no endereço (#b, #f...), então dá para favoritar e o botão voltar funciona. */
App.controllers.Tabs = {
  init: function () {
    var self = this, $ = App.utils.$;
    $("tabs").addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-t]");
      if (!btn) return;
      self.show(btn.dataset.t);
      try { history.replaceState(null, "", "#" + btn.dataset.t); } catch (err) { /* abrindo de file:// em alguns navegadores */ }
    });
    var start = location.hash.replace("#", "");
    if (start && document.querySelector('#tabs [data-t="' + start + '"]')) this.show(start);
  },
  show: function (tab) {
    var all = App.utils.all;
    App.utils.setActive(all("#tabs button"), document.querySelector('#tabs [data-t="' + tab + '"]'), "aria-current");
    all("main section").forEach(function (s) { s.classList.toggle("on", s.id === "tab-" + tab); });
    window.scrollTo(0, 0);
  }
};
