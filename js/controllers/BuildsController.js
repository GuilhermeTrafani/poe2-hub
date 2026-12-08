/* CONTROLLER: filtros e busca da aba Builds */
App.controllers.Builds = {
  state: { type: "all", query: "" },
  init: function () {
    var self = this, $ = App.utils.$;
    App.views.Builds.renderNotice();
    $("builds-filter").addEventListener("click", function (e) {
      if (e.target.tagName !== "BUTTON") return;
      App.utils.setActive(App.utils.all("#builds-filter button"), e.target);
      self.state.type = e.target.dataset.b;
      self.update();
    });
    $("builds-search").addEventListener("input", function (e) { self.state.query = e.target.value; self.update(); });
    this.update();
  },
  update: function () { App.views.Builds.renderList(App.models.Builds.search(this.state.type, this.state.query)); }
};
