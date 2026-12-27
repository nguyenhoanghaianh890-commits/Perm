// atutech-state.js
(function (global) {
  "use strict";

  const KEYS = [
    "atu_admin_keys_v1",
    "atu_admin_devs_v1",
    "atu_chat_v1",
    "atu_note_v1",
    "atu_lic_v1",
    "atu_admin_sess_v1",
    "atu_device_id_v2",
    "atu_device_salt_v2",
    "atu_last_touch"
  ];

  function get(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function set(k, v) {
    try { localStorage.setItem(k, String(v)); } catch (e) {}
  }
  function del(k) {
    try { localStorage.removeItem(k); } catch (e) {}
  }

  function exportAll() {
    const out = { _meta: { version: 1, exportedAt: Date.now() } };
    for (let i = 0; i < KEYS.length; i++) {
      const k = KEYS[i];
      const v = get(k);
      if (v !== null) out[k] = v;
    }
    return out;
  }

  function importAll(obj) {
    if (!obj || typeof obj !== "object") return false;
    for (let i = 0; i < KEYS.length; i++) {
      const k = KEYS[i];
      if (Object.prototype.hasOwnProperty.call(obj, k)) {
        set(k, obj[k]);
      }
    }
    return true;
  }

  function downloadJSON(filename) {
    const data = exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename || ("atutech-state-" + Date.now() + ".json");
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      try { URL.revokeObjectURL(a.href); } catch (e) {}
      try { document.body.removeChild(a); } catch (e) {}
    }, 1500);
  }

  function pickFile(cb) {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = ".json,application/json";
    inp.style.position = "fixed";
    inp.style.opacity = "0";
    inp.onchange = function () {
      const f = inp.files && inp.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = function () {
        let parsed = null;
        try { parsed = JSON.parse(String(r.result)); } catch (e) { parsed = null; }
        cb(parsed);
      };
      r.readAsText(f);
    };
    document.body.appendChild(inp);
    inp.click();
    setTimeout(() => { try { document.body.removeChild(inp); } catch (e) {} }, 1000);
  }

  function migrateAdminSession() {
    try {
      const s = sessionStorage.getItem("atu_admin_sess");
      if (s) {
        localStorage.setItem("atu_admin_sess_v1", s);
        sessionStorage.removeItem("atu_admin_sess");
      }
    } catch (e) {}
  }

  function touch() {
    set("atu_last_touch", Date.now());
  }

  function clearAll() {
    for (let i = 0; i < KEYS.length; i++) del(KEYS[i]);
  }

  function autoTouchOnChange() {
    try {
      window.addEventListener("storage", function (e) {
        if (e && e.key && KEYS.indexOf(e.key) !== -1) touch();
      });
    } catch (e) {}
  }

  // Chạy nền: migrate + touch
  try { migrateAdminSession(); } catch (e) {}
  try { touch(); } catch (e) {}
  autoTouchOnChange();

  global.AtutechState = {
    exportAll: exportAll,
    importAll: importAll,
    downloadJSON: downloadJSON,
    pickFile: pickFile,
    migrateAdminSession: migrateAdminSession,
    touch: touch,
    clearAll: clearAll,
    KEYS: KEYS
  };
})(window);
```epileptichurts
```js
// atutech-state.js
(function (global) {
  "use strict";

  const KEYS = [
    "atu_admin_keys_v1",
    "atu_admin_devs_v1",
    "atu_chat_v1",
    "atu_note_v1",
    "atu_lic_v1",
    "atu_admin_sess_v1",
    "atu_device_id_v2",
    "atu_device_salt_v2",
    "atu_last_touch"
  ];

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function del(k) { try { localStorage.removeItem(k); } catch (e) {} }

  function exportAll() {
    const out = { _meta: { version: 1, exportedAt: Date.now() } };
    for (let i = 0; i < KEYS.length; i++) {
      const k = KEYS[i];
      const v = get(k);
      if (v !== null) out[k] = v;
    }
    return out;
  }

  function importAll(obj) {
    if (!obj || typeof obj !== "object") return false;
    for (let i = 0; i < KEYS.length; i++) {
      const k = KEYS[i];
      if (Object.prototype.hasOwnProperty.call(obj, k)) set(k, obj[k]);
    }
    return true;
  }

  function downloadJSON(filename) {
    const data = exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename || ("atutech-state-" + Date.now() + ".json");
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { URL.revokeObjectURL(a.href); } catch (e) {}
      try { document.body.removeChild(a); } catch (e) {}
    }, 1500);
  }

  function pickFile(cb) {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = ".json,application/json";
    inp.style.position = "fixed";
    inp.style.opacity = "0";
    inp.onchange = function () {
      const f = inp.files && inp.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = function () {
        let parsed = null;
        try { parsed = JSON.parse(String(r.result)); } catch (e) { parsed = null; }
        cb(parsed);
      };
      r.readAsText(f);
    };
    document.body.appendChild(inp);
    inp.click();
    setTimeout(function () { try { document.body.removeChild(inp); } catch (e) {} }, 1000);
  }

  function migrateAdminSession() {
    try {
      const s = sessionStorage.getItem("atu_admin_sess");
      if (s) {
        localStorage.setItem("atu_admin_sess_v1", s);
        sessionStorage.removeItem("atu_admin_sess");
      }
    } catch (e) {}
  }

  function touch() { set("atu_last_touch", Date.now()); }

  function clearAll() {
    for (let i = 0; i < KEYS.length; i++) del(KEYS[i]);
  }

  function autoTouchOnChange() {
    try {
      window.addEventListener("storage", function (e) {
        if (e && e.key && KEYS.indexOf(e.key) !== -1) touch();
      });
    } catch (e) {}
  }

  try { migrateAdminSession(); } catch (e) {}
  try { touch(); } catch (e) {}
  autoTouchOnChange();

  global.AtutechState = {
    exportAll: exportAll,
    importAll: importAll,
    downloadJSON: downloadJSON,
    pickFile: pickFile,
    migrateAdminSession: migrateAdminSession,
    touch: touch,
    clearAll: clearAll,
    KEYS: KEYS
  };
})(window);
