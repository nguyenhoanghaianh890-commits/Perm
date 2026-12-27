(function (global) {
  "use strict";
  const LS_DEV_ID = "atu_device_id_v2";
  const LS_DEV_SALT = "atu_device_salt_v2";

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function fnv1a(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(36).toUpperCase();
  }

  function getFingerprint() {
    const parts = [];
    try { parts.push(navigator.userAgent || ""); } catch (e) {}
    try { parts.push(String(screen.width) + "x" + String(screen.height)); } catch (e) {}
    try { parts.push(String(screen.colorDepth || 0)); } catch (e) {}
    try { parts.push(String(window.devicePixelRatio || 1)); } catch (e) {}
    try { parts.push(String(navigator.language || "")); } catch (e) {}
    try { parts.push(String(navigator.platform || "")); } catch (e) {}
    try { parts.push(String(navigator.hardwareConcurrency || 0)); } catch (e) {}
    try { parts.push(Intl.DateTimeFormat().resolvedOptions().timeZone || ""); } catch (e) {}
    try {
      const c = document.createElement("canvas");
      c.width = 120; c.height = 40;
      const ctx = c.getContext("2d");
      ctx.textBaseline = "top";
      ctx.font = "14px Arial";
      ctx.fillStyle = "#f60";
      ctx.fillRect(0, 0, 120, 40);
      ctx.fillStyle = "#069";
      ctx.fillText("Atutech-Device-FP", 2, 15);
      const data = c.toDataURL();
      parts.push(fnv1a(data));
    } catch (e) {}
    try { parts.push(String(Date.now() % 1000)); } catch (e) {}
    return parts.join("|");
  }

  function getId() {
    let id = lsGet(LS_DEV_ID);
    if (id) return id;
    let salt = lsGet(LS_DEV_SALT);
    if (!salt) {
      salt = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
      lsSet(LS_DEV_SALT, salt);
    }
    const fp = getFingerprint();
    const h1 = fnv1a(fp + "|" + salt);
    const h2 = fnv1a(salt + "|" + fp).slice(0, 6);
    id = "DEV-" + (h1 + h2).slice(0, 12).toUpperCase();
    lsSet(LS_DEV_ID, id);
    return id;
  }

  function reset() {
    try { localStorage.removeItem(LS_DEV_ID); localStorage.removeItem(LS_DEV_SALT); } catch (e) {}
  }

  global.AtutechDevice = { getId, getFingerprint, reset };
})(window);