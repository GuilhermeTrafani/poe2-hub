/* VIEW: aba Farm & lucro (lista em acordeão) */
App.views.Farms = {
  renderStatic: function () {
    var $ = App.utils.$, c = App.data.content;
    $("farms-notice").innerHTML = App.components.Notice(c.notices.farms);
    $("farms-tips").innerHTML = c.farmTips;
    $("farms-extra").innerHTML = c.farmExtra;
  },
  renderList: function (kind, farms) {
    var C = App.components;
    App.utils.$("farms-list").innerHTML = farms.map(function (f) {
      var atlas = kind === "atlas";
      var body = atlas ? "<p>" + f.summary + "</p>" + (f.steps.length ? C.List(f.steps, true) : "") : "<p>" + f.desc + "</p>";
      return '<details class="item"><summary><div class="farm-head"><h3>' + f.name + '</h3><div class="meta"><span>Lucro citado: ' + f.profit + "</span></div></div>" +
        (atlas ? '<span class="farm-diff">' + C.Difficulty(f.difficulty) + "</span>" : "") +
        '</summary><div class="farm-body">' + body + "</div></details>";
    }).join("");
  }
};
