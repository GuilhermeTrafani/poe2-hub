/* MODEL: farms (kind = "atlas" ou "off") */
App.models.Farms = {
  list: function (kind) { return App.data.farms[kind] || []; }
};
