sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel",
  "sap/ui/core/Messaging",
  "sap/m/ResponsivePopover",
  "sap/m/VBox",
  "sap/m/Text",
  "sap/m/Button"
], function (UIComponent, JSONModel, Messaging, ResponsivePopover, VBox, Text, Button) {
  "use strict";

  return UIComponent.extend("rapt.app.Component", {
    metadata: { manifest: "json", interfaces: ["sap.ui.core.IAsyncContentCreation"] },

    init: function () {
      UIComponent.prototype.init.apply(this, arguments);
      var oUi = new JSONModel({ editMode: false, createMode: false, draft: false, busy: false, tableSelected: false, childSelected: false, permissions: {}, user: undefined, collab: { users: [] } });
      var that = this;
      this._aUserCallbacks = [];
      this.setModel(oUi, "ui");
      this.setModel(Messaging.getMessageModel(), "message");
      // the creations the user may perform (global authorization): Create is hidden otherwise
      var sService = this.getManifestEntry("/sap.app/dataSources/mainService/uri");
      fetch(sService + "$permissions", { credentials: "same-origin", headers: { accept: "application/json" } })
        .then(function (oResponse) { return oResponse.ok ? oResponse.json() : {}; })
        .then(function (oPermissions) {
          oUi.setProperty("/permissions", oPermissions);
          // the user, for the draft markers (D58)
          oUi.setProperty("/user", oPermissions.$user || "");
          that._fireUser();
        })
        .catch(function () { /* the permissions stay unknown: every button is shown */ oUi.setProperty("/user", ""); that._fireUser(); });
      // behind a launchpad (D37): its shell bar above the pages; standalone, the request fails
      var sTitle = this.getManifestEntry("/sap.app/title");
      var fnJson = function (sUrl) {
        return fetch(sUrl, { credentials: "same-origin", headers: { accept: "application/json" } })
          .then(function (oResponse) { return oResponse.ok ? oResponse.json() : undefined; })
          .catch(function () { return undefined; });
      };
      fnJson("/launchpad/config").then(function (oLaunchpad) {
        if (oLaunchpad && oLaunchpad.user) {
          oUi.setProperty("/shell", { title: sTitle, launchpad: oLaunchpad.title, home: oLaunchpad.home || "/", logo: oLaunchpad.logo || "", user: oLaunchpad.user, logout: oLaunchpad.logout || "" });
          return;
        }
        // standalone with browser sessions (D115): no shell bar, the avatar and the user menu
        // in the title of the pages (D116)
        return fnJson("/auth/me").then(function (oMe) {
          if (oMe && oMe.authenticated && oMe.id) {
            var oUser = { id: oMe.id, name: oMe.name || oMe.id, initials: oMe.initials || "", roles: oMe.roles || [] };
            oUi.setProperty("/me", { user: oUser, logout: oMe.logout || "" });
          }
        });
      });
      this.getRouter().initialize();
    },

    /**
     * The menu of the signed-in user, opened by its avatar (the shell bar of the launchpad, D37,
     * or the title of a page, D116): names, ABAP name (D114), roles and Sign Out.
     */
    openUserMenu: function (oOpener) {
      if (!this._oUserMenu) {
        var oUi = this.getModel("ui");
        var oShell = oUi.getProperty("/shell") || oUi.getProperty("/me");
        // the ABAP name of the user (CreatedBy, Assigned To…), unique per user (D114)
        var sAbapName = oUi.getProperty("/user") || "";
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
        this._oUserMenu.setModel(oUi, "ui");
      }
      this._oUserMenu.openBy(oOpener);
    },

    /** Calls back with the user once known (from $permissions). */
    whenUser: function (fnCallback) {
      var sUser = this.getModel("ui").getProperty("/user");
      if (sUser !== undefined) {
        fnCallback(sUser);
      } else {
        this._aUserCallbacks.push(fnCallback);
      }
    },

    _fireUser: function () {
      var sUser = this.getModel("ui").getProperty("/user");
      (this._aUserCallbacks || []).splice(0).forEach(function (fn) { fn(sUser); });
    },

    /** A change was saved: the lists show it when the user comes back to them. */
    markStale: function () {
      this._iVersion = (this._iVersion || 0) + 1;
    },

    /** Whether the list of an entity set must be refreshed (a change since it was last shown). */
    takeStale: function (sSet) {
      this._mSeen = this._mSeen || {};
      var bStale = (this._mSeen[sSet] || 0) !== (this._iVersion || 0);
      this._mSeen[sSet] = this._iVersion || 0;
      return bStale;
    },

    /** The transient context of an instance being created (List Report → Object Page). */
    setTransient: function (oContext) {
      this._oTransient = oContext;
    },

    getTransient: function () {
      return this._oTransient;
    }
  });
});
