/* CONTROLLER: tema automático, claro ou escuro (lembrado no navegador) */
App.controllers.Theme = {
  modes: ["auto", "light", "dark"],
  labels: { auto: "Tema: automático", light: "Tema: claro", dark: "Tema: escuro" },
  init: function () {
    var self = this, saved = "auto";
    try { saved = localStorage.getItem("poe2hub-theme") || "auto"; } catch (e) {}
    this.apply(saved);
    App.utils.$("theme-toggle").addEventListener("click", function () {
      self.apply(self.modes[(self.modes.indexOf(self.current) + 1) % self.modes.length]);
    });
  },
  apply: function (mode) {
    this.current = mode;
    if (mode === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", mode);
    App.utils.$("theme-toggle").textContent = this.labels[mode];
    try { localStorage.setItem("poe2hub-theme", mode); } catch (e) {}
  }
};
