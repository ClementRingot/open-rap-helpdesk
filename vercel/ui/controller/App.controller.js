sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  /** The shell bar of the launchpad the application is served behind (D37). */
  return Controller.extend("rapt.app.controller.App", {
    onHome: function () {
      window.location.assign(this.getView().getModel("ui").getProperty("/shell/home") || "/");
    },

    onAvatarPressed: function (oEvent) {
      this.getOwnerComponent().openUserMenu(oEvent.getParameter("avatar"));
    }
  });
});
