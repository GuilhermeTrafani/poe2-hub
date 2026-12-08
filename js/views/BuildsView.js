/* VIEW: aba Builds */
App.views.Builds = {
  renderNotice: function () { App.utils.$("builds-notice").innerHTML = App.components.Notice(App.data.content.notices.builds); },
  renderList: function (builds) {
    var C = App.components;
    App.utils.$("builds-list").innerHTML = builds.map(function (b) {
      var cheap = b.type === "cheap";
      var main = "<h3>" + b.name + "</h3><p>" + b.desc + '</p><div class="meta"><span>Classe: ' + b.cls + "</span>" +
        (b.cost ? "<span>Custo: " + b.cost + "</span>" : "") + "<span>Guia de " + b.author + "</span></div>";
      return C.Row(main, C.Tag(cheap ? "Barata" : "Forte", cheap ? "g" : "") + C.Button(b.url, "Abrir guia", true));
    }).join("") || C.Empty("Nenhuma build encontrada. Tente outro nome ou limpe o filtro.");
  }
};
