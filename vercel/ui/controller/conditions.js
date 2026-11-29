sap.ui.define([
  "sap/m/Dialog",
  "sap/m/Button",
  "sap/m/IconTabBar",
  "sap/m/IconTabFilter",
  "sap/m/VBox",
  "sap/m/HBox",
  "sap/m/FlexItemData",
  "sap/m/Select",
  "sap/ui/core/Item",
  "sap/m/Input",
  "sap/m/DatePicker",
  "sap/m/TimePicker",
  "sap/m/SearchField",
  "sap/m/Table",
  "sap/m/Column",
  "sap/m/Text",
  "sap/m/Title",
  "sap/m/Tokenizer",
  "sap/m/Token",
  "sap/m/ScrollContainer",
  "sap/ui/model/json/JSONModel",
  "rapt/app/controller/support",
  "rapt/app/controller/filters"
], function (Dialog, Button, IconTabBar, IconTabFilter, VBox, HBox, FlexItemData, Select, Item, Input, DatePicker, TimePicker, SearchField, Table, Column, Text, Title, Tokenizer, Token, ScrollContainer, JSONModel, support, filters) {
  "use strict";

  function blank(sOp) {
    return { op: sOp, v1: "", v2: "", error: false };
  }

  function dialog(oView, oField, aInitial, mTexts) {
    var oHelp = oField.valueHelp;
    var aOperators = filters.operators(oField);
    var bSingle = !!(oField.filter && oField.filter.single);
    var bSelect = !!oHelp;
    var bDefine = !(bSelect && aOperators.length === 1);
    var sDefault = filters.defaultOperator(oField);
    var oModel = new JSONModel({ items: [], rows: [] });
    var aItems = [];
    var aRows = [];
    aInitial.forEach(function (c) {
      if (bSelect && c.condition.op === "EQ") {
        aItems.push({ value: c.condition.values[0], text: c.text });
      } else if (bDefine) {
        aRows.push({ op: c.condition.op, v1: c.condition.values[0] || "", v2: c.condition.values[1] || "", error: false });
      }
    });
    if (bDefine && aRows.length === 0) {
      aRows.push(blank(sDefault));
    }
    oModel.setData({ items: aItems, rows: aRows });

    var isBlank = function (r) {
      return filters.valueCount(r.op) > 0 && String(r.v1 || "").trim() === "" && String(r.v2 || "").trim() === "";
    };
    var rowCondition = function (r) {
      return isBlank(r) ? null : filters.condition(oField, r.op, [r.v1, r.v2]);
    };
    var itemText = function (sValue) {
      return filters.display(oField, { op: "EQ", values: [sValue] }, mTexts[sValue]);
    };

    return new Promise(function (resolve) {
      var bDone = false;
      var done = function (aResult) {
        if (!bDone) {
          bDone = true;
          resolve(aResult);
        }
      };
      var oTable;
      var oTokenizer;
      var oTitle;

      /** Selects the rows of the table that are chosen items. */
      var syncSelection = function () {
        if (!oTable) {
          return;
        }
        var aValues = oModel.getProperty("/items").map(function (it) { return filters.value(oField, String(it.value)); });
        oTable.getItems().forEach(function (oItem) {
          var oContext = oItem.getBindingContext();
          if (oContext) {
            oItem.setSelected(aValues.indexOf(filters.value(oField, String(oContext.getProperty(oHelp.element)))) >= 0);
          }
        });
      };

      /** The tokens of the chosen items and of the valid conditions. */
      var refresh = function () {
        var aCurrentRows = oModel.getProperty("/rows");
        if (bSingle && aCurrentRows.some(rowCondition) && oModel.getProperty("/items").length > 0) {
          oModel.setProperty("/items", []);
          syncSelection();
        }
        oTokenizer.destroyTokens();
        oModel.getProperty("/items").forEach(function (it, i) {
          oTokenizer.addToken(new Token({ key: "i" + i, text: it.text }));
        });
        aCurrentRows.forEach(function (r, i) {
          var oCondition = rowCondition(r);
          if (oCondition || isBlank(r)) {
            oModel.setProperty("/rows/" + i + "/error", false);
          }
          if (oCondition) {
            oTokenizer.addToken(new Token({ key: "r" + i, text: filters.display(oField, oCondition) }));
          }
        });
        oTitle.setText("Selected Items and Conditions (" + oTokenizer.getTokens().length + ")");
      };

      var removeRow = function (i) {
        var aList = oModel.getProperty("/rows").slice();
        aList.splice(i, 1);
        if (aList.length === 0) {
          aList.push(blank(sDefault));
        }
        oModel.setProperty("/rows", aList);
      };

      var valueControl = function (sProperty, bSecond, oContext) {
        var oControl;
        if (oField.kind === "date" || oField.kind === "datetime") {
          oControl = new DatePicker({ valueFormat: "yyyy-MM-dd", value: "{cond>" + sProperty + "}" });
        } else if (oField.kind === "time") {
          oControl = new TimePicker({ valueFormat: "HH:mm:ss", value: "{cond>" + sProperty + "}" });
        } else {
          oControl = new Input({
            value: "{cond>" + sProperty + "}",
            showValueHelp: bSelect,
            valueHelpRequest: function () {
              support.valueHelp(oView, oHelp, false).then(function (aValues) {
                if (aValues.length > 0) {
                  oModel.setProperty(oContext.getPath() + "/" + sProperty, aValues[0]);
                  refresh();
                }
              });
            }
          });
        }
        oControl.bindProperty("visible", { path: "cond>op", formatter: function (sOp) { return filters.valueCount(sOp) > (bSecond ? 1 : 0); } });
        oControl.bindProperty("valueState", { path: "cond>error", formatter: function (bError) { return bError ? "Error" : "None"; } });
        oControl.setValueStateText("Enter a valid value");
        oControl.setLayoutData(new FlexItemData({ growFactor: 1, baseSize: "0" }));
        return oControl.addStyleClass("raptConditionValue");
      };

      var oRows = new VBox(oView.createId("conditionsRows"), {
        items: {
          path: "cond>/rows",
          factory: function (sId, oContext) {
            return new HBox(sId, {
              alignItems: "Center",
              items: [
                new Select({
                  width: "15rem",
                  selectedKey: "{cond>op}",
                  items: aOperators.map(function (op) { return new Item({ key: op, text: filters.label(op) }); }),
                  change: refresh
                }).addStyleClass("raptConditionOperator"),
                new HBox({
                  layoutData: new FlexItemData({ growFactor: 1, baseSize: "0" }),
                  items: [valueControl("v1", false, oContext), valueControl("v2", true, oContext)]
                }),
                new Button({
                  icon: "sap-icon://decline",
                  type: "Transparent",
                  tooltip: "Remove Condition",
                  press: function () {
                    removeRow(Number(oContext.getPath().split("/").pop()));
                    refresh();
                  }
                })
              ]
            }).addStyleClass("raptConditionRow");
          }
        }
      });
      var oAdd = new Button(oView.createId("conditionsAdd"), {
        text: "Add",
        icon: "sap-icon://add",
        visible: !bSingle,
        press: function () {
          oModel.setProperty("/rows", oModel.getProperty("/rows").concat([blank(sDefault)]));
        }
      });
      // with a value help, the tabs scroll and the tokens stay visible below them
      var scroll = function (oContent) {
        return bSelect ? new ScrollContainer({ height: "22rem", vertical: true, horizontal: false, content: [oContent] }) : oContent;
      };
      var oDefine = scroll(new VBox({ items: [oRows, new HBox({ justifyContent: "End", items: [oAdd] })] }).addStyleClass("sapUiTinyMarginTop"));
      var oSearch;

      var oSelect;
      if (bSelect) {
        var aColumns = support.valueHelpColumns(oHelp, mTexts);
        oTable = new Table(oView.createId("conditionsTable"), {
          mode: bSingle ? "SingleSelectLeft" : "MultiSelect",
          includeItemInSelection: true,
          growing: true,
          growingThreshold: 20,
          columns: aColumns.map(function (c) { return new Column({ header: new Text({ text: c.label }) }); }),
          updateFinished: syncSelection,
          selectionChange: function (oEvent) {
            var bSelected = oEvent.getParameter("selected");
            var aList = bSingle && bSelected ? [] : oModel.getProperty("/items").slice();
            (oEvent.getParameter("listItems") || []).forEach(function (oItem) {
              var sValue = String(oItem.getBindingContext().getProperty(oHelp.element));
              var iIndex = aList.findIndex(function (it) { return filters.value(oField, String(it.value)) === filters.value(oField, sValue); });
              if (bSelected && iIndex < 0) {
                aList.push({ value: sValue, text: itemText(sValue) });
              } else if (!bSelected && iIndex >= 0) {
                aList.splice(iIndex, 1);
              }
            });
            oModel.setProperty("/items", aList);
            if (bSingle && bSelected && bDefine) {
              oModel.setProperty("/rows", [blank(sDefault)]);
            }
            refresh();
          }
        });
        oTable.bindAggregation("items", support.valueHelpItems(oHelp, aColumns, mTexts, []));
        oSearch = new SearchField(oView.createId("conditionsSearch"), {
          width: "100%",
          search: function (oEvent) {
            oTable.getBinding("items").filter(support.valueHelpSearch(oHelp, mTexts, oEvent.getParameter("query"), []));
          }
        });
        oSelect = new VBox({ items: [oSearch.addStyleClass("sapUiTinyMarginTop"), scroll(oTable)] });
      }

      var oMain = oSelect && bDefine
        ? new IconTabBar(oView.createId("conditionsTabs"), {
          expandable: false,
          selectedKey: aItems.length === 0 && aInitial.length > 0 ? "define" : "select",
          items: [
            new IconTabFilter({ key: "select", text: "Search and Select", content: [oSelect] }),
            new IconTabFilter({ key: "define", text: "Define Conditions", content: [oDefine] })
          ]
        }).addStyleClass("sapUiNoContentPadding")
        : oSelect || oDefine;
      oTitle = new Title({ text: "", level: "H6" }).addStyleClass("sapUiSmallMarginTop sapUiTinyMarginBottom");
      oTokenizer = new Tokenizer(oView.createId("conditionsTokens"), {
        width: "100%",
        renderMode: "Loose",
        tokenDelete: function (oEvent) {
          var aKeys = (oEvent.getParameter("tokens") || []).map(function (t) { return t.getKey(); });
          var aRowIndexes = [];
          oModel.setProperty("/items", oModel.getProperty("/items").filter(function (_it, i) { return aKeys.indexOf("i" + i) < 0; }));
          aKeys.forEach(function (k) {
            if (k[0] === "r") {
              aRowIndexes.push(Number(k.slice(1)));
            }
          });
          aRowIndexes.sort(function (a, b) { return b - a; }).forEach(removeRow);
          syncSelection();
          refresh();
        }
      });

      var oDialog = new Dialog(oView.createId("conditions"), {
        title: oField.label,
        contentWidth: bSelect ? "60rem" : "46rem",
        initialFocus: oSearch,
        resizable: true,
        draggable: true,
        content: [new VBox({ items: [oMain, oTitle, oTokenizer] }).addStyleClass("sapUiSmallMargin")],
        beginButton: new Button(oView.createId("conditionsOk"), {
          text: "OK",
          type: "Emphasized",
          press: function () {
            var bError = false;
            var aConditions = [];
            oModel.getProperty("/rows").forEach(function (r, i) {
              var oCondition = rowCondition(r);
              var bWrong = !oCondition && !isBlank(r);
              oModel.setProperty("/rows/" + i + "/error", bWrong);
              bError = bError || bWrong;
              if (oCondition) {
                aConditions.push({ condition: oCondition, text: filters.display(oField, oCondition) });
              }
            });
            if (bError) {
              if (oMain.setSelectedKey) {
                oMain.setSelectedKey("define");
              }
              return;
            }
            var aResult = oModel.getProperty("/items").map(function (it) {
              return { condition: { op: "EQ", values: [it.value] }, text: it.text };
            }).concat(aConditions).filter(function (c, i, a) {
              return a.findIndex(function (o) { return filters.text(o.condition) === filters.text(c.condition); }) === i;
            });
            done(bSingle ? aResult.slice(-1) : aResult);
            oDialog.close();
          }
        }),
        endButton: new Button(oView.createId("conditionsCancel"), {
          text: "Cancel",
          press: function () {
            oDialog.close();
          }
        }),
        afterClose: function () {
          done(null);
          oDialog.destroy();
        }
      });
      oDialog.setModel(oModel, "cond");
      oModel.attachPropertyChange(refresh);
      oView.addDependent(oDialog);
      refresh();
      oDialog.open();
    });
  }

  return {
    /**
     * Opens the value help of a filter field. aConditions: the current conditions, [{ condition,
     * text }]; resolves the new ones, or null when cancelled.
     */
    open: function (oView, oField, aConditions) {
      var oTexts = oField.valueHelp ? support.valueHelpTexts(oView, oField.valueHelp) : Promise.resolve({});
      return oTexts.then(function (mTexts) {
        return dialog(oView, oField, aConditions, mTexts);
      });
    }
  };
});
