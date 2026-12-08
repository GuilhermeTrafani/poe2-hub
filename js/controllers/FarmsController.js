/* CONTROLLER: alternância Atlas / Fora do Atlas */
App.controllers.Farms = {
  kind: "atlas",
  init: function () {
    var self = this;
    App.views.Farms.renderStatic();
    App.utils.$("farms-filter").addEventListener("click", function (e) {
      if (e.target.tagName !== "BUTTON") return;
      App.utils.setActive(App.utils.all("#farms-filter button"), e.target);
      self.kind = e.target.dataset.f;
      self.update();
    });
    this.update();
  },
  update: function () { App.views.Farms.renderList(this.kind, App.models.Farms.list(this.kind)); }
};
