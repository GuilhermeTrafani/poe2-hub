/* Utilitários de DOM */
App.utils.$ = function (id) { return document.getElementById(id); };
App.utils.all = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
/* Marca só o botão "active" no grupo. attr: "aria-pressed" (filtros) ou "aria-current" (abas) */
App.utils.setActive = function (buttons, active, attr) {
  buttons.forEach(function (b) {
    var on = b === active;
    b.classList.toggle("on", on);
    if (attr === "aria-current") { if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); }
    else b.setAttribute("aria-pressed", on ? "true" : "false");
  });
};
