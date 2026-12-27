(function (global) {
  "use strict";
  const SECRET = "ATUTECH_2025_SECRET_9x7f2";
  const MASTER_KEY = "atutech1-haiianhh";

  function fnv1a(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(36).toUpperCase();
  }
  function randomStr(n) {
    const cs = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let s = "";
    for (let i = 0; i < n; i++) s += cs[Math.floor(Math.random() * cs.length)];
    return s;
  }
  function generateKey(durationHours) {
    const hours = Number(durationHours) || 0;
    const expireTs = hours > 0 ? Date.now() + hours * 3600000 : 0;
    const expB36 = expireTs.toString(36).toUpperCase();
    const rand4 = randomStr(4);
    const payload = expB36 + rand4;
    const check = fnv1a("ATU-" + payload + SECRET).slice(-4);
    return "ATU-" + payload + "-" + check;
  }
  function verifyKey(raw) {
    if (!raw) return { valid: false, reason: "Key trống" };
    let s = String(raw).trim().toUpperCase();
    const m = s.match(/[?&]K=([^&]+)/);
    if (m) s = decodeURIComponent(m[1]).toUpperCase();
    const parts = s.split("-");
    if (parts.length !== 3) return { valid: false, reason: "Sai định dạng" };
    if (parts[0] !== "ATU") return { valid: false, reason: "Sai prefix" };
    const payload = parts[1], check = parts[2];
    if (payload.length < 5) return { valid: false, reason: "Payload ngắn" };
    if (check.length !== 4) return { valid: false, reason: "Checksum sai" };
    const expected = fnv1a("ATU-" + payload + SECRET).slice(-4);
    if (expected !== check) return { valid: false, reason: "Key không hợp lệ" };
    const expB36 = payload.slice(0, -4);
    const expire = parseInt(expB36, 36);
    if (isNaN(expire)) return { valid: false, reason: "Lỗi thời hạn" };
    if (expire > 0 && Date.now() > expire) return { valid: false, reason: "Key hết hạn" };
    return { valid: true, expire, key: s };
  }
  function isMasterKey(raw) {
    return String(raw || "").trim().toLowerCase() === MASTER_KEY.toLowerCase();
  }

  // ===== DEVICE TOKEN (duyệt ID offline) =====
  // Format: ADV-<hashID>-<check>
  function generateDeviceToken(deviceId) {
    const id = String(deviceId || "").trim().toUpperCase();
    if (!id) return "";
    const h = fnv1a("DEV-" + id + SECRET).slice(0, 8);
    const check = fnv1a("ADV-" + h + SECRET).slice(-4);
    return "ADV-" + h + "-" + check;
  }
  function verifyDeviceToken(raw, deviceId) {
    if (!raw || !deviceId) return { valid: false, reason: "Thiếu token hoặc ID" };
    const s = String(raw).trim().toUpperCase();
    const parts = s.split("-");
    if (parts.length !== 3 || parts[0] !== "ADV") return { valid: false, reason: "Sai định dạng" };
    const h = parts[1], check = parts[2];
    const expectedH = fnv1a("DEV-" + String(deviceId).trim().toUpperCase() + SECRET).slice(0, 8);
    if (h !== expectedH) return { valid: false, reason: "Token không khớp thiết bị này" };
    const expectedCheck = fnv1a("ADV-" + h + SECRET).slice(-4);
    if (check !== expectedCheck) return { valid: false, reason: "Checksum sai" };
    return { valid: true, token: s };
  }

  global.AtutechKey = {
    generateKey, verifyKey, isMasterKey,
    generateDeviceToken, verifyDeviceToken,
    SECRET, MASTER_KEY
  };
})(window);