sap.ui.define([], function () {
  "use strict";

  function local(sKey) {
    return {
      load: function () {
        try {
          return Promise.resolve(JSON.parse(window.localStorage.getItem(sKey) || "null") || { items: [] });
        } catch (e) {
          return Promise.resolve({ items: [] });
        }
      },
      save: function (oData) {
        try {
          window.localStorage.setItem(sKey, JSON.stringify(oData));
        } catch (e) {
          return Promise.reject(e);
        }
        return Promise.resolve();
      }
    };
  }

  return {
    store: function (oComponent, sPage) {
      var sService = oComponent.getManifestEntry("/sap.app/dataSources/mainService/uri");
      var sUrl = sService + "$variants?page=" + encodeURIComponent(sPage);
      var oLocal = local("rapt.variants." + sService + sPage);
      var bServer = true;
      return {
        load: function () {
          return fetch(sUrl, { credentials: "same-origin", headers: { accept: "application/json" } }).then(function (oResponse) {
            if (!oResponse.ok) {
              throw new Error(String(oResponse.status));
            }
            return oResponse.json();
          }).then(function (oData) {
            return { items: oData.items || [], defaultKey: oData.defaultKey };
          }).catch(function () {
            bServer = false;
            return oLocal.load();
          });
        },
        save: function (oData) {
          if (!bServer) {
            return oLocal.save(oData);
          }
          return fetch(sService, { method: "HEAD", credentials: "same-origin", headers: { "X-CSRF-Token": "Fetch" } }).then(function (oHead) {
            return fetch(sUrl, {
              method: "PUT",
              credentials: "same-origin",
              headers: { "content-type": "application/json", "X-CSRF-Token": oHead.headers.get("X-CSRF-Token") || "" },
              body: JSON.stringify(oData)
            });
          }).then(function (oResponse) {
            if (!oResponse.ok) {
              throw new Error(String(oResponse.status));
            }
          });
        }
      };
    }
  };
});
