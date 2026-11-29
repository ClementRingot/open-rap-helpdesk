sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/Messaging",
  "sap/m/MessageBox",
  "sap/m/MessageToast",
  "sap/m/MessagePopover",
  "sap/m/MessageItem",
  "sap/ui/core/routing/History",
  "rapt/app/controller/support",
  "sap/m/Dialog",
  "sap/m/Button",
  "sap/m/Input",
  "sap/m/Label",
  "sap/m/VBox"
], function (Controller, Messaging, MessageBox, MessageToast, MessagePopover, MessageItem, History, support, Dialog, Button, Input, Label, VBox) {
  "use strict";

  return Controller.extend("rapt.app.controller.Object", {
    /** The avatar in the title of the page, standalone (D116): the menu of the user. */
    onUserMenu: function (oEvent) {
      this.getOwnerComponent().openUserMenu(oEvent.getSource());
    },

    onInit: function () {
      this._sSet = this.byId("page").data("set");
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.getRoute(this._sSet + "Object").attachPatternMatched(this._onObjectMatched, this);
      var oNew = oRouter.getRoute(this._sSet + "New");
      if (oNew) {
        oNew.attachPatternMatched(this._onNewMatched, this);
      }
      // form entry (D53): the start page creates, again and again
      var oFormEntry = oRouter.getRoute(this._sSet + "FormEntry");
      if (oFormEntry) {
        oFormEntry.attachPatternMatched(this._onFormEntryMatched, this);
      }
    },

    _page: function () {
      return support.page(this, this._sSet);
    },

    _ui: function () {
      return this.getView().getModel("ui");
    },

    _mode: function (bEdit, bCreate) {
      this._ui().setProperty("/editMode", bEdit);
      this._ui().setProperty("/createMode", bCreate);
      this._ui().setProperty("/childSelected", false);
      if (bEdit) {
        this._watchMandatory();
      }
    },

    /** D98: a mandatory field left empty is marked at once, before the save. */
    _watchMandatory: function () {
      var that = this;
      this.getView().findAggregatedObjects(true, function (o) {
        return typeof o.getRequired === "function" && typeof o.attachChange === "function" && o.getRequired() && !o.data("raptMandatory");
      }).forEach(function (oControl) {
        oControl.data("raptMandatory", "watched");
        oControl.attachChange(function () {
          that._checkMandatory(oControl);
        });
      });
    },

    _checkMandatory: function (oControl) {
      var sKey = typeof oControl.getSelectedKey === "function" ? oControl.getSelectedKey() : "";
      var sValue = typeof oControl.getValue === "function" ? oControl.getValue() : "";
      var bEmpty = String(sKey || "").trim() === "" && String(sValue || "").trim() === "";
      if (bEmpty) {
        oControl.setValueState("Error");
        oControl.setValueStateText("Fill in this field");
      } else if (oControl.getValueStateText() === "Fill in this field") {
        oControl.setValueState("None");
        oControl.setValueStateText("");
      }
    },

    /** Collaborative draft (D59): the users of the draft, the changes of the others (polling). */
    _startCollab: function () {
      var that = this;
      this._loadCollabUsers();
      this._iCollab = setInterval(function () {
        var oModel = that.getView().getModel();
        if (!that._ui().getProperty("/draft") || oModel.hasPendingChanges()) {
          return;
        }
        var oBinding = that.getView().getElementBinding();
        if (oBinding) {
          oBinding.refresh();
        }
        that._loadCollabUsers();
      }, 5000);
    },

    _stopCollab: function () {
      if (this._iCollab) {
        clearInterval(this._iCollab);
        this._iCollab = undefined;
      }
    },

    _loadCollabUsers: function () {
      var oContext = this.getView().getBindingContext();
      var oUi = this._ui();
      var sService = this.getOwnerComponent().getManifestEntry("/sap.app/dataSources/mainService/uri");
      if (!oContext) {
        return;
      }
      oContext.requestProperty("DraftUUID").then(function (sUuid) {
        if (!sUuid) {
          return undefined;
        }
        return fetch(sService + "DraftAdministrativeUser?$orderby=UserID&$filter=" + encodeURIComponent("DraftUUID eq " + sUuid), { credentials: "same-origin", headers: { accept: "application/json" } })
          .then(function (r) { return r.ok ? r.json() : { value: [] }; })
          .then(function (oData) {
            oUi.setProperty("/collab/users", (oData.value || []).map(function (u) {
              return { UserID: u.UserID, initials: String(u.UserID).slice(0, 2).toUpperCase(), owner: u.UserAccessRole === "O" };
            }));
          });
      }).catch(function () { /* the list stays as it was */ });
    },

    /** Invites a user to the collaborative draft: the action Share (D59). */
    onInvite: function () {
      var that = this;
      var oInput = new Input({ placeholder: "User ID", width: "100%" });
      var oDialog = new Dialog({
        title: "Invite Users",
        content: [new VBox({ items: [new Label({ text: "User", labelFor: oInput }), oInput] }).addStyleClass("sapUiSmallMargin")],
        beginButton: new Button({
          text: "Invite",
          type: "Emphasized",
          press: function () {
            var sUser = oInput.getValue().trim();
            oDialog.close();
            if (sUser === "") {
              return;
            }
            that._draftAction("Share", { Users: [{ UserID: sUser, UserAccessRole: "E" }], ShareAll: false }).then(function () {
              MessageToast.show(sUser.toUpperCase() + " can now edit the draft");
              that._loadCollabUsers();
            }, function (oError) {
              MessageBox.error(support.errorText(oError));
            });
          }
        }),
        endButton: new Button({ text: "Cancel", press: function () { oDialog.close(); } }),
        afterClose: function () { oDialog.destroy(); }
      });
      this.getView().addDependent(oDialog);
      oDialog.open();
    },

    _onObjectMatched: function (oEvent) {
      // changes left behind (back button in edit mode) must not be sent with the next save
      this.getView().getModel().resetChanges("changes");
      this._mode(false, false);
      Messaging.removeAllMessages();
      var sKey = oEvent.getParameter("arguments").key;
      // a draft (D54): edited at once, each change saved in the draft
      var bDraft = /IsActiveEntity=false/.test(sKey);
      this._ui().setProperty("/draft", bDraft);
      this.getView().bindElement({
        path: "/" + this._sSet + "(" + sKey + ")",
        parameters: { $$updateGroupId: bDraft ? "$auto" : "changes" }
      });
      this._stopCollab();
      if (bDraft) {
        // each change is saved in the draft: "Saving draft..." then "Draft saved" (D58)
        var oIndicator = this.byId("draftStatus");
        var oBinding = this.getView().getElementBinding();
        if (oIndicator && oBinding && !oBinding._raptIndicator) {
          oBinding._raptIndicator = true;
          oBinding.attachPatchSent(function () { oIndicator.showDraftSaving(); });
          oBinding.attachPatchCompleted(function (oPatch) {
            if (oPatch.getParameter("success")) {
              oIndicator.showDraftSaved();
            } else {
              oIndicator.clearDraftState();
            }
          });
        }
        if (this.byId("collab")) {
          this._startCollab();
        }
      }
      if (bDraft) {
        // a new draft (no active instance) is a creation: its keys may still be entered
        var that = this;
        var sService = this.getOwnerComponent().getManifestEntry("/sap.app/dataSources/mainService/uri");
        this._bHasActive = true;
        fetch(sService + this._sSet + "(" + sKey + ")?$select=HasActiveEntity", { credentials: "same-origin", headers: { accept: "application/json" } })
          .then(function (r) { return r.ok ? r.json() : { HasActiveEntity: true }; })
          .then(function (oData) {
            that._bHasActive = oData.HasActiveEntity !== false;
            that._mode(true, !that._bHasActive);
          }, function () {
            that._mode(true, false);
          });
      }
    },

    /** Runs an action of the draft on the bound instance; resolves the context it returns. */
    _draftAction: function (sName, oParameters) {
      var oView = this.getView();
      var oNamespace = oView.getModel("layout").getProperty("/namespace");
      // Share returns nothing: no inherited $expand / $select (D59)
      var oAction = oView.getModel().bindContext(oNamespace + "." + sName + "(...)", oView.getBindingContext(), sName === "Share" ? {} : { $$inheritExpandSelect: true });
      Object.keys(oParameters || {}).forEach(function (sParameter) {
        oAction.setParameter(sParameter, oParameters[sParameter]);
      });
      return oAction.invoke("$auto");
    },

    _onFormEntryMatched: function () {
      this._bFormEntry = true;
      this._newTransient();
      this._onNewMatched();
    },

    /** A new instance to create, when none was prepared (form entry, link to …/new). */
    _newTransient: function () {
      var oBinding = this.getView().getModel().bindList("/" + this._sSet, undefined, undefined, undefined, { $$updateGroupId: "changes" });
      this.getOwnerComponent().setTransient(oBinding.create({}));
    },

    _onNewMatched: function (oEvent) {
      if (oEvent) {
        this._bFormEntry = false;
      }
      if (!this.getOwnerComponent().getTransient()) {
        this._newTransient();
      }
      var oContext = this.getOwnerComponent().getTransient();
      Messaging.removeAllMessages();
      this.getView().unbindElement();
      this.getView().setBindingContext(oContext);
      this._mode(true, true);
    },

    _back: function () {
      if (History.getInstance().getPreviousHash() !== undefined) {
        window.history.go(-1);
      } else {
        this.getOwnerComponent().getRouter().navTo(this.getOwnerComponent().getModel("layout").getProperty("/start") + "List", {}, true);
      }
    },

    /** Leaves the page, after a confirmation when changes are not saved. */
    _leave: function (fnLeave) {
      var oModel = this.getView().getModel();
      var that = this;
      if (this._ui().getProperty("/draft")) {
        // leaving a draft, as Fiori Elements: keep it for later, or discard it (D58)
        var oContext = this.getView().getBindingContext();
        MessageBox.show("Do you want to keep the draft of your changes?", {
          title: "Leave Page",
          actions: ["Keep Draft", "Discard Draft", MessageBox.Action.CANCEL],
          emphasizedAction: "Keep Draft",
          onClose: function (sAction) {
            if (sAction === "Keep Draft") {
              that._stopCollab();
              that.getOwnerComponent().markStale();
              fnLeave();
            } else if (sAction === "Discard Draft" && oContext) {
              oContext.delete("$auto").then(function () {
                that._stopCollab();
                that.getOwnerComponent().markStale();
                MessageToast.show("Draft discarded");
                fnLeave();
              }, function (oError) {
                MessageBox.error(support.errorText(oError));
              });
            }
          }
        });
        return;
      }
      if (!this._ui().getProperty("/editMode") || !oModel.hasPendingChanges("changes")) {
        fnLeave();
        return;
      }
      MessageBox.confirm("Discard the changes?", {
        onClose: function (sAction) {
          if (sAction === MessageBox.Action.OK) {
            oModel.resetChanges("changes");
            that.getOwnerComponent().setTransient(undefined);
            that._mode(false, false);
            fnLeave();
          }
        }
      });
    },

    onNavList: function () {
      var oRouter = this.getOwnerComponent().getRouter();
      var sStart = this.getOwnerComponent().getModel("layout").getProperty("/start");
      this._leave(function () {
        oRouter.navTo(sStart + "List", {}, false);
      });
    },

    onNavBack: function () {
      var that = this;
      this._leave(function () {
        that._back();
      });
    },

    onValueHelp: function (oEvent) {
      var oInput = oEvent.getSource();
      var sProperty = oInput.data("property");
      var oField = this._page().fields[sProperty] || this._childField(oInput, sProperty);
      if (!oField || !oField.valueHelp) {
        return;
      }
      var oContext = oInput.getBindingContext();
      support.valueHelp(this.getView(), oField.valueHelp, false, oContext).then(function (aValues) {
        if (aValues.length > 0) {
          oContext.setProperty(sProperty, aValues[0]);
          oInput.setValueState("None");
        }
      });
    },

    /** A value typed or chosen in a field with a value help: validation, additional bindings. */
    onValueHelpChange: function (oEvent) {
      var oControl = oEvent.getSource();
      var sProperty = oControl.data("property");
      var oField = this._page().fields[sProperty] || this._childField(oControl, sProperty);
      var oContext = oControl.getBindingContext();
      if (!oField || !oField.valueHelp || !oContext) {
        return;
      }
      var oHelp = oField.valueHelp;
      var oItem = oEvent.getParameter("selectedItem") || (oControl.getSelectedItem && oControl.getSelectedItem());
      if (oItem) {
        // drop-down list: the row of the chosen item
        support.applyValueHelpResults(oHelp, oContext, oItem.getBindingContext().getObject());
        oControl.setValueState("None");
        return;
      }
      var sValue = oControl.getValue ? oControl.getValue() : "";
      support.checkValueHelp(this.getView(), oHelp, oContext, sValue).then(function (bFound) {
        if (!bFound && oHelp.validation) {
          oControl.setValueState("Error");
          oControl.setValueStateText("Enter a valid value: " + sValue + " is not in " + oHelp.label);
        } else {
          oControl.setValueState("None");
        }
      });
    },

    /** The field of a child table (the input is in a row of a table of the page). */
    _childField: function (oInput, sProperty) {
      var oParent = oInput.getParent();
      while (oParent && !(oParent.data && oParent.data("set"))) {
        oParent = oParent.getParent();
      }
      var oPage = oParent ? support.page(this, oParent.data("set")) : undefined;
      return oPage ? oPage.fields[sProperty] : undefined;
    },

    onEdit: function () {
      Messaging.removeAllMessages();
      if (this._page().draft) {
        // draft (D54): Edit opens the draft of the instance
        var that = this;
        this._ui().setProperty("/busy", true);
        this._draftAction("Edit", { PreserveChanges: false }).then(function (oDraft) {
          that._ui().setProperty("/busy", false);
          that.getOwnerComponent().markStale();
          that.getOwnerComponent().getRouter().navTo(that._sSet + "Object", { key: support.keyOf(oDraft.getPath()) }, true);
        }, function (oError) {
          that._ui().setProperty("/busy", false);
          MessageBox.error(support.errorText(oError));
        });
        return;
      }
      this._mode(true, false);
    },

    onSave: function () {
      if (this._ui().getProperty("/draft")) {
        this._activate();
        return;
      }
      var oView = this.getView();
      var oModel = oView.getModel();
      var oUi = this._ui();
      var that = this;
      var bCreate = oUi.getProperty("/createMode");
      var oContext = oView.getBindingContext();
      Messaging.removeAllMessages();
      oUi.setProperty("/busy", true);
      oModel.submitBatch("changes").then(function () {
        oUi.setProperty("/busy", false);
        if (oModel.hasPendingChanges("changes")) {
          MessageBox.error(support.errorText());
          return;
        }
        that.getOwnerComponent().markStale();
        if (bCreate) {
          return oContext.created().then(function () {
            that.getOwnerComponent().setTransient(undefined);
            if (that._bFormEntry) {
              // form entry: a new, empty form
              MessageToast.show("Object created");
              that._newTransient();
              that._onNewMatched();
              return;
            }
            that._mode(false, false);
            MessageToast.show("Object created");
            that.getOwnerComponent().getRouter().navTo(that._sSet + "Object", { key: support.keyOf(oContext.getPath()) }, true);
          });
        }
        that._mode(false, false);
        MessageToast.show("Changes saved");
      }, function (oError) {
        oUi.setProperty("/busy", false);
        MessageBox.error(support.errorText(oError));
      });
    },

    /** Save of a draft: Activate, then the active instance (D54). */
    _activate: function () {
      var that = this;
      var oUi = this._ui();
      Messaging.removeAllMessages();
      oUi.setProperty("/busy", true);
      this.getView().getModel().submitBatch("$auto").then(function () {
        return that._draftAction("Activate");
      }).then(function (oActive) {
        oUi.setProperty("/busy", false);
        that.getOwnerComponent().markStale();
        MessageToast.show(oUi.getProperty("/createMode") ? "Object created" : "Changes saved");
        that.getOwnerComponent().getRouter().navTo(that._sSet + "Object", { key: support.keyOf(oActive.getPath()) }, true);
      }, function (oError) {
        oUi.setProperty("/busy", false);
        MessageBox.error(support.errorText(oError));
      });
    },

    onCancel: function () {
      if (this._ui().getProperty("/draft")) {
        // draft (D54): Discard, back to the active instance (or the list)
        var that = this;
        var oContext = this.getView().getBindingContext();
        MessageBox.confirm(that._bHasActive ? "Discard all changes?" : "Discard this draft?", {
          title: "Discard Draft",
          actions: ["Discard", MessageBox.Action.CANCEL],
          emphasizedAction: "Discard",
          onClose: function (sAction) {
            if (sAction !== "Discard") {
              return;
            }
            that._stopCollab();
            var bHasActive = that._bHasActive;
            var sActive = support.keyOf(oContext.getPath()).replace("IsActiveEntity=false", "IsActiveEntity=true");
            // DELETE of the draft root discards the draft (D54)
            oContext.delete("$auto").then(function () {
              that.getOwnerComponent().markStale();
              MessageToast.show("Draft discarded");
              if (bHasActive) {
                that.getOwnerComponent().getRouter().navTo(that._sSet + "Object", { key: sActive }, true);
              } else {
                that._back();
              }
            }, function (oError) {
              MessageBox.error(support.errorText(oError));
            });
          }
        });
        return;
      }
      var bCreate = this._ui().getProperty("/createMode");
      this.getView().getModel().resetChanges("changes");
      Messaging.removeAllMessages();
      this._mode(false, false);
      if (bCreate && this._bFormEntry) {
        this._newTransient();
        this._onNewMatched();
      } else if (bCreate) {
        this.getOwnerComponent().setTransient(undefined);
        this._back();
      }
    },

    onDelete: function () {
      var oContext = this.getView().getBindingContext();
      var that = this;
      MessageBox.confirm("Delete this object?", {
        onClose: function (sAction) {
          if (sAction !== MessageBox.Action.OK) {
            return;
          }
          oContext.delete("$auto").then(function () {
            that.getOwnerComponent().markStale();
            MessageToast.show("Object deleted");
            that._back();
          }, function (oError) {
            MessageBox.error(support.errorText(oError));
          });
        }
      });
    },

    onAction: function (oEvent) {
      var oPage = this._page();
      var oAction = support.action(oPage, oEvent.getSource().data("action"));
      var oContext = this.getView().getBindingContext();
      var that = this;
      if (!oAction) {
        return;
      }
      support.invoke(this.getView(), oPage, oAction, oContext).then(function (oResult) {
        if (oResult === null) {
          return;
        }
        MessageToast.show(oAction.label + ": done");
        that.getOwnerComponent().markStale();
        if (oAction.factory && oResult && oAction.returnsEntity) {
          that.getOwnerComponent().getRouter().navTo(that._sSet + "Object", { key: support.keyPredicate(oPage, oResult.getObject()) });
          return;
        }
        that.getView().getElementBinding().refresh();
      }, function (oError) {
        MessageBox.error(support.errorText(oError));
      });
    },

    onCreateChild: function (oEvent) {
      var oTable = this.byId(oEvent.getSource().data("table"));
      oTable.getBinding("items").create({}, true);
    },

    onDeleteChild: function (oEvent) {
      var oTable = this.byId(oEvent.getSource().data("table"));
      var oItem = oTable.getSelectedItem();
      if (oItem) {
        oItem.getBindingContext().delete(this._ui().getProperty("/draft") ? "$auto" : "changes");
        this._ui().setProperty("/childSelected", false);
      }
    },

    onChildSelectionChange: function (oEvent) {
      this._ui().setProperty("/childSelected", !!oEvent.getSource().getSelectedItem());
    },

    onChildPress: function (oEvent) {
      if (this._ui().getProperty("/editMode")) {
        return;
      }
      var oItem = oEvent.getSource();
      var sSet = oItem.getParent().data("set");
      this.getOwnerComponent().getRouter().navTo(sSet + "Object", { key: support.keyOf(oItem.getBindingContext().getPath()) });
    },

    onMessages: function (oEvent) {
      if (!this._oPopover) {
        this._oPopover = new MessagePopover({
          items: { path: "message>/", template: new MessageItem({ type: "{message>type}", title: "{message>message}", subtitle: "{message>additionalText}" }) }
        });
        this.getView().addDependent(this._oPopover);
      }
      this._oPopover.toggle(oEvent.getSource());
    }
  });
});
