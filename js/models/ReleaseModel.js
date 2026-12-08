/* MODEL: aba Lançamento 1.0 */
App.models.Release = {
  sections: function () { return App.data.release.sections; },
  checklist: function () { return App.data.release.checklist; },
  launchNote: function () { return App.data.release.launchNote; },
  daysLeft: function () { return App.models.Date.daysToRelease(); }
};
