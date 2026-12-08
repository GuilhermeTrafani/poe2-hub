/* MODEL: builds (filtro por tipo e busca por nome/classe) */
App.models.Builds = {
  search: function (type, query) {
    var q = (query || "").toLowerCase();
    return App.data.builds.filter(function (b) {
      return (type === "all" || b.type === type) && (b.name + " " + b.cls).toLowerCase().indexOf(q) > -1;
    });
  }
};
