(function initStudyHelperSecret(global) {
  const PREFIX = "sqh-xor-v1:";
  const NONCE_BYTES = 12;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  function getSeedMaterial(nonce) {
    const extensionId = global.chrome?.runtime?.id || "local-dev";
    return `StudyQuestionHelper|${extensionId}|api-key-storage|${bytesToBase64(nonce)}`;
  }

  function encryptSecret(value) {
    const text = String(value || "");
    if (!text) {
      return "";
    }
    if (text.startsWith(PREFIX)) {
      return text;
    }

    const nonce = randomBytes(NONCE_BYTES);
    const cipher = xorBytes(encoder.encode(text), getSeedMaterial(nonce));
    return `${PREFIX}${bytesToBase64(nonce)}.${bytesToBase64(cipher)}`;
  }

  function decryptSecret(value) {
    const text = String(value || "");
    if (!text || !text.startsWith(PREFIX)) {
      return text;
    }

    try {
      const payload = text.slice(PREFIX.length);
      const [nonceText, cipherText] = payload.split(".");
      const nonce = base64ToBytes(nonceText);
      const cipher = base64ToBytes(cipherText);
      return decoder.decode(xorBytes(cipher, getSeedMaterial(nonce)));
    } catch {
      return "";
    }
  }

  function decryptConfig(config) {
    const next = { ...(config || {}) };
    if (next.apiKeyCipher) {
      next.apiKey = decryptSecret(next.apiKeyCipher);
    } else {
      next.apiKey = decryptSecret(next.apiKey || "");
    }
    return next;
  }

  function encryptConfig(config) {
    const next = { ...(config || {}) };
    const plainApiKey = next.apiKey != null
      ? String(next.apiKey)
      : decryptSecret(next.apiKeyCipher || "");

    delete next.apiKey;
    if (plainApiKey) {
      next.apiKeyCipher = encryptSecret(plainApiKey);
    } else {
      delete next.apiKeyCipher;
    }
    return next;
  }

  function needsSecretMigration(config) {
    if (!config || typeof config !== "object") {
      return false;
    }
    if (Object.prototype.hasOwnProperty.call(config, "apiKey")) {
      return true;
    }
    return Boolean(config.apiKeyCipher && !String(config.apiKeyCipher).startsWith(PREFIX));
  }

  function xorBytes(bytes, seedText) {
    const state = { value: fnv1a(seedText) };
    const output = new Uint8Array(bytes.length);
    for (let index = 0; index < bytes.length; index += 1) {
      output[index] = bytes[index] ^ nextByte(state);
    }
    return output;
  }

  function nextByte(state) {
    state.value = (state.value + 0x6d2b79f5) >>> 0;
    let value = state.value;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) & 0xff;
  }

  function fnv1a(text) {
    let hash = 0x811c9dc5;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 0x01000193);
    }
    return hash >>> 0;
  }

  function randomBytes(length) {
    const bytes = new Uint8Array(length);
    getCrypto().getRandomValues(bytes);
    return bytes;
  }

  function getCrypto() {
    if (global.crypto?.getRandomValues) {
      return global.crypto;
    }
    if (typeof require === "function") {
      try {
        return require("crypto").webcrypto;
      } catch {
        // Chrome extension contexts do not expose require; this is only for local tests.
      }
    }
    throw new Error("Secure random source is unavailable.");
  }

  function bytesToBase64(bytes) {
    let binary = "";
    for (const byte of bytes) {
      binary += String.fromCharCode(byte);
    }
    if (global.btoa) {
      return global.btoa(binary);
    }
    return Buffer.from(binary, "binary").toString("base64");
  }

  function base64ToBytes(value) {
    const binary = global.atob
      ? global.atob(String(value || ""))
      : Buffer.from(String(value || ""), "base64").toString("binary");
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes;
  }

  global.StudyHelperSecret = {
    decryptConfig,
    encryptConfig,
    decryptSecret,
    encryptSecret,
    needsSecretMigration
  };
})(globalThis);
