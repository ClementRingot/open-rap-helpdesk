sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/ResponsivePopover",
  "sap/m/VBox",
  "sap/m/Text",
  "sap/m/Button"
], function (Controller, ResponsivePopover, VBox, Text, Button) {
  "use strict";

  /** The shell bar of the launchpad the application is served behind (D37). */
  return Controller.extend("rapt.app.controller.App", {
    onHome: function () {
      window.location.assign(this.getView().getModel("ui").getProperty("/shell/home") || "/");
    },

    onAvatarPressed: function (oEvent) {
      if (!this._oUserMenu) {
        var oShell = this.getView().getModel("ui").getProperty("/shell");
        // the ABAP name of the user (CreatedBy, Assigned To…), unique per user (D114)
        var sAbapName = this.getView().getModel("ui").getProperty("/user") || "";
        var aItems = [];
        if (oShell.user.id !== oShell.user.name) {
          aItems.push(new Text(this.createId("userId"), { text: oShell.user.id }));
        }
        if (sAbapName && sAbapName !== String(oShell.user.id).toUpperCase() && sAbapName !== String(oShell.user.name).toUpperCase()) {
          aItems.push(new Text(this.createId("userAbapName"), { text: "User name: " + sAbapName }));
        }
        if (oShell.user.roles && oShell.user.roles.length > 0) {
          aItems.push(new Text(this.createId("userRoles"), { text: "Roles: " + oShell.user.roles.join(", ") }).addStyleClass("sapUiTinyMarginTop"));
        }
        if (!oShell.logout) {
          aItems.push(new Text({ text: "Development user (no login)" }));
        }
        this._oUserMenu = new ResponsivePopover(this.createId("userMenu"), { title: oShell.user.name, placement: "Bottom", contentMinWidth: "12rem" });
        if (aItems.length > 0) {
          this._oUserMenu.addContent(new VBox({ items: aItems }).addStyleClass("sapUiSmallMargin"));
        }
        if (oShell.logout) {
          this._oUserMenu.setBeginButton(new Button(this.createId("logout"), {
            text: "Sign Out",
            icon: "sap-icon://log",
            press: function () {
              window.location.assign(oShell.logout);
            }
          }));
        }
        this.getView().addDependent(this._oUserMenu);
      }
      this._oUserMenu.openBy(oEvent.getParameter("avatar"));
    }
  });
});
