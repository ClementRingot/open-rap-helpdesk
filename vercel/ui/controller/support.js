sap.ui.define([
  "sap/m/Dialog",
  "sap/m/Button",
  "sap/m/Label",
  "sap/m/Input",
  "sap/m/DatePicker",
  "sap/m/CheckBox",
  "sap/ui/layout/form/SimpleForm",
  "sap/ui/core/Messaging",
  "sap/m/TableSelectDialog",
  "sap/m/Column",
  "sap/m/ColumnListItem",
  "sap/m/Text",
  "sap/ui/model/Filter",
  "sap/m/Select",
  "sap/ui/core/Item"
], function (Dialog, Button, Label, Input, DatePicker, CheckBox, SimpleForm, Messaging, TableSelectDialog, Column, ColumnListItem, Text, Filter, Select, Item) {
  "use strict";

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  var support = {
    page: function (oController, sSet) {
      return oController.getOwnerComponent().getModel("layout").getProperty("/pages").find(function (p) {
        return p.set === sSet;
      });
    },

    action: function (oPage, sName, aActions) {
      return (aActions || oPage.actions).find(function (a) {
        return a.name === sName;
      });
    },

    /** The key of an instance as written in the URL: `3f25…` or `A='x',B=1`. */
    keyOf: function (sPath) {
      var iOpen = sPath.lastIndexOf("(");
      return sPath.slice(iOpen + 1, sPath.length - 1);
    },

    keyPredicate: function (oPage, oData) {
      var aKeys = oPage.keys.map(function (sKey) {
        var vValue = oData[sKey];
        var sEdm = oPage.fields[sKey] ? oPage.fields[sKey].edm : "Edm.String";
        var sText = sEdm === "Edm.String" ? "'" + String(vValue).replace(/'/g, "''") + "'" : String(vValue);
        return { key: sKey, text: sText };
      });
      return aKeys.length === 1 ? aKeys[0].text : aKeys.map(function (k) { return k.key + "=" + k.text; }).join(",");
    },

    dateText: function (oDate) {
      return oDate.getFullYear() + "-" + pad(oDate.getMonth() + 1) + "-" + pad(oDate.getDate());
    },

    /** Asks for the parameters of an action; resolves null when cancelled. */
    askParameters: function (oView, oAction) {
      if (oAction.parameters.length === 0) {
        return Promise.resolve({});
      }
      return new Promise(function (resolve) {
        var aControls = [];
        var aContent = [];
        oAction.parameters.forEach(function (oParameter) {
          var oControl;
          if (oParameter.kind === "date") {
            oControl = new DatePicker({ valueFormat: "yyyy-MM-dd" });
          } else if (oParameter.kind === "boolean") {
            oControl = new CheckBox();
          } else if (oParameter.kind === "enum") {
            oControl = new Select({ forceSelection: true, items: oParameter.options.map(function (o) { return new Item({ key: o.key, text: o.text }); }) });
          } else if (oParameter.valueHelp) {
            oControl = new Input({ showValueHelp: true });
            oControl.attachValueHelpRequest(function () {
              var oInput = this;
              support.valueHelp(oView, oParameter.valueHelp, false).then(function (aValues) {
                if (aValues.length > 0) {
                  oInput.setValue(aValues[0]);
                }
              });
            }, oControl);
          } else {
            oControl = new Input({ type: oParameter.kind === "integer" || oParameter.kind === "decimal" ? "Number" : "Text" });
          }
          aControls.push({ parameter: oParameter, control: oControl });
          aContent.push(new Label({ text: oParameter.label, labelFor: oControl }), oControl);
        });
        var oDialog = new Dialog({
          title: oAction.label,
          content: [new SimpleForm({ editable: true, content: aContent })],
          beginButton: new Button({
            text: oAction.label,
            type: "Emphasized",
            press: function () {
              var oValues = {};
              aControls.forEach(function (o) {
                var p = o.parameter;
                if (p.kind === "boolean") {
                  oValues[p.name] = o.control.getSelected();
                } else if (p.kind === "enum") {
                  oValues[p.name] = o.control.getSelectedKey();
                } else if (p.kind === "integer") {
                  oValues[p.name] = o.control.getValue() === "" ? 0 : Number(o.control.getValue());
                } else {
                  oValues[p.name] = o.control.getValue();
                }
              });
              oDialog.close();
              resolve(oValues);
            }
          }),
          endButton: new Button({
            text: "Cancel",
            press: function () {
              oDialog.close();
              resolve(null);
            }
          }),
          afterClose: function () {
            oDialog.destroy();
          }
        });
        oView.addDependent(oDialog);
        oDialog.open();
      });
    },

    /** Calls an action (or a function); resolves its return value context, or null when cancelled. */
    invoke: function (oView, oPage, oAction, oContext) {
      return support.askParameters(oView, oAction).then(function (oValues) {
        if (oValues === null) {
          return null;
        }
        Messaging.removeAllMessages();
        var oModel = oView.getModel();
        var oOperation = oAction.static
          ? oModel.bindContext("/" + oPage.set + "/" + oAction.qualified + "(...)")
          : oModel.bindContext(oAction.qualified + "(...)", oContext, { $$inheritExpandSelect: true });
        Object.keys(oValues).forEach(function (sName) {
          oOperation.setParameter(sName, oValues[sName]);
        });
        return oOperation.invoke();
      });
    },

    /** The descriptions of the values of a value help (text entity), by value: { EUR: "Euro" }. */
    valueHelpTexts: function (oView, oHelp) {
      if (!oHelp.text) {
        return Promise.resolve({});
      }
      var sService = oView.getModel().getServiceUrl();
      var sLanguage = (navigator.language || "en").slice(0, 2).toUpperCase();
      var sKey = { EN: "E", DE: "D", FR: "F", ES: "S", IT: "I", PT: "P", NL: "N", JA: "J", ZH: "1", RU: "R", PL: "L" }[sLanguage] || "E";
      var oText = oHelp.text;
      var sFilter = oText.language ? "&$filter=" + encodeURIComponent(oText.language + " eq '" + sKey + "' or " + oText.language + " eq 'E'") : "";
      return fetch(sService + oText.set + "?$select=" + [oText.key, oText.element].concat(oText.language ? [oText.language] : []).join(",") + sFilter, {
        credentials: "same-origin",
        headers: { accept: "application/json" }
      }).then(function (oResponse) {
        return oResponse.ok ? oResponse.json() : { value: [] };
      }).then(function (oData) {
        var mTexts = {};
        (oData.value || []).forEach(function (oRow) {
          var sValue = String(oRow[oText.key]);
          if (mTexts[sValue] === undefined || (oText.language && oRow[oText.language] === sKey)) {
            mTexts[sValue] = oRow[oText.element];
          }
        });
        return mTexts;
      }).catch(function () {
        return {};
      });
    },

    /**
     * Opens the value help of a field; resolves the chosen values (none when cancelled). With the
     * context of the instance, the bindings of usage filter restrict the list, and the chosen rows
     * are given as second argument (results of the additional bindings).
     */
    valueHelp: function (oView, oHelp, bMulti, oContext) {
      return support.valueHelpTexts(oView, oHelp).then(function (mTexts) {
        return support._valueHelpDialog(oView, oHelp, bMulti, mTexts, oContext);
      });
    },

    /** The filters of the additional bindings of usage filter, from the values of the instance. */
    valueHelpFilters: function (oHelp, oContext) {
      if (!oContext || !oHelp.bindings) {
        return [];
      }
      return oHelp.bindings.filter(function (b) {
        var vValue = oContext.getProperty(b.local);
        return b.usage !== "result" && vValue !== undefined && vValue !== null && vValue !== "";
      }).map(function (b) {
        return new Filter(b.element, "EQ", oContext.getProperty(b.local));
      });
    },

    /** Copies the elements of a chosen row to the local elements (additional bindings of usage result). */
    applyValueHelpResults: function (oHelp, oContext, oRow) {
      (oHelp.bindings || []).forEach(function (b) {
        if (b.usage !== "filter" && oRow && oRow[b.element] !== undefined) {
          oContext.setProperty(b.local, oRow[b.element]);
        }
      });
    },

    /**
     * Checks a typed value against the value help (useForValidation) and fills the additional
     * bindings of usage result; resolves false when the value is not in the list.
     */
    checkValueHelp: function (oView, oHelp, oContext, sValue) {
      if (sValue === "" || sValue === null || sValue === undefined) {
        return Promise.resolve(true);
      }
      var aConditions = [oHelp.element + " eq '" + String(sValue).replace(/'/g, "''") + "'"];
      support.valueHelpFilters(oHelp, oContext).forEach(function (oFilter) {
        aConditions.push(oFilter.getPath() + " eq '" + String(oFilter.getValue1()).replace(/'/g, "''") + "'");
      });
      return fetch(oView.getModel().getServiceUrl() + oHelp.set + "?$top=1&$filter=" + encodeURIComponent(aConditions.join(" and ")), {
        credentials: "same-origin",
        headers: { accept: "application/json" }
      }).then(function (oResponse) {
        return oResponse.ok ? oResponse.json() : { value: [] };
      }).then(function (oData) {
        var oRow = (oData.value || [])[0];
        if (oRow) {
          support.applyValueHelpResults(oHelp, oContext, oRow);
        }
        return oRow !== undefined;
      }).catch(function () {
        return true;
      });
    },

    /** The columns of a value help: its elements, and the description of the text entity after the value. */
    valueHelpColumns: function (oHelp, mTexts) {
      var aColumns = oHelp.columns.slice();
      if (Object.keys(mTexts).length > 0) {
        aColumns.splice(1, 0, { property: oHelp.element, label: oHelp.text.label, string: false, text: true });
      }
      return aColumns;
    },

    /** The binding of the rows of a value help: the elements of the columns and of the additional bindings. */
    valueHelpItems: function (oHelp, aColumns, mTexts, aBase) {
      return {
        path: "/" + oHelp.set,
        parameters: { $count: true, $select: aColumns.filter(function (c) { return !c.text; }).map(function (c) { return c.property; }).concat((oHelp.bindings || []).map(function (b) { return b.element; })).filter(function (p, i, a) { return a.indexOf(p) === i; }).join(",") },
        filters: aBase.length === 0 ? undefined : new Filter({ filters: aBase, and: true }),
        template: new ColumnListItem({
          cells: aColumns.map(function (c) {
            return c.text
              ? new Text({ text: { path: c.property, formatter: function (v) { return mTexts[v] || ""; } } })
              : new Text({ text: "{" + c.property + "}" });
          })
        })
      };
    },

    /** The filter of a search in a value help: a text column or a description contains the value. */
    valueHelpSearch: function (oHelp, mTexts, sSearch, aBase) {
      var sValue = (sSearch || "").trim();
      var aFilters = oHelp.columns.filter(function (c) { return c.string; }).map(function (c) {
        return new Filter({ path: c.property, operator: "Contains", value1: sValue, caseSensitive: false });
      });
      // values whose description matches
      var sLower = sValue.toLowerCase();
      Object.keys(mTexts).filter(function (k) {
        return String(mTexts[k]).toLowerCase().indexOf(sLower) >= 0;
      }).slice(0, 30).forEach(function (k) {
        aFilters.push(new Filter(oHelp.element, "EQ", k));
      });
      var aAll = aBase.slice();
      if (sValue !== "" && aFilters.length > 0) {
        aAll.push(new Filter({ filters: aFilters, and: false }));
      }
      return aAll.length === 0 ? [] : new Filter({ filters: aAll, and: true });
    },

    _valueHelpDialog: function (oView, oHelp, bMulti, mTexts, oContext) {
      var aColumns = support.valueHelpColumns(oHelp, mTexts);
      return new Promise(function (resolve) {
        var bDone = false;
        var aBase = support.valueHelpFilters(oHelp, oContext);
        var done = function (aValues, aRows) {
          if (!bDone) {
            bDone = true;
            resolve(aValues);
            if (aRows && aRows.length > 0 && oContext) {
              support.applyValueHelpResults(oHelp, oContext, aRows[0]);
            }
          }
        };
        var oDialog = new TableSelectDialog({
          title: oHelp.label,
          multiSelect: bMulti,
          growing: true,
          growingThreshold: 50,
          columns: aColumns.map(function (c) {
            return new Column({ header: new Text({ text: c.label }) });
          }),
          search: function (oEvent) {
            oEvent.getSource().getBinding("items").filter(support.valueHelpSearch(oHelp, mTexts, oEvent.getParameter("value"), aBase));
          },
          confirm: function (oEvent) {
            var aItems = oEvent.getParameter("selectedItems") || [];
            done(aItems.map(function (oItem) {
              return String(oItem.getBindingContext().getProperty(oHelp.element));
            }), aItems.map(function (oItem) {
              return oItem.getBindingContext().getObject();
            }));
          },
          cancel: function () {
            done([]);
          },
          afterClose: function () {
            done([]);
            oDialog.destroy();
          }
        });
        oDialog.bindAggregation("items", support.valueHelpItems(oHelp, aColumns, mTexts, aBase));
        oView.addDependent(oDialog);
        oDialog.open();
      });
    },

    errorText: function (oError) {
      var aMessages = Messaging.getMessageModel().getData().filter(function (m) {
        return m.getType() === "Error";
      });
      if (aMessages.length > 0) {
        return aMessages.map(function (m) { return m.getMessage(); }).join("\n");
      }
      return oError && oError.message ? oError.message : "The request failed";
    }
  };
  return support;
});
