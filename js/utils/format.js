/* Utilitários de formatação (pt-BR) */
App.utils.formatNumber = function (n) {
  if (n === 0) return "0";
  if (n >= 100)  return Math.round(n).toLocaleString("pt-BR");
  if (n >= 1)    return n.toFixed(2).replace(".", ",");
  if (n >= 0.01) return n.toFixed(3).replace(".", ",");
  return n.toFixed(5).replace(".", ",");
};
App.utils.formatDate = function (iso) { return iso.split("-").reverse().join("/"); };
