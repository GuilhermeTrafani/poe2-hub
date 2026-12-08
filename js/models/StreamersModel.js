/* MODEL: streamers (filtro por idioma) */
App.models.Streamers = {
  list: function (lang) {
    return App.data.streamers.channels.filter(function (c) { return lang === "all" || c.lang === lang; });
  },
  rankings: function () { return App.data.streamers.rankings; }
};
