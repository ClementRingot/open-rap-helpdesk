sap.ui.define(["sap/ui/core/Control"], function (Control) {
  "use strict";

  var COLORS = ["var(--sapChart_OrderedColor_1, #168eff)", "var(--sapChart_OrderedColor_2, #c87b00)", "var(--sapChart_OrderedColor_3, #75980b)", "var(--sapChart_OrderedColor_4, #df1278)", "var(--sapChart_OrderedColor_5, #8b47d7)", "var(--sapChart_OrderedColor_6, #049f9a)"];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function fmt(n) {
    var a = Math.abs(n);
    if (a >= 1e9) { return (n / 1e9).toFixed(1) + "B"; }
    if (a >= 1e6) { return (n / 1e6).toFixed(1) + "M"; }
    if (a >= 1e4) { return (n / 1e3).toFixed(1) + "K"; }
    return Math.round(n * 100) / 100 + "";
  }

  return Control.extend("rapt.app.controller.Chart", {
    metadata: {
      properties: {
        type: { type: "string", defaultValue: "column" },
        height: { type: "sap.ui.core.CSSSize", defaultValue: "16rem" },
        selected: { type: "string", defaultValue: "" },
        noDataText: { type: "string", defaultValue: "No data" }
      },
      events: { select: { parameters: { value: { type: "string" } } } }
    },

    /** aRows: [{ key, label, values: [number…] }]; aMeasures: [label…]. */
    setData: function (aRows, aMeasures) {
      this._aRows = aRows || [];
      this._aMeasures = aMeasures || [];
      this.invalidate();
      return this;
    },

    getData: function () {
      return this._aRows || [];
    },

    renderer: {
      apiVersion: 2,
      render: function (rm, oChart) {
        rm.openStart("div", oChart);
        rm.class("raptChart");
        rm.style("height", oChart.getHeight());
        rm.openEnd();
        rm.unsafeHtml(oChart._svg());
        rm.close("div");
      }
    },

    _svg: function () {
      var aRows = this._aRows || [];
      var aMeasures = this._aMeasures || [];
      var sType = this.getType();
      var sSelected = this.getSelected();
      if (aRows.length === 0) {
        return "<div class='raptChartEmpty'>" + esc(this.getNoDataText()) + "</div>";
      }
      var W = 640, H = 260, L = 56, B = 48, T = 12, R = 12;
      var aParts = ["<svg viewBox='0 0 " + W + " " + H + "' width='100%' height='100%' preserveAspectRatio='xMidYMid meet' role='img'>"];
      var legend = aMeasures.length > 1 ? aMeasures.map(function (m, i) {
        return "<rect x='" + (L + i * 140) + "' y='" + (H - 14) + "' width='10' height='10' fill='" + COLORS[i % COLORS.length] + "'/><text x='" + (L + i * 140 + 14) + "' y='" + (H - 5) + "' class='raptChartLabel'>" + esc(m) + "</text>";
      }).join("") : "";
      if (sType === "pie" || sType === "donut") {
        var total = aRows.reduce(function (t, r) { return t + Math.max(0, r.values[0] || 0); }, 0) || 1;
        var cx = 150, cy = H / 2, r = 100, a0 = -Math.PI / 2;
        aRows.forEach(function (row, i) {
          var v = Math.max(0, row.values[0] || 0);
          var a1 = a0 + (v / total) * Math.PI * 2;
          var large = a1 - a0 > Math.PI ? 1 : 0;
          var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          var path = aRows.length === 1 ? "M" + (cx - r) + "," + cy + "a" + r + "," + r + " 0 1,0 " + (2 * r) + ",0a" + r + "," + r + " 0 1,0 " + (-2 * r) + ",0" : "M" + cx + "," + cy + "L" + x0 + "," + y0 + "A" + r + "," + r + " 0 " + large + ",1 " + x1 + "," + y1 + "Z";
          aParts.push("<path d='" + path + "' fill='" + COLORS[i % COLORS.length] + "' data-value='" + esc(row.key) + "' class='raptChartItem" + (sSelected === row.key ? " raptChartSelected" : "") + "'><title>" + esc(row.label) + ": " + esc(fmt(v)) + "</title></path>");
          aParts.push("<rect x='300' y='" + (20 + i * 22) + "' width='12' height='12' fill='" + COLORS[i % COLORS.length] + "'/><text x='318' y='" + (31 + i * 22) + "' class='raptChartLabel'>" + esc(row.label) + " (" + esc(fmt(v)) + ")</text>");
          a0 = a1;
        });
        if (sType === "donut") {
          aParts.push("<circle cx='" + cx + "' cy='" + cy + "' r='55' class='raptChartHole'/>");
        }
        aParts.push("</svg>");
        return aParts.join("");
      }
      var max = 0, min = 0;
      aRows.forEach(function (row) {
        row.values.forEach(function (v) { max = Math.max(max, v || 0); min = Math.min(min, v || 0); });
      });
      if (max === min) { max = min + 1; }
      var plotW = W - L - R, plotH = H - T - B;
      var horizontal = sType === "bar";
      var scale = function (v) { return (v - min) / (max - min); };
      // axis and grid
      for (var g = 0; g <= 4; g++) {
        var gv = min + (max - min) * g / 4;
        if (horizontal) {
          var gx = L + plotW * g / 4;
          aParts.push("<line x1='" + gx + "' y1='" + T + "' x2='" + gx + "' y2='" + (T + plotH) + "' class='raptChartGrid'/><text x='" + gx + "' y='" + (T + plotH + 14) + "' text-anchor='middle' class='raptChartLabel'>" + esc(fmt(gv)) + "</text>");
        } else {
          var gy = T + plotH - plotH * g / 4;
          aParts.push("<line x1='" + L + "' y1='" + gy + "' x2='" + (L + plotW) + "' y2='" + gy + "' class='raptChartGrid'/><text x='" + (L - 6) + "' y='" + (gy + 4) + "' text-anchor='end' class='raptChartLabel'>" + esc(fmt(gv)) + "</text>");
        }
      }
      var n = aRows.length, m = Math.max(1, aMeasures.length);
      var band = (horizontal ? plotH : plotW) / n;
      if (sType === "line") {
        for (var k = 0; k < m; k++) {
          var pts = aRows.map(function (row, i) { return (L + band * (i + 0.5)) + "," + (T + plotH - plotH * scale(row.values[k] || 0)); });
          aParts.push("<polyline points='" + pts.join(" ") + "' fill='none' stroke='" + COLORS[k % COLORS.length] + "' stroke-width='2'/>");
          aRows.forEach(function (row, i) {
            aParts.push("<circle cx='" + (L + band * (i + 0.5)) + "' cy='" + (T + plotH - plotH * scale(row.values[k] || 0)) + "' r='5' fill='" + COLORS[k % COLORS.length] + "' data-value='" + esc(row.key) + "' class='raptChartItem" + (sSelected === row.key ? " raptChartSelected" : "") + "'><title>" + esc(row.label) + ": " + esc(fmt(row.values[k] || 0)) + "</title></circle>");
          });
        }
      } else {
        var bar = band * 0.7 / m;
        aRows.forEach(function (row, i) {
          for (var k = 0; k < m; k++) {
            var v = row.values[k] || 0;
            var size = (horizontal ? plotW : plotH) * Math.abs(scale(v) - scale(0));
            var start = band * i + band * 0.15 + bar * k;
            var cls = "raptChartItem" + (sSelected === row.key ? " raptChartSelected" : "");
            var tip = "<title>" + esc(row.label) + (m > 1 ? " – " + esc(aMeasures[k]) : "") + ": " + esc(fmt(v)) + "</title>";
            if (horizontal) {
              aParts.push("<rect x='" + (L + plotW * Math.min(scale(v), scale(0))) + "' y='" + (T + start) + "' width='" + size + "' height='" + bar + "' fill='" + COLORS[k % COLORS.length] + "' data-value='" + esc(row.key) + "' class='" + cls + "'>" + tip + "</rect>");
            } else {
              aParts.push("<rect x='" + (L + start) + "' y='" + (T + plotH - plotH * Math.max(scale(v), scale(0))) + "' width='" + bar + "' height='" + size + "' fill='" + COLORS[k % COLORS.length] + "' data-value='" + esc(row.key) + "' class='" + cls + "'>" + tip + "</rect>");
            }
          }
        });
      }
      // category labels
      aRows.forEach(function (row, i) {
        var label = String(row.label).length > 14 ? String(row.label).slice(0, 13) + "…" : String(row.label);
        if (horizontal) {
          aParts.push("<text x='" + (L - 6) + "' y='" + (T + band * (i + 0.5) + 4) + "' text-anchor='end' class='raptChartLabel'>" + esc(label) + "</text>");
        } else {
          aParts.push("<text x='" + (L + band * (i + 0.5)) + "' y='" + (T + plotH + 16) + "' text-anchor='middle' class='raptChartLabel'>" + esc(label) + "</text>");
        }
      });
      aParts.push(legend);
      aParts.push("</svg>");
      return aParts.join("");
    },

    onclick: function (oEvent) {
      var oTarget = oEvent.target && oEvent.target.closest ? oEvent.target.closest("[data-value]") : null;
      if (!oTarget) {
        return;
      }
      var sValue = oTarget.getAttribute("data-value");
      this.setSelected(this.getSelected() === sValue ? "" : sValue);
      this.fireSelect({ value: this.getSelected() });
    }
  });
});
