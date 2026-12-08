/* VIEW: aba Links */
App.views.Links = {
  render: function () { App.utils.$("links-list").innerHTML = App.data.content.links.join(""); }
};
