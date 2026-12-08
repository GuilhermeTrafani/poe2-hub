/* VIEW: gráfico SVG do Divine em Exalted (linha + área). A escala se ajusta ao maior valor. */
App.views.Chart = {
  render: function (points) {
    var W = 560, H = 180, PAD = 34, BASE = H - 26;
    var maxEx = Math.max.apply(null, points.map(function (t) { return t.ex; }));
    var MAX_Y = Math.ceil(maxEx * 1.1 / 100) * 100;
    var maxDay = Math.max(points[points.length - 1].day, 1);
    var xy = points.map(function (t) { return [PAD + t.day / maxDay * (W - 2 * PAD), BASE - t.ex / MAX_Y * (BASE - 24)]; });
    var line = xy.map(function (p) { return p.join(","); }).join(" ");
    var peak = points.indexOf(points.reduce(function (a, b) { return b.ex > a.ex ? b : a; }));
    var step = Math.ceil(points.length / 6);
    var svg = '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="Preço do Divine em Exalted ao longo da liga" style="min-width:420px">' +
      '<line x1="' + PAD + '" x2="' + (W - PAD) + '" y1="' + BASE + '" y2="' + BASE + '" stroke="var(--line)"/>' +
      '<polygon points="' + PAD + "," + BASE + " " + line + " " + xy[xy.length - 1][0] + "," + BASE + '" fill="var(--accent)" opacity=".12"/>' +
      '<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" points="' + line + '"/>';
    xy.forEach(function (p, i) {
      if (i % step && i !== points.length - 1 && i !== peak) return;   /* evita texto sobreposto */
      svg += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="var(--accent)"/>' +
        '<text x="' + p[0] + '" y="' + (p[1] - 9) + '" text-anchor="middle">' + points[i].ex + "</text>" +
        '<text x="' + p[0] + '" y="' + (H - 8) + '" text-anchor="middle">' + points[i].label + "</text>";
    });
    return svg + "</svg>";
  }
};
