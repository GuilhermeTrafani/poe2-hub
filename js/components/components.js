/* COMPONENTES: funções pequenas que devolvem HTML. Sem lógica de dados. */
(function (C) {
  C.Tag = function (text, variant) { return '<span class="tag ' + (variant || "") + '">' + text + "</span>"; };
  C.Card = function (inner) { return '<div class="c">' + inner + "</div>"; };
  C.Notice = function (html) { return '<p class="warn">' + html + "</p>"; };
  C.List = function (items, ordered) {
    var t = ordered ? "ol" : "ul";
    return "<" + t + ">" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</" + t + ">";
  };
  C.Button = function (url, label, outline) {
    return '<a class="btn' + (outline ? " o" : "") + '" target="_blank" rel="noopener" href="' + url + '">' + label + "</a>";
  };
  /* Faixa de indicadores: items = [{label, value, note}] */
  C.Stats = function (items) {
    return items.map(function (i) {
      return "<div><dt>" + i.label + "</dt><dd>" + i.value + "</dd>" + (i.note ? "<small>" + i.note + "</small>" : "") + "</div>";
    }).join("");
  };
  C.Difficulty = function (text) {
    var c = text.indexOf("Alta") === 0 ? "h" : text.indexOf("Média") === 0 ? "m2" : "";
    return '<span class="dif ' + c + '"></span>' + text;
  };
  /* Linha de lista com texto à esquerda e ações à direita */
  C.Row = function (main, side) { return '<article class="item"><div>' + main + '</div><div class="item-side">' + side + "</div></article>"; };
  C.Empty = function (text) { return '<p class="empty">' + text + "</p>"; };
})(App.components);
