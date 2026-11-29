sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/Filter",
  "sap/ui/model/Sorter",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageBox",
  "sap/m/MessageToast",
  "sap/m/Token",
  "sap/m/SelectDialog",
  "sap/m/StandardListItem",
  "sap/m/p13n/Popup",
  "sap/m/p13n/SelectionPanel",
  "sap/m/p13n/SortPanel",
  "rapt/app/controller/support",
  "rapt/app/controller/filters",
  "rapt/app/controller/conditions",
  "rapt/app/controller/variants"
], function (Controller, Filter, Sorter, JSONModel, MessageBox, MessageToast, Token, SelectDialog, StandardListItem, P13nPopup, SelectionPanel, SortPanel, support, filters, conditions, variants) {
  "use strict";

  function id(sName) {
    return sName.replace(/[^A-Za-z0-9_]/g, "_");
  }

  var STANDARD = "standard";

  return Controller.extend("rapt.app.controller.List", {
    /** The avatar in the title of the page, standalone (D116): the menu of the user. */
    onUserMenu: function (oEvent) {
      this.getOwnerComponent().openUserMenu(oEvent.getSource());
    },

    onInit: function () {
      this._sSet = this.byId("page").data("set");
      var oPage = this._page();
      var oVisible = {};
      oPage.list.filterFields.forEach(function (f) {
        oVisible[f.property] = oPage.list.selectionFields.some(function (s) { return s.property === f.property; });
      });
      this._oLr = new JSONModel({ visible: oVisible, columns: {}, sort: [], active: 0, summary: "Filtered By: None", tableTitle: oPage.typeNamePlural, count: undefined, variant: STANDARD, defaultVariant: STANDARD, modified: false, variants: [{ key: STANDARD, title: oPage.typeNamePlural, author: "", changeable: false, favorite: true }], view: "both", chartSelection: "", tab: "all", tabCounts: {} });
      this._aFilters = [];
      this.getView().setModel(this._oLr, "lr");
      this._oStandard = this._state();
      if (oPage.draft) {
        // the draft condition needs the user (D58)
        var oList = this;
        this.getOwnerComponent().whenUser(function () {
          // once the table is bound to the model
          var fnApply = function () {
            if (oList.byId("table").getBinding("items")) {
              oList._applyTableFilters();
            } else {
              setTimeout(fnApply, 50);
            }
          };
          fnApply();
        });
      }
      // the default values of the filters (@Consumption.filter.defaultValue, D57)
      var bDefaults = false;
      oPage.list.filterFields.forEach(function (f) {
        if (f.filter && f.filter.defaultValue !== undefined) {
          bDefaults = true;
          this._oStandard.filters[f.property] = f.kind === "boolean" || f.kind === "enum" ? f.filter.defaultValue : ["=" + f.filter.defaultValue];
          if (this._oStandard.visible.indexOf(f.property) < 0) {
            this._oStandard.visible.push(f.property);
          }
        }
      }, this);
      this._bFilterDefaults = bDefaults;
      // the bindings of other pages do not see the changes of this one: refresh when coming back
      var oRouter = this.getOwnerComponent().getRouter();
      var oRoute = oRouter.getRoute(this._sSet + "List");
      if (oRoute) {
        oRoute.attachPatternMatched(this._onListMatched, this);
      }
      var that = this;
      // the chart of an Analytical List Page, the counts of the tabs of a worklist (D53)
      this._loadChart();
      this._loadTabCounts();
      this._oStore = variants.store(this.getOwnerComponent(), this._sSet + "List");
      this._oStore.load().then(function (oData) {
        var aItems = [that._oLr.getProperty("/variants/0")].concat(oData.items.map(function (v) {
          return { key: v.key, title: v.title, author: "", changeable: true, favorite: v.favorite !== false, content: v.content };
        }));
        that._oLr.setProperty("/variants", aItems);
        var sDefault = aItems.some(function (v) { return v.key === oData.defaultKey; }) ? oData.defaultKey : STANDARD;
        that._oLr.setProperty("/defaultVariant", sDefault);
        if (sDefault !== STANDARD || that._bFilterDefaults) {
          that._selectVariant(sDefault);
        }
      });
    },

    _page: function () {
      return support.page(this, this._sSet);
    },

    _onListMatched: function () {
      if (this.getOwnerComponent().takeStale(this._sSet)) {
        this._loadChart();
        this._loadTabCounts();
        this.byId("table").getBinding("items").refresh();
        this.byId("table").removeSelections(true);
        this.getView().getModel("ui").setProperty("/tableSelected", false);
      }
    },

    _field: function (sProperty) {
      return this._page().list.filterFields.find(function (f) { return f.property === sProperty; });
    },

    /** The filters, the search, the visible filters and columns, the sort order: a variant. */
    _state: function () {
      var oState = { filters: {}, search: "", visible: [], hidden: [], sort: this._oLr.getProperty("/sort").slice() };
      var oVisible = this._oLr.getProperty("/visible");
      var oColumns = this._oLr.getProperty("/columns");
      this._page().list.filterFields.forEach(function (oField) {
        if (oVisible[oField.property]) {
          oState.visible.push(oField.property);
        }
        var oControl = this.byId("filter_" + id(oField.property));
        if (!oControl) {
          return;
        }
        if (oField.kind === "boolean" || oField.kind === "enum") {
          if (oControl.getSelectedKey() !== "") {
            oState.filters[oField.property] = oControl.getSelectedKey();
          }
        } else if (oControl.getTokens().length > 0) {
          // the conditions as texts (=x, *x*, a...b, !(…)): the keys of the tokens (D68)
          oState.filters[oField.property] = oControl.getTokens().map(function (t) { return t.getKey(); });
        }
      }, this);
      Object.keys(oColumns).forEach(function (sProperty) {
        if (oColumns[sProperty] === false) {
          oState.hidden.push(sProperty);
        }
      });
      if (this.byId("search")) {
        oState.search = this.byId("search").getValue();
      }
      return oState;
    },

    _applyState: function (oState) {
      var oVisible = {};
      var oColumns = {};
      this._page().list.filterFields.forEach(function (oField) {
        oVisible[oField.property] = oState.visible.indexOf(oField.property) >= 0;
        var oControl = this.byId("filter_" + id(oField.property));
        var vValue = oState.filters[oField.property];
        if (!oControl) {
          return;
        }
        if (oField.kind === "boolean" || oField.kind === "enum") {
          oControl.setSelectedKey(vValue || "");
        } else {
          if (vValue && !Array.isArray(vValue)) {
            // a date range of a variant saved before D68: { from, to }
            vValue = vValue.from ? [vValue.to ? vValue.from + "..." + vValue.to : "=" + vValue.from] : [];
          }
          oControl.setValue("");
          oControl.setValueState("None");
          oControl.setTokens((vValue || []).map(function (sText) {
            var oCondition = filters.parse(oField, sText);
            return oCondition ? this._token(oField, oCondition) : null;
          }, this).filter(Boolean));
          this._describe(oControl, oField);
        }
      }, this);
      oState.hidden.forEach(function (sProperty) { oColumns[sProperty] = false; });
      this._oLr.setProperty("/visible", oVisible);
      this._oLr.setProperty("/columns", oColumns);
      this._oLr.setProperty("/sort", oState.sort.slice());
      if (this.byId("search")) {
        this.byId("search").setValue(oState.search || "");
      }
      this._applySort();
      this.onSearch();
      this._oLr.setProperty("/modified", false);
    },

    _applySort: function () {
      var oBinding = this.byId("table").getBinding("items");
      oBinding.sort(this._oLr.getProperty("/sort").map(function (s) { return new Sorter(s.key, s.descending); }));
    },

    /** Turns the text typed in a filter field into a token (condition). */
    _commitText: function (oControl) {
      var sText = oControl.getValue();
      if (sText.trim() === "") {
        oControl.setValueState("None");
        return true;
      }
      var oCondition = filters.parse(this._field(oControl.data("property")), sText);
      if (!oCondition) {
        oControl.setValueState("Error");
        oControl.setValueStateText("Enter a valid value or condition (=, !=, >, >=, <, <=, a...b, *x*)");
        return false;
      }
      var oField = this._field(oControl.data("property"));
      var sKey = filters.text(oCondition);
      if (oField.filter && oField.filter.single) {
        oControl.removeAllTokens();
      }
      if (!oControl.getTokens().some(function (t) { return t.getKey() === sKey; })) {
        oControl.addToken(this._token(oField, oCondition));
        this._describe(oControl, oField);
      }
      oControl.setValue("");
      oControl.setValueState("None");
      return true;
    },

    /** The token of a condition: its text as key (parsed by onSearch, kept in variants), shown as in SAP Fiori elements. */
    _token: function (oField, oCondition, sText) {
      return new Token({ key: filters.text(oCondition), text: sText || filters.display(oField, oCondition) });
    },

    /** Shows the descriptions of the values of a value help in the "equal to" tokens: "Euro (EUR)". */
    _describe: function (oControl, oField) {
      if (!oField.valueHelp || !oField.valueHelp.text) {
        return;
      }
      this._mTexts = this._mTexts || {};
      if (!this._mTexts[oField.property]) {
        this._mTexts[oField.property] = support.valueHelpTexts(this.getView(), oField.valueHelp);
      }
      this._mTexts[oField.property].then(function (mTexts) {
        oControl.getTokens().forEach(function (t) {
          var oCondition = filters.parse(oField, t.getKey());
          if (oCondition && oCondition.op === "EQ" && mTexts[oCondition.values[0]] !== undefined) {
            t.setText(filters.display(oField, oCondition, mTexts[oCondition.values[0]]));
          }
        });
      });
    },

    onFilterSubmit: function (oEvent) {
      if (this._commitText(oEvent.getSource())) {
        this.onSearch();
      }
    },

    onFilterChange: function () {
      this._oLr.setProperty("/modified", true);
      this._summarize();
    },

    onSearch: function () {
      var oPage = this._page();
      var aFilters = [];
      var bValid = true;
      oPage.list.filterFields.forEach(function (oField) {
        var oControl = this.byId("filter_" + id(oField.property));
        if (!oControl) {
          return;
        }
        var oFilter = null;
        // a mandatory filter (@Consumption.filter.mandatory, D57)
        if (oField.filter && oField.filter.mandatory) {
          var bEmpty = oControl.getTokens ? oControl.getTokens().length === 0 && oControl.getValue() === "" : oControl.getSelectedKey() === "";
          oControl.setValueState(bEmpty ? "Error" : "None");
          if (bEmpty) {
            oControl.setValueStateText("Fill in this filter");
            bValid = false;
          }
        }
        if (oField.kind === "boolean") {
          var sKey = oControl.getSelectedKey();
          oFilter = sKey === "" ? null : new Filter(oField.property, "EQ", sKey === "true");
        } else if (oField.kind === "enum") {
          var sMember = oControl.getSelectedKey();
          oFilter = sMember === "" ? null : new Filter(oField.property, "EQ", sMember);
        } else {
          bValid = this._commitText(oControl) && bValid;
          var aConditions = oControl.getTokens().map(function (t) { return filters.parse(oField, t.getKey()); }).filter(Boolean);
          oFilter = filters.fieldFilter(oField, aConditions);
        }
        if (oFilter) {
          aFilters.push(oFilter);
        }
      }, this);
      if (!bValid) {
        return;
      }
      var oBinding = this.byId("table").getBinding("items");
      if (oPage.list.searchable && this.byId("search")) {
        var sSearch = this.byId("search").getValue().trim();
        oBinding.changeParameters({ $search: sSearch === "" ? undefined : sSearch });
      }
      this._aFilters = aFilters;
      this._applyTableFilters();
      this._loadChart();
      this._loadTabCounts();
      this._summarize();
    },

    /** The filters of the filter bar, and the value selected in the chart (Analytical List Page). */
    _applyTableFilters: function () {
      var aFilters = this._aFilters.slice();
      var oChart = this._page().charts[0];
      var sSelection = this._oLr.getProperty("/chartSelection");
      if (this._page().floorplan === "analyticalListPage" && oChart && sSelection !== "") {
        aFilters.push(new Filter(oChart.dimension.property, "EQ", sSelection));
      }
      // the members of an enumeration type (D55): OpenUI5 does not write their literals, they go
      // to the $filter parameter of the binding (with the draft condition of the list)
      var oPage = this._page();
      var aEnum = [];
      aFilters = aFilters.filter(function (oFilter) {
        var oField = (oPage.fields || {})[oFilter.getPath()];
        if (oField && oField.kind === "enum" && !oFilter.getFilters()) {
          aEnum.push(oFilter.getPath() + " eq '" + String(oFilter.getValue1()).replace(/'/g, "''") + "'");
          return false;
        }
        return true;
      });
      var oBinding = this.byId("table").getBinding("items");
      if (!oBinding) {
        return;
      }
      var sDraft = this._draftClause();
      if (aEnum.length > 0 || this._bEnumFilter || sDraft !== "") {
        var aClauses = (sDraft === "" ? [] : ["(" + sDraft + ")"]).concat(aEnum);
        var sFilter = aClauses.length > 0 ? aClauses.join(" and ") : undefined;
        if (sFilter !== this._sParameterFilter) {
          this._sParameterFilter = sFilter;
          oBinding.changeParameters({ $filter: sFilter });
        }
        this._bEnumFilter = aEnum.length > 0;
      }
      oBinding.filter(aFilters.length > 0 ? new Filter({ filters: aFilters, and: true }) : []);
    },

    /**
     * The draft condition of the list (D58, D81), as Fiori Elements, with SiblingEntity (the draft of
     * the user): all (the own drafts, and the active instances without an own draft), own drafts,
     * locked by another user (a draft the user does not see), no changes.
     */
    _draftClause: function () {
      if (!this._page().draft) {
        return "";
      }
      var oStatus = this.byId("filter_EditingStatus");
      var sStatus = oStatus ? oStatus.getSelectedKey() : "";
      if (sStatus === "own") {
        return "IsActiveEntity eq false";
      }
      if (sStatus === "locked") {
        return "IsActiveEntity eq true and HasDraftEntity eq true and SiblingEntity/IsActiveEntity eq null";
      }
      if (sStatus === "unchanged") {
        return "IsActiveEntity eq true and HasDraftEntity eq false";
      }
      return "(IsActiveEntity eq false or SiblingEntity/IsActiveEntity eq null)";
    },

    _service: function () {
      return this.getOwnerComponent().getManifestEntry("/sap.app/dataSources/mainService/uri");
    },

    /** The $filter of the filter bar, for the requests of the chart and of the tab counts. */
    _odataFilter: function (sExtra) {
      var sFilter = this._aFilters.length > 0 ? filters.toOData(new Filter({ filters: this._aFilters, and: true }), this._page().fields) : "";
      return [sFilter, sExtra].filter(Boolean).join(" and ");
    },

    _searchParameter: function () {
      var oSearch = this.byId("search");
      var sSearch = oSearch ? oSearch.getValue().trim() : "";
      return sSearch === "" ? "" : "&$search=" + encodeURIComponent(sSearch);
    },

    /** The chart of the Analytical List Page: the groups of its dimension ($apply). */
    _loadChart: function () {
      var oPage = this._page();
      var oSpec = oPage.charts[0];
      var oChart = this.byId("chart");
      if (oPage.floorplan !== "analyticalListPage" || !oSpec || !oChart) {
        return;
      }
      var sFilter = this._odataFilter();
      var sApply = (sFilter ? "filter(" + sFilter + ")/" : "") + "groupby((" + oSpec.dimension.property + "),aggregate(" + oSpec.measures.map(function (m) {
        return m.property + " with " + m.aggregation + " as " + m.property;
      }).join(",") + "))";
      var that = this;
      fetch(this._service() + this._sSet + "?$apply=" + encodeURIComponent(sApply) + "&$orderby=" + encodeURIComponent(oSpec.dimension.property) + "&$top=50" + this._searchParameter(), { credentials: "same-origin", headers: { accept: "application/json" } })
        .then(function (r) { return r.ok ? r.json() : { value: [] }; })
        .then(function (oData) {
          oChart.setData((oData.value || []).map(function (row) {
            var v = row[oSpec.dimension.property];
            return { key: v === null ? "" : String(v), label: v === null || v === "" ? "(empty)" : String(v), values: oSpec.measures.map(function (m) { return Number(row[m.property]) || 0; }) };
          }), oSpec.measures.map(function (m) { return m.label; }));
          that._oChartRows = oData.value || [];
        })
        .catch(function () { oChart.setData([], []); });
    },

    onChartSelect: function (oEvent) {
      this._oLr.setProperty("/chartSelection", oEvent.getParameter("value"));
      this._applyTableFilters();
    },

    onViewSwitch: function (oEvent) {
      this._oLr.setProperty("/view", oEvent.getParameter("item").getKey());
    },

    /** Worklist: a tab is a selection variant (@UI.selectionVariant), its filter a parameter of the list. */
    onWorklistTab: function (oEvent) {
      var sKey = oEvent.getParameter("key");
      var oVariant = this._page().selectionVariants.find(function (v) { return v.key === sKey; });
      this._oLr.setProperty("/tab", sKey);
      var sDraft = this._draftClause();
      var sFilter = [sDraft, oVariant && oVariant.filter ? oVariant.filter : ""].filter(Boolean).map(function (f) { return "(" + f + ")"; }).join(" and ");
      this.byId("table").getBinding("items").changeParameters({ $filter: sFilter || undefined });
    },

    _loadTabCounts: function () {
      var oPage = this._page();
      if (oPage.floorplan !== "worklist" || oPage.selectionVariants.length === 0) {
        return;
      }
      var that = this;
      var aTabs = [{ key: "all" }].concat(oPage.selectionVariants);
      aTabs.forEach(function (oTab) {
        var sFilter = that._odataFilter(oTab.filter ? "(" + oTab.filter + ")" : "");
        fetch(that._service() + that._sSet + "/$count" + (sFilter ? "?$filter=" + encodeURIComponent(sFilter) : "?") + that._searchParameter(), { credentials: "same-origin" })
          .then(function (r) { return r.ok ? r.text() : ""; })
          .then(function (sCount) { that._oLr.setProperty("/tabCounts/" + oTab.key, sCount.trim()); })
          .catch(function () { /* no count */ });
      });
    },

    /** "Filtered By: …" in the collapsed header, the count of "Adapt Filters (n)". */
    _summarize: function () {
      var oState = this._state();
      var aLabels = [];
      Object.keys(oState.filters).forEach(function (sProperty) {
        var oField = this._field(sProperty);
        var vValue = oState.filters[sProperty];
        aLabels.push(oField.label + (Array.isArray(vValue) && vValue.length > 1 ? " (" + vValue.length + ")" : ""));
      }, this);
      if (oState.search && oState.search.trim() !== "") {
        aLabels.unshift("Search");
      }
      this._oLr.setProperty("/active", aLabels.length);
      this._oLr.setProperty("/summary", "Filtered By: " + (aLabels.length === 0 ? "None" : aLabels.join(", ")));
    },

    onClearFilters: function () {
      if (this.byId("filter_EditingStatus")) {
        this.byId("filter_EditingStatus").setSelectedKey("");
      }
      var oState = this._state();
      oState.filters = {};
      oState.search = "";
      this._applyState(oState);
      this._oLr.setProperty("/modified", true);
    },

    onAdaptFilters: function () {
      var that = this;
      var oVisible = this._oLr.getProperty("/visible");
      var oDialog = new SelectDialog({
        title: "Adapt Filters",
        multiSelect: true,
        rememberSelections: false,
        items: this._page().list.filterFields.map(function (f) {
          return new StandardListItem({ title: f.label, description: f.property, selected: oVisible[f.property] === true });
        }),
        search: function (oEvent) {
          var sValue = (oEvent.getParameter("value") || "").toLowerCase();
          oEvent.getSource().getItems().forEach(function (oItem) {
            oItem.setVisible(oItem.getTitle().toLowerCase().indexOf(sValue) >= 0);
          });
        },
        confirm: function (oEvent) {
          var aSelected = (oEvent.getParameter("selectedItems") || []).map(function (oItem) { return oItem.getDescription(); });
          var oNew = {};
          that._page().list.filterFields.forEach(function (f) {
            oNew[f.property] = aSelected.indexOf(f.property) >= 0;
          });
          var oState = that._state();
          oState.visible = aSelected;
          // a hidden filter does not filter
          Object.keys(oState.filters).forEach(function (sProperty) {
            if (!oNew[sProperty]) {
              delete oState.filters[sProperty];
            }
          });
          that._applyState(oState);
          that._oLr.setProperty("/modified", true);
        },
        afterClose: function () {
          oDialog.destroy();
        }
      });
      this.getView().addDependent(oDialog);
      oDialog.open();
    },

    onTableSettings: function (oEvent) {
      var that = this;
      var oTable = this._page().list.table;
      var oColumns = this._oLr.getProperty("/columns");
      var aSort = this._oLr.getProperty("/sort");
      var oSelection = new SelectionPanel({ title: "Columns", showHeader: true, enableCount: true, enableReorder: false });
      oSelection.setP13nData(oTable.columns.map(function (c) {
        return { key: c.property, label: c.label, visible: oColumns[c.property] !== false };
      }));
      var oSort = new SortPanel({ title: "Sort" });
      oSort.setP13nData(oTable.columns.map(function (c) {
        var oSorted = aSort.find(function (s) { return s.key === c.property; });
        return { key: c.property, label: c.label, sorted: !!oSorted, descending: oSorted ? oSorted.descending : false };
      }));
      var oPopup = new P13nPopup({
        title: "View Settings",
        panels: [oSelection, oSort],
        close: function (oClose) {
          if (oClose.getParameter("reason") === "Ok") {
            var oNew = {};
            oSelection.getP13nData().forEach(function (o) {
              if (!o.visible) {
                oNew[o.key] = false;
              }
            });
            that._oLr.setProperty("/columns", oNew);
            that._oLr.setProperty("/sort", oSort.getP13nData().filter(function (o) { return o.sorted; }).map(function (o) {
              return { key: o.key, descending: !!o.descending };
            }));
            that._applySort();
            that._oLr.setProperty("/modified", true);
          }
          oPopup.destroy();
        }
      });
      this.getView().addDependent(oPopup);
      oPopup.open(oEvent.getSource());
    },

    /** The value help of a filter field: "Search and Select" (value help) and "Define Conditions" (D68). */
    onFilterValueHelp: function (oEvent) {
      var oControl = oEvent.getSource();
      var oField = this._field(oControl.data("property"));
      var that = this;
      if (!this._commitText(oControl)) {
        oControl.setValue("");
        oControl.setValueState("None");
      }
      var aCurrent = oControl.getTokens().map(function (t) {
        var oCondition = filters.parse(oField, t.getKey());
        return oCondition ? { condition: oCondition, text: t.getText() } : null;
      }).filter(Boolean);
      conditions.open(this.getView(), oField, aCurrent).then(function (aConditions) {
        if (!aConditions) {
          return;
        }
        oControl.setTokens(aConditions.map(function (c) { return that._token(oField, c.condition, c.text); }));
        oControl.setValueState("None");
        that.onFilterChange();
      });
    },

    _items: function () {
      return this._oLr.getProperty("/variants");
    },

    _selectVariant: function (sKey) {
      var oItem = this._items().find(function (v) { return v.key === sKey; });
      this._oLr.setProperty("/variant", oItem ? sKey : STANDARD);
      this._applyState(oItem && oItem.content ? oItem.content : this._oStandard);
    },

    onVariantSelect: function (oEvent) {
      this._selectVariant(oEvent.getParameter("key"));
    },

    _persist: function () {
      var sDefault = this._oLr.getProperty("/defaultVariant");
      this._oStore.save({
        defaultKey: sDefault,
        items: this._items().filter(function (v) { return v.key !== STANDARD; }).map(function (v) {
          return { key: v.key, title: v.title, favorite: v.favorite, content: v.content };
        })
      }).catch(function () {
        MessageToast.show("The view could not be saved");
      });
    },

    onVariantSave: function (oEvent) {
      var sKey = oEvent.getParameter("key") || ("v" + Date.now());
      var aItems = this._items().slice();
      var oContent = this._state();
      if (oEvent.getParameter("overwrite")) {
        aItems = aItems.map(function (v) { return v.key === sKey ? Object.assign({}, v, { content: oContent }) : v; });
      } else {
        aItems.push({ key: sKey, title: oEvent.getParameter("name"), author: "", changeable: true, favorite: true, content: oContent });
      }
      this._oLr.setProperty("/variants", aItems);
      if (oEvent.getParameter("def")) {
        this._oLr.setProperty("/defaultVariant", sKey);
      }
      this._oLr.setProperty("/variant", sKey);
      this._oLr.setProperty("/modified", false);
      this._persist();
    },

    onVariantManage: function (oEvent) {
      var aDeleted = oEvent.getParameter("deleted") || [];
      var aRenamed = oEvent.getParameter("renamed") || [];
      var aFavorites = oEvent.getParameter("fav") || [];
      var aItems = this._items().filter(function (v) { return aDeleted.indexOf(v.key) < 0; }).map(function (v) {
        var oRename = aRenamed.find(function (r) { return r.key === v.key; });
        var oFavorite = aFavorites.find(function (f) { return f.key === v.key; });
        return Object.assign({}, v, oRename ? { title: oRename.name } : {}, oFavorite ? { favorite: oFavorite.visible } : {});
      });
      this._oLr.setProperty("/variants", aItems);
      var sDefault = oEvent.getParameter("def");
      if (sDefault !== undefined) {
        this._oLr.setProperty("/defaultVariant", sDefault);
      }
      if (aDeleted.indexOf(this._oLr.getProperty("/defaultVariant")) >= 0) {
        this._oLr.setProperty("/defaultVariant", STANDARD);
      }
      if (aDeleted.indexOf(this._oLr.getProperty("/variant")) >= 0) {
        this._selectVariant(STANDARD);
      }
      this._persist();
    },

    onUpdateFinished: function (oEvent) {
      var iTotal = oEvent.getParameter("total");
      var sPlural = this.byId("tableTitle").data("plural");
      var oBinding = this.byId("table").getBinding("items");
      var bKnown = oBinding && oBinding.isLengthFinal();
      this._oLr.setProperty("/tableTitle", bKnown ? sPlural + " (" + iTotal + ")" : sPlural);
    },

    onSelectionChange: function () {
      this.getView().getModel("ui").setProperty("/tableSelected", !!this.byId("table").getSelectedItem());
    },

    onItemPress: function (oEvent) {
      var oContext = oEvent.getSource().getBindingContext();
      this.getOwnerComponent().getRouter().navTo(this._sSet + "Object", { key: support.keyOf(oContext.getPath()) });
    },

    onCreate: function () {
      var oModel = this.getView().getModel();
      var that = this;
      if (this._page().draft) {
        // draft (D54): a new draft at once, then its object page in edit mode
        var oDraft = oModel.bindList("/" + this._sSet, undefined, undefined, undefined, { $$updateGroupId: "$auto" }).create({});
        oDraft.created().then(function () {
          that.getOwnerComponent().markStale();
          that.getOwnerComponent().getRouter().navTo(that._sSet + "Object", { key: support.keyOf(oDraft.getPath()) });
        }, function (oError) {
          MessageBox.error(support.errorText(oError));
        });
        return;
      }
      var oBinding = oModel.bindList("/" + this._sSet, undefined, undefined, undefined, { $$updateGroupId: "changes" });
      this.getOwnerComponent().setTransient(oBinding.create({}));
      this.getOwnerComponent().getRouter().navTo(this._sSet + "New");
    },

    onDelete: function () {
      var oItem = this.byId("table").getSelectedItem();
      if (!oItem) {
        return;
      }
      var oContext = oItem.getBindingContext();
      var that = this;
      MessageBox.confirm("Delete this object?", {
        onClose: function (sAction) {
          if (sAction !== MessageBox.Action.OK) {
            return;
          }
          oContext.delete("$auto").then(function () {
            that.getView().getModel("ui").setProperty("/tableSelected", false);
            MessageToast.show("Object deleted");
          }, function (oError) {
            MessageBox.error(support.errorText(oError));
          });
        }
      });
    },

    onAction: function (oEvent) {
      var oButton = oEvent.getSource();
      var oPage = this._page();
      var oAction = support.action(oPage, oButton.data("action"), oPage.list.table.actions);
      var oItem = this.byId("table").getSelectedItem();
      var oContext = oItem ? oItem.getBindingContext() : undefined;
      var that = this;
      if (!oAction || (!oAction.static && !oContext)) {
        return;
      }
      support.invoke(this.getView(), oPage, oAction, oContext).then(function (oResult) {
        if (oResult === null) {
          return;
        }
        MessageToast.show(oAction.label + ": done");
        that.byId("table").getBinding("items").refresh();
        if ((oAction.factory || oAction.static) && oResult && oAction.returnsEntity) {
          that.getOwnerComponent().getRouter().navTo(that._sSet + "Object", { key: support.keyPredicate(oPage, oResult.getObject()) });
        }
      }, function (oError) {
        MessageBox.error(support.errorText(oError));
      });
    }
  });
});
