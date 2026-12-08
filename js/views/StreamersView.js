/* VIEW: aba Streamers */
App.views.Streamers = {
  LANG: { pt: "Português", en: "Inglês", ru: "Russo" },
  renderStatic: function () {
    var C = App.components, $ = App.utils.$;
    $("streamers-notice").innerHTML = C.Notice(App.data.streamers.notice);
    $("streamers-rankings").innerHTML = App.models.Streamers.rankings().map(function (r) { return C.Button(r.url, r.label, true); }).join("");
  },
  renderList: function (channels) {
    var C = App.components, self = this;
    App.utils.$("streamers-list").innerHTML = channels.map(function (c) {
      return C.Row("<h3>" + c.name + "</h3><p>" + c.note + "</p>",
        C.Tag(self.LANG[c.lang] || c.lang, c.lang === "pt" ? "g" : "") + C.Button(c.url, "Abrir canal", true));
    }).join("") || C.Empty("Nenhum canal neste idioma.");
  }
};
