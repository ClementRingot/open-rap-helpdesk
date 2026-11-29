sap.ui.define([
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/ui/core/format/DateFormat"
], function (Filter, FilterOperator, DateFormat) {
  "use strict";

  var NUMERIC = { integer: true, decimal: true, amount: true };
  var DAYS = { date: true, datetime: true };
  var PREFIXES = [["!=", "NE"], [">=", "GE"], ["<=", "LE"], [">", "GT"], ["<", "LT"], ["=", "EQ"]];
  var SIGNS = { EQ: "=", NE: "!=", GT: ">", GE: ">=", LT: "<", LE: "<=" };
  var EMPTY = "<empty>";
  /** The operators of "Define Conditions"; an exclusion names the operator it negates. */
  var OPERATORS = {
    EQ: { text: "equal to", values: 1 },
    Contains: { text: "contains", values: 1 },
    StartsWith: { text: "starts with", values: 1 },
    EndsWith: { text: "ends with", values: 1 },
    BT: { text: "between", values: 2 },
    LT: { text: "less than", values: 1 },
    LE: { text: "less than or equal to", values: 1 },
    GT: { text: "greater than", values: 1 },
    GE: { text: "greater than or equal to", values: 1 },
    Empty: { text: "empty", values: 0 },
    NE: { text: "not equal to", values: 1, exclude: "EQ" },
    NotContains: { text: "does not contain", values: 1, exclude: "Contains" },
    NotStartsWith: { text: "does not start with", values: 1, exclude: "StartsWith" },
    NotEndsWith: { text: "does not end with", values: 1, exclude: "EndsWith" },
    NB: { text: "not between", values: 2, exclude: "BT" },
    NOTLT: { text: "not less than", values: 1, exclude: "LT" },
    NOTLE: { text: "not less than or equal to", values: 1, exclude: "LE" },
    NOTGT: { text: "not greater than", values: 1, exclude: "GT" },
    NOTGE: { text: "not greater than or equal to", values: 1, exclude: "GE" },
    NotEmpty: { text: "not empty", values: 0, exclude: "Empty" }
  };
  var COMPARISONS = ["EQ", "BT", "LT", "LE", "GT", "GE"];
  var PATTERNS = { Contains: true, StartsWith: true, EndsWith: true, NotContains: true, NotStartsWith: true, NotEndsWith: true };
  /** The exclusions of comparisons as the opposite comparison: not less than 5 is 5 or more. */
  var OPPOSITE = { NOTLT: "GE", NOTLE: "GT", NOTGT: "LE", NOTGE: "LT" };

  function negation(sOp) {
    return Object.keys(OPERATORS).find(function (k) { return OPERATORS[k].exclude === sOp; });
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  /** A date typed or picked: ISO (yyyy-MM-dd), or in the format of the locale. */
  function day(sValue) {
    var aIso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(sValue);
    if (aIso) {
      var oDate = new Date(Date.UTC(Number(aIso[1]), Number(aIso[2]) - 1, Number(aIso[3])));
      return oDate.getUTCMonth() === Number(aIso[2]) - 1 && oDate.getUTCDate() === Number(aIso[3]) ? sValue : null;
    }
    if (!DateFormat) {
      return null;
    }
    var oParsed = ["medium", "short", "long"].map(function (sStyle) {
      return DateFormat.getDateInstance({ style: sStyle }).parse(sValue);
    }).find(function (o) { return o && !isNaN(o.getTime()); });
    return oParsed ? oParsed.getFullYear() + "-" + pad(oParsed.getMonth() + 1) + "-" + pad(oParsed.getDate()) : null;
  }

  /** The value of a condition as kept in the token key: dates in ISO, times as HH:mm:ss; null when invalid. */
  function normalize(oField, sValue) {
    var s = String(sValue === null || sValue === undefined ? "" : sValue).trim();
    if (DAYS[oField.kind]) {
      return s === "" ? null : day(s);
    }
    if (oField.kind === "time") {
      var aTime = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(s);
      return aTime && Number(aTime[1]) < 24 && Number(aTime[2]) < 60 ? pad(aTime[1]) + ":" + aTime[2] + ":" + (aTime[3] || "00") : null;
    }
    return valid(oField, s) ? s : null;
  }

  function valid(oField, sValue) {
    if (sValue === "") {
      return false;
    }
    if (NUMERIC[oField.kind]) {
      return /^[-+]?\d*[.,]?\d+$/.test(sValue);
    }
    if (oField.kind === "digits") {
      return /^\d+$/.test(sValue) && (!oField.maxLength || sValue.length <= oField.maxLength);
    }
    if (oField.kind === "uuid") {
      return /^[0-9a-fA-F-]+$/.test(sValue);
    }
    return true;
  }

  var filters = {
    /** The operators allowed for a field: its type, then `@Consumption.filter.selectionType` (FilterExpressionRestrictions). */
    operators: function (oField) {
      var aInclude;
      if (oField.kind === "boolean" || oField.kind === "enum") {
        return ["EQ"];
      }
      if (oField.kind === "uuid") {
        aInclude = ["EQ"];
      } else if (oField.kind === "text") {
        aInclude = ["EQ", "Contains", "StartsWith", "EndsWith", "BT", "LT", "LE", "GT", "GE", "Empty"];
      } else if (DAYS[oField.kind] || oField.kind === "time") {
        aInclude = COMPARISONS.concat(["Empty"]);
      } else {
        aInclude = COMPARISONS.slice();
      }
      var sAllowed = oField.filter && oField.filter.expressions;
      if (sAllowed === "SingleValue") {
        return ["EQ"];
      }
      if (sAllowed === "SingleRange" || sAllowed === "MultiRange") {
        aInclude = aInclude.filter(function (op) { return COMPARISONS.indexOf(op) >= 0; });
      }
      // one range: no exclusion
      return sAllowed === "SingleRange" ? aInclude : aInclude.concat(aInclude.map(negation).filter(Boolean));
    },

    /** The label of an operator ("equal to"), and the number of its values (0, 1 or 2). */
    label: function (sOp) {
      return OPERATORS[sOp] ? OPERATORS[sOp].text : sOp;
    },

    valueCount: function (sOp) {
      return OPERATORS[sOp] ? OPERATORS[sOp].values : 1;
    },

    /** An exclusion: and'ed with the other conditions of the field (the included ones are or'ed). */
    isExclude: function (sOp) {
      return !!(OPERATORS[sOp] && OPERATORS[sOp].exclude);
    },

    /** The operator of a value typed alone: "contains" for a free text, "equal to" for a key or a value help. */
    defaultOperator: function (oField) {
      return oField.kind === "text" && !oField.key && !oField.valueHelp && filters.operators(oField).indexOf("Contains") >= 0 ? "Contains" : "EQ";
    },

    /** The condition of an operator and its values (the rows of "Define Conditions"); null when not valid for the field. */
    condition: function (oField, sOp, aValues) {
      if (!OPERATORS[sOp] || filters.operators(oField).indexOf(sOp) < 0) {
        return null;
      }
      var aNormalized = (aValues || []).slice(0, OPERATORS[sOp].values).map(function (v) { return normalize(oField, v); });
      if (aNormalized.length < OPERATORS[sOp].values || aNormalized.some(function (v) { return v === null; })) {
        return null;
      }
      return { op: sOp, values: aNormalized };
    },

    /** The condition of a text typed in a filter field (or of a token key); null when it is not valid for the field. */
    parse: function (oField, sText) {
      var oRead = filters._read(oField, String(sText).trim());
      return oRead ? filters.condition(oField, oRead.op, oRead.values) : null;
    },

    _read: function (oField, sValue) {
      if (sValue === "") {
        return null;
      }
      if (sValue === EMPTY) {
        return { op: "Empty", values: [] };
      }
      if (sValue.indexOf("!(") === 0 && sValue[sValue.length - 1] === ")") {
        var oInner = filters._read(oField, sValue.slice(2, -1).trim());
        var sNot = oInner && negation(oInner.op);
        return sNot ? { op: sNot, values: oInner.values } : null;
      }
      var iRange = sValue.indexOf("...");
      var aDays = DAYS[oField.kind] && iRange < 0 ? sValue.split(" - ") : [];
      if (iRange > 0 && !/^[!<>=]/.test(sValue)) {
        return { op: "BT", values: [sValue.slice(0, iRange).trim(), sValue.slice(iRange + 3).trim()] };
      }
      if (aDays.length === 2) {
        return { op: "BT", values: [aDays[0].trim(), aDays[1].trim()] };
      }
      var aPrefix = PREFIXES.find(function (p) { return sValue.indexOf(p[0]) === 0; });
      if (aPrefix) {
        return { op: aPrefix[1], values: [sValue.slice(aPrefix[0].length).trim()] };
      }
      if (oField.kind === "text" && sValue.length > 1 && sValue[0] === "*" && sValue[sValue.length - 1] === "*") {
        return { op: "Contains", values: [sValue.slice(1, -1)] };
      }
      if (oField.kind === "text" && sValue.length > 1 && sValue[sValue.length - 1] === "*") {
        return { op: "StartsWith", values: [sValue.slice(0, -1)] };
      }
      if (oField.kind === "text" && sValue.length > 1 && sValue[0] === "*") {
        return { op: "EndsWith", values: [sValue.slice(1)] };
      }
      return { op: filters.defaultOperator(oField), values: [sValue] };
    },

    /** The text of a condition, kept as the key of its token (parsed back by parse). */
    text: function (oCondition) {
      var v = oCondition.values;
      switch (oCondition.op) {
        case "Empty": return EMPTY;
        case "BT": return v[0] + "..." + v[1];
        case "Contains": return "*" + v[0] + "*";
        case "StartsWith": return v[0] + "*";
        case "EndsWith": return "*" + v[0];
        default:
          if (SIGNS[oCondition.op]) {
            return SIGNS[oCondition.op] + v[0];
          }
          return "!(" + filters.text({ op: OPERATORS[oCondition.op].exclude, values: v }) + ")";
      }
    },

    /**
     * The text shown in the token, as SAP Fiori elements: "equal to" without its sign (with the
     * description of a value help: "Euro (EUR)"), exclusions as `!(…)`, dates in the format of the locale.
     */
    display: function (oField, oCondition, sDescription) {
      var aValues = oCondition.values.map(function (v) { return filters.format(oField, v); });
      if (oCondition.op === "EQ") {
        return sDescription ? sDescription + " (" + aValues[0] + ")" : aValues[0];
      }
      if (oCondition.op === "NE") {
        return "!(=" + aValues[0] + ")";
      }
      return filters.text({ op: oCondition.op, values: aValues });
    },

    /** A value as shown to the user (a date in the medium format of the locale). */
    format: function (oField, sValue) {
      if (DAYS[oField.kind] && DateFormat && /^\d{4}-\d{2}-\d{2}$/.test(sValue)) {
        var a = sValue.split("-");
        return DateFormat.getDateInstance({ style: "medium" }).format(new Date(Number(a[0]), Number(a[1]) - 1, Number(a[2])));
      }
      return sValue;
    },

    /** The value sent to the service: NUMC with its leading zeros, decimal point. */
    value: function (oField, sValue) {
      if (oField.kind === "digits" && oField.maxLength && /^\d+$/.test(sValue)) {
        return sValue.padStart(oField.maxLength, "0");
      }
      if (NUMERIC[oField.kind]) {
        return sValue.replace(",", ".").replace(/^\+/, "");
      }
      if (oField.kind === "uuid") {
        return sValue.toLowerCase();
      }
      return sValue;
    },

    /** The filter of a condition. */
    filter: function (oField, oCondition) {
      var v = oCondition.values.map(function (s) { return filters.value(oField, s); });
      var sPath = oField.property;
      var sOp = OPPOSITE[oCondition.op] || oCondition.op;
      if (sOp === "Empty" || sOp === "NotEmpty") {
        // a text is empty when initial ('') or null; another type when null
        var bNot = sOp === "NotEmpty";
        var oNull = new Filter(sPath, bNot ? FilterOperator.NE : FilterOperator.EQ, null);
        return oField.edm === "Edm.String" ? new Filter({ filters: [new Filter(sPath, bNot ? FilterOperator.NE : FilterOperator.EQ, ""), oNull], and: bNot }) : oNull;
      }
      if (oField.kind === "datetime") {
        return filters._days(sPath, sOp, v);
      }
      if (sOp === "BT" || sOp === "NB") {
        return new Filter({ path: sPath, operator: FilterOperator[sOp], value1: v[0], value2: v[1] });
      }
      if (PATTERNS[sOp]) {
        return new Filter({ path: sPath, operator: FilterOperator[sOp], value1: v[0], caseSensitive: false });
      }
      return new Filter({ path: sPath, operator: FilterOperator[sOp], value1: v[0], caseSensitive: oField.kind === "text" ? true : undefined });
    },

    /** A condition on the days of a date-time (Edm.DateTimeOffset): whole days, UTC. */
    _days: function (sPath, sOp, v) {
      var start = function (s) { return s + "T00:00:00Z"; };
      var next = function (s) {
        var oNext = new Date(s + "T00:00:00Z");
        oNext.setUTCDate(oNext.getUTCDate() + 1);
        return oNext.toISOString().slice(0, 10) + "T00:00:00Z";
      };
      var range = function (sFrom, sTo, bNot) {
        return new Filter({
          filters: [
            new Filter(sPath, bNot ? FilterOperator.LT : FilterOperator.GE, start(sFrom)),
            new Filter(sPath, bNot ? FilterOperator.GE : FilterOperator.LT, next(sTo))
          ],
          and: !bNot
        });
      };
      switch (sOp) {
        case "EQ": return range(v[0], v[0], false);
        case "NE": return range(v[0], v[0], true);
        case "BT": return range(v[0], v[1], false);
        case "NB": return range(v[0], v[1], true);
        case "LT": return new Filter(sPath, FilterOperator.LT, start(v[0]));
        case "LE": return new Filter(sPath, FilterOperator.LT, next(v[0]));
        case "GT": return new Filter(sPath, FilterOperator.GE, next(v[0]));
        default: return new Filter(sPath, FilterOperator.GE, start(v[0]));
      }
    },

    /** The filter of the conditions of one field: included values or'ed, exclusions and'ed. */
    fieldFilter: function (oField, aConditions) {
      var aInclude = [];
      var aExclude = [];
      aConditions.forEach(function (c) {
        (filters.isExclude(c.op) ? aExclude : aInclude).push(filters.filter(oField, c));
      });
      var aParts = [];
      if (aInclude.length === 1) {
        aParts.push(aInclude[0]);
      } else if (aInclude.length > 1) {
        aParts.push(new Filter({ filters: aInclude, and: false }));
      }
      aParts = aParts.concat(aExclude);
      if (aParts.length === 0) {
        return null;
      }
      return aParts.length === 1 ? aParts[0] : new Filter({ filters: aParts, and: true });
    },

    /**
     * A filter as an OData $filter expression (the chart of the Analytical List Page and the counts
     * of the worklist tabs send their own requests). mFields: property → field of the layout.
     */
    toOData: function (oFilter, mFields) {
      if (!oFilter) {
        return "";
      }
      var aInner = oFilter.aFilters || (oFilter.getFilters && oFilter.getFilters()) || (oFilter.spec && oFilter.spec.filters);
      if (aInner && aInner.length) {
        var bAnd = oFilter.bAnd !== undefined ? oFilter.bAnd : oFilter.spec ? !!oFilter.spec.and : !!(oFilter.isAnd && oFilter.isAnd());
        return "(" + aInner.map(function (f) { return filters.toOData(f, mFields); }).join(bAnd ? " and " : " or ") + ")";
      }
      var sPath = oFilter.sPath || (oFilter.spec && oFilter.spec.path);
      var sOp = oFilter.sOperator || (oFilter.spec && oFilter.spec.operator);
      var v1 = oFilter.oValue1 !== undefined ? oFilter.oValue1 : oFilter.spec && oFilter.spec.value1;
      var v2 = oFilter.oValue2 !== undefined ? oFilter.oValue2 : oFilter.spec && oFilter.spec.value2;
      var bCaseInsensitive = oFilter.bCaseSensitive === false || (oFilter.spec && oFilter.spec.caseSensitive === false);
      var oField = (mFields && mFields[sPath]) || { edm: "Edm.String" };
      var literal = function (v) {
        if (v === null || v === undefined) { return "null"; }
        if (oField.edm === "Edm.String") { return "'" + String(v).replace(/'/g, "''") + "'"; }
        return String(v);
      };
      var sLeft = bCaseInsensitive ? "tolower(" + sPath + ")" : sPath;
      var lit = function (v) { return bCaseInsensitive ? "tolower(" + literal(v) + ")" : literal(v); };
      switch (sOp) {
        case "BT": return "(" + sPath + " ge " + literal(v1) + " and " + sPath + " le " + literal(v2) + ")";
        case "NB": return "(" + sPath + " lt " + literal(v1) + " or " + sPath + " gt " + literal(v2) + ")";
        case "Contains": return "contains(" + sLeft + "," + lit(v1) + ")";
        case "StartsWith": return "startswith(" + sLeft + "," + lit(v1) + ")";
        case "EndsWith": return "endswith(" + sLeft + "," + lit(v1) + ")";
        case "NotContains": return "not contains(" + sLeft + "," + lit(v1) + ")";
        case "NotStartsWith": return "not startswith(" + sLeft + "," + lit(v1) + ")";
        case "NotEndsWith": return "not endswith(" + sLeft + "," + lit(v1) + ")";
        default: return sPath + " " + String(sOp).toLowerCase() + " " + literal(v1);
      }
    }
  };
  return filters;
});
