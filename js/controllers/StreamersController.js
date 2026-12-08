/* CONTROLLER: filtro de idioma da aba Streamers */
App.controllers.Streamers = {
  lang: "all",
  init: function () {
    var self = this;
    App.views.Streamers.renderStatic();
    App.utils.$("streamers-filter").addEventListener("click", function (e) {
      if (e.target.tagName !== "BUTTON") return;
      App.utils.setActive(App.utils.all("#streamers-filter button"), e.target);
      self.lang = e.target.dataset.l;
      self.update();
    });
    this.update();
  },
  update: function () { App.views.Streamers.renderList(App.models.Streamers.list(this.lang)); }
};
