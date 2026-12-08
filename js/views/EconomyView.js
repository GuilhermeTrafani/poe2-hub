/* VIEW: aba Economia (indicadores, conversor, gráfico, tabela e links) */
App.views.Economy = {
  renderStatic: function () {
    var $ = App.utils.$, c = App.data.content, M = App.models.Economy, C = App.components, f = App.utils.formatNumber;
    var one = M.convert(1, M.indexOf("Divine Orb")), peak = M.trend().reduce(function (a, b) { return b.ex > a.ex ? b : a; });
    var meta = M.meta(), trend = M.trend();
    $("eco-notice").innerHTML = C.Notice(meta
      ? "Preços de " + App.utils.formatDate(M.updatedOn()) + " (liga " + meta.league + "), vindos da API do poe.ninja e atualizados automaticamente uma vez por dia. Moedas de pouco volume oscilam muito. Com o 1.0 em 11/12, esta economia será zerada."
      : c.notices.economy);
    $("eco-stats").innerHTML = C.Stats([
      { label: "1 Divine vale", value: f(one.chaos) + " Chaos", note: "câmbio da última coleta" },
      { label: "1 Divine vale", value: "~" + f(one.exalted) + " Exalted", note: "varia entre fontes" },
      { label: "Pico da liga", value: "~" + peak.ex + " Exalted", note: "em " + peak.label }
    ]);
    $("eco-chart-note").innerHTML = meta
      ? "O Divine chegou a ~" + peak.ex + " Exalted (" + peak.label + ") e está em ~" + trend[trend.length - 1].ex + " Exalted na última coleta. Quando o Exalted perde valor, gastar moeda rende mais do que guardá-la."
      : c.economyChartNote;
    $("eco-links").innerHTML = c.economyLinks;
    $("eco-chart").innerHTML = App.views.Chart.render(M.trend());
    $("conv-currency").innerHTML = M.currencies().map(function (x, i) { return '<option value="' + i + '">' + x.name + "</option>"; }).join("");
    $("conv-currency").value = M.indexOf("Divine Orb");
  },
  renderConversion: function (r) {
    var f = App.utils.formatNumber;
    App.utils.$("conv-result").innerHTML = f(r.divine) + " Divine, " + f(r.chaos) + " Chaos, " + f(r.exalted) + " Exalted";
  },
  renderRows: function (rows) {
    var f = App.utils.formatNumber;
    App.utils.$("eco-rows").innerHTML = rows.map(function (r) {
      return "<tr><td>" + r.name + '</td><td class="n">' + f(r.divine) + '</td><td class="n">' + f(r.chaos) + '</td><td class="n">' + f(r.exalted) + "</td></tr>";
    }).join("") || '<tr><td colspan="4" class="m">Nenhuma moeda encontrada.</td></tr>';
  }
};
