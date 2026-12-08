/* CONTROLLER PRINCIPAL: inicia as telas e os controllers de cada aba */
App.controllers.App = {
  start: function () {
    App.views.Header.render();
    App.views.Summary.render();
    App.views.Release.render();
    App.views.Links.render();
    App.controllers.Theme.init();
    App.controllers.Tabs.init();
    App.controllers.Builds.init();
    App.controllers.Farms.init();
    App.controllers.Economy.init();
    App.controllers.Streamers.init();
    App.controllers.Live.init();
  }
};
