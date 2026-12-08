/* VIEW: aba Lançamento 1.0 */
App.views.Release = {
  render: function () {
    var $ = App.utils.$, C = App.components, M = App.models.Release, d = M.daysLeft();
    $("countdown").innerHTML = '<div class="callout"><strong>' + (d > 1 ? "Faltam " + d + " dias" : d === 1 ? "Falta 1 dia" : d === 0 ? "É hoje" : "Já lançou") + "</strong><span>" + M.launchNote() + "</span></div>";
    $("release-notice").innerHTML = C.Notice(App.data.content.notices.release);
    $("release-list").innerHTML = M.sections().map(function (s) {
      return '<div class="group"><h3>' + s.title + "<br>" + C.Tag(s.tag) + "</h3>" + C.List(s.items) + "</div>";
    }).join("");
    $("checklist").innerHTML = M.checklist().map(function (i) { return "<li>" + i + "</li>"; }).join("");
  }
};
