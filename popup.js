const CONFIG_KEY = "studyHelperConfig";

const I18N = {
  "zh-CN": {
    title: "题目助手",
    subtitle: "适用于 SOUL 类题目 · 其他网页不保证",
    provider: "协议",
    openaiProtocol: "OpenAI 协议",
    geminiProtocol: "Gemini 协议",
    anthropicProtocol: "Anthropic 协议",
    baseUrl: "地址",
    optionalBadge: "可选",
    endpointPath: "端点路径",
    endpointPathPlaceholder: "留空则按协议使用默认路径，例如 /chat/completions",
    endpointPathHelp: "留空则按当前协议使用默认端点路径。",
    proxyUrl: "代理转发 / SOCKS URL",
    proxyPlaceholder: "可选：转发端点，或 socks5://127.0.0.1:1080",
    proxyHelp: "没有代理时留空；支持转发地址或 socks5://127.0.0.1:1080。",
    testShort: "测试",
    testProxy: "测试代理连通性",
    testingProxy: "正在测试连通性...",
    proxyTestOk: (status) => `代理设置可用（${status}）。`,
    directTestOk: () => "未填写代理，将使用直连。",
    model: "模型",
    fetchModels: "拉取模型",
    testModel: "测试当前模型",
    testingModel: "正在测试模型...",
    modelTestOk: (model, elapsed) => `模型测试通过：${model}（${elapsed}ms）。`,
    customModel: "自定义模型",
    customModelPlaceholder: "留空则使用上方模型",
    customModelHelp: "留空则使用上方选择的模型。",
    outputMode: "默认动作",
    reviewMode: "先看答案和解释",
    fillMode: "分析后直接填入",
    autoNextMode: "分析后填入并自动下一页",
    systemPrompt: "系统提示词",
    save: "保存设置",
    openPanel: "打开面板",
    settings: "设置",
    chooseModel: "选择模型",
    showApiKey: "显示 API Key",
    hideApiKey: "隐藏 API Key",
    saved: "已保存。",
    unsavedChanges: "有修改尚未保存。",
    unsavedLeaveConfirm: "有修改尚未保存，关闭会丢失这些更改。",
    fetching: "正在拉取模型...",
    fetched: (count) => `已拉取 ${count} 个模型。`,
    noTab: "没有找到当前标签页。",
    internalPage: "Chrome 内部页面不能注入插件面板，请切到普通网页。",
    injectError: "当前页面暂时不能注入插件面板。若是本地 HTML，请在扩展详情里开启“允许访问文件网址”。"
  },
  "zh-TW": {
    title: "題目助手",
    subtitle: "適用於 SOUL 類題目・其他網頁不保證",
    provider: "協議",
    openaiProtocol: "OpenAI 協議",
    geminiProtocol: "Gemini 協議",
    anthropicProtocol: "Anthropic 協議",
    baseUrl: "地址",
    optionalBadge: "可選",
    endpointPath: "端點路徑",
    endpointPathPlaceholder: "留空則依協議使用預設路徑，例如 /chat/completions",
    endpointPathHelp: "留空則依目前協議使用預設端點路徑。",
    proxyUrl: "代理轉發 / SOCKS URL",
    proxyPlaceholder: "可選：轉發端點，或 socks5://127.0.0.1:1080",
    proxyHelp: "沒有代理時留空；支援轉發地址或 socks5://127.0.0.1:1080。",
    testShort: "測試",
    testProxy: "測試代理連通性",
    testingProxy: "正在測試連通性...",
    proxyTestOk: (status) => `代理設定可用（${status}）。`,
    directTestOk: () => "未填寫代理，將使用直連。",
    model: "模型",
    fetchModels: "拉取模型",
    testModel: "測試目前模型",
    testingModel: "正在測試模型...",
    modelTestOk: (model, elapsed) => `模型測試通過：${model}（${elapsed}ms）。`,
    customModel: "自訂模型",
    customModelPlaceholder: "留空則使用已選模型",
    customModelHelp: "留空則使用上方選取的模型。",
    outputMode: "預設動作",
    reviewMode: "先查看答案和簡短解釋",
    fillMode: "分析後填入",
    autoNextMode: "填入並自動下一頁",
    systemPrompt: "系統提示詞",
    save: "儲存設定",
    openPanel: "開啟面板",
    settings: "設定",
    chooseModel: "選擇模型",
    showApiKey: "顯示 API Key",
    hideApiKey: "隱藏 API Key",
    saved: "已儲存。",
    unsavedChanges: "有修改尚未儲存。",
    unsavedLeaveConfirm: "有修改尚未儲存，關閉會遺失這些變更。",
    fetching: "正在拉取模型...",
    fetched: (count) => `已拉取 ${count} 個模型。`,
    noTab: "找不到目前分頁。",
    internalPage: "Chrome 內部頁面不能注入。請切換到一般網頁。",
    injectError: "目前頁面不能注入面板。若是本機 HTML 檔案，請在擴充功能詳細資料中啟用檔案網址存取權。"
  },
  "en-US": {
    title: "SOUL Question Helper",
    subtitle: "For SOUL-style quizzes · other pages not guaranteed",
    provider: "Protocol",
    openaiProtocol: "OpenAI protocol",
    geminiProtocol: "Gemini protocol",
    anthropicProtocol: "Anthropic protocol",
    baseUrl: "Address",
    optionalBadge: "Optional",
    endpointPath: "Endpoint path",
    endpointPathPlaceholder: "Leave blank to use the protocol default, e.g. /chat/completions",
    endpointPathHelp: "Leave blank to use the current protocol's default endpoint path.",
    proxyUrl: "Forwarding / SOCKS URL",
    proxyPlaceholder: "Optional: forwarding endpoint or socks5://127.0.0.1:1080",
    proxyHelp: "Leave blank if no proxy is needed. Supports forwarding URLs or socks5://127.0.0.1:1080.",
    testShort: "Test",
    testProxy: "Test proxy connectivity",
    testingProxy: "Testing connectivity...",
    proxyTestOk: (status) => `Proxy setting is usable (${status}).`,
    directTestOk: () => "No proxy set. Direct connection will be used.",
    model: "Model",
    fetchModels: "Fetch models",
    testModel: "Test current model",
    testingModel: "Testing model...",
    modelTestOk: (model, elapsed) => `Model test passed: ${model} (${elapsed}ms).`,
    customModel: "Custom model",
    customModelPlaceholder: "Leave blank to use the selected model",
    customModelHelp: "Leave blank to use the model selected above.",
    outputMode: "Default action",
    reviewMode: "Review answer and explanation first",
    fillMode: "Fill after analysis",
    autoNextMode: "Fill and auto next page",
    systemPrompt: "System prompt",
    save: "Save",
    openPanel: "Open Panel",
    settings: "Settings",
    chooseModel: "Choose model",
    showApiKey: "Show API Key",
    hideApiKey: "Hide API Key",
    saved: "Saved.",
    unsavedChanges: "Unsaved changes.",
    unsavedLeaveConfirm: "You have unsaved changes. Closing will discard them.",
    fetching: "Fetching models...",
    fetched: (count) => `Fetched ${count} models.`,
    noTab: "No active tab found.",
    internalPage: "Chrome internal pages cannot be injected. Switch to a normal webpage.",
    injectError: "The panel cannot be injected into this page. For local HTML files, enable file URL access in the extension details."
  }
};

let defaults = null;
let baseUrls = null;
let endpointPaths = null;
let currentConfig = null;
let transientToastTimer = null;
let savedFormSignature = "";
let formHasUnsavedChanges = false;

const els = {
  provider: document.getElementById("provider"),
  apiKey: document.getElementById("apiKey"),
  toggleApiKey: document.getElementById("toggleApiKey"),
  baseUrl: document.getElementById("baseUrl"),
  endpointPath: document.getElementById("endpointPath"),
  proxyUrl: document.getElementById("proxyUrl"),
  testProxy: document.getElementById("testProxy"),
  model: document.getElementById("model"),
  customModel: document.getElementById("customModel"),
  outputMode: document.getElementById("outputMode"),
  systemPrompt: document.getElementById("systemPrompt"),
  fetchModels: document.getElementById("fetchModels"),
  testModel: document.getElementById("testModel"),
  save: document.getElementById("save"),
  openPanel: document.getElementById("openPanel"),
  openOptions: document.getElementById("openOptions"),
  status: document.getElementById("status")
};

init();

async function init() {
  // Keep popup defaults in sync with background normalization and options exports.
  const response = await chrome.runtime.sendMessage({ type: "GET_DEFAULTS" });
  defaults = response.defaults;
  baseUrls = response.baseUrls;
  endpointPaths = response.endpointPaths;

  const stored = await chrome.storage.local.get(CONFIG_KEY);
  const config = StudyHelperSecret.decryptConfig({ ...defaults, ...(stored[CONFIG_KEY] || {}) });
  currentConfig = config;
  fillForm(config);
  recordSavedState(config);
  applyPopupUi(config);
  bindEvents();
  window.addEventListener("beforeunload", handleBeforeUnload);
}

function bindEvents() {
  els.provider.addEventListener("change", () => {
    els.provider.value = normalizeProvider(els.provider.value);
    els.baseUrl.value = baseUrls[els.provider.value] || "";
    els.endpointPath.value = "";
    updateEndpointPathPlaceholder();
    setModels([], "");
  });

  els.fetchModels.addEventListener("click", async () => {
    await saveConfig();
    await fetchModels();
  });
  els.testProxy.addEventListener("click", testProxy);
  els.testModel.addEventListener("click", testModel);

  els.save.addEventListener("click", saveConfig);
  els.openPanel.addEventListener("click", openPanel);
  els.openOptions.addEventListener("click", openOptions);
  els.toggleApiKey.addEventListener("click", toggleApiKeyVisibility);
  bindDirtyTracking();

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local" || !changes[CONFIG_KEY]) {
      return;
    }
    currentConfig = StudyHelperSecret.decryptConfig({ ...defaults, ...(changes[CONFIG_KEY].newValue || {}) });
    applyPopupUi(currentConfig);
  });
}

function toggleApiKeyVisibility() {
  const shouldShow = els.apiKey.type === "password";
  els.apiKey.type = shouldShow ? "text" : "password";
  updateApiKeyToggleState();
  els.apiKey.focus({ preventScroll: true });
}

function updateApiKeyToggleState() {
  const isShowing = els.apiKey.type === "text";
  const label = t(isShowing ? "hideApiKey" : "showApiKey");
  els.toggleApiKey.classList.toggle("is-visible", isShowing);
  els.toggleApiKey.setAttribute("aria-pressed", String(isShowing));
  els.toggleApiKey.setAttribute("aria-label", label);
  els.toggleApiKey.title = label;
}

function fillForm(config) {
  const provider = normalizeProvider(config.provider || defaults.provider);
  els.provider.value = provider;
  els.apiKey.value = config.apiKey || "";
  els.baseUrl.value = config.baseUrl || baseUrls[provider] || "";
  els.endpointPath.value = getVisibleEndpointPath(provider, config.endpointPath);
  els.proxyUrl.value = config.proxyUrl || "";
  els.customModel.value = config.customModel || "";
  els.outputMode.value = normalizeOutputMode(config.outputMode);
  els.systemPrompt.value = config.systemPrompt || defaults.systemPrompt;
  setModels(config.models || [], config.model || "");
  updateEndpointPathPlaceholder();
}

function readForm() {
  return {
    provider: els.provider.value,
    apiKey: els.apiKey.value.trim(),
    baseUrl: els.baseUrl.value.trim(),
    endpointPath: els.endpointPath.value.trim(),
    proxyUrl: els.proxyUrl.value.trim(),
    model: els.model.value,
    customModel: els.customModel.value.trim(),
    outputMode: normalizeOutputMode(els.outputMode.value),
    systemPrompt: els.systemPrompt.value.trim() || defaults.systemPrompt,
    models: [...els.model.options].map((option) => option.value).filter(Boolean)
  };
}

function bindDirtyTracking() {
  const trackedFields = [
    els.provider,
    els.apiKey,
    els.baseUrl,
    els.endpointPath,
    els.proxyUrl,
    els.model,
    els.customModel,
    els.outputMode,
    els.systemPrompt
  ];

  for (const field of trackedFields) {
    field.addEventListener("input", () => updateDirtyState({ announce: true }));
    field.addEventListener("change", () => updateDirtyState({ announce: true }));
  }
}

function normalizeProvider(value) {
  return ["openai", "gemini", "anthropic"].includes(value) ? value : "openai";
}

function getVisibleEndpointPath(provider, value) {
  const path = String(value || "").trim();
  if (!path || path === endpointPaths?.[provider]) {
    return "";
  }
  return path;
}

function updateEndpointPathPlaceholder() {
  const provider = normalizeProvider(els.provider.value);
  const defaultPath = endpointPaths?.[provider] || "";
  els.endpointPath.placeholder = `${t("endpointPathPlaceholder")} (${defaultPath})`;
}

function normalizeOutputMode(value) {
  if (value === "fillCueNext") {
    return "fill";
  }
  return ["review", "fill", "autoNext"].includes(value) ? value : "review";
}

async function saveConfig() {
  const stored = await chrome.storage.local.get(CONFIG_KEY);
  // Merge with existing config so popup does not erase options-only preferences.
  const config = {
    ...defaults,
    ...StudyHelperSecret.decryptConfig(stored[CONFIG_KEY] || {}),
    ...readForm()
  };
  currentConfig = config;
  await chrome.storage.local.set({ [CONFIG_KEY]: StudyHelperSecret.encryptConfig(config) });
  recordSavedState(config);
  applyPopupUi(config);
  setStatus(t("saved"));
  return config;
}

async function openOptions() {
  await saveConfig();
  chrome.runtime.openOptionsPage();
}

async function fetchModels() {
  setBusy(true);
  setStatus(t("fetching"));
  try {
    const config = readForm();
    const response = await chrome.runtime.sendMessage({ type: "LIST_MODELS", config });
    if (!response.ok) {
      throw new Error(response.error || "拉取失败。");
    }
    setModels(response.models, config.model);
    await saveConfig();
    setStatus(t("fetched")(response.models.length));
  } catch (error) {
    setStatus(error.message || String(error), "error");
  } finally {
    setBusy(false);
  }
}

async function testProxy() {
  setBusy(true);
  setStatus(t("testingProxy"));
  try {
    const response = await chrome.runtime.sendMessage({ type: "TEST_PROXY", config: readForm() });
    if (!response.ok) {
      throw new Error(response.error || "测试失败。");
    }
    const status = formatHttpStatus(response.result?.status);
    const message = response.result?.mode === "direct"
      ? t("directTestOk")(status)
      : t("proxyTestOk")(status);
    setStatus(message);
  } catch (error) {
    setStatus(error.message || String(error), "error");
  } finally {
    setBusy(false);
  }
}

async function testModel() {
  setBusy(true);
  setStatus(t("testingModel"));
  try {
    const config = readForm();
    const response = await chrome.runtime.sendMessage({ type: "TEST_MODEL", config });
    if (!response.ok) {
      throw new Error(response.error || "测试失败。");
    }
    setStatus(t("modelTestOk")(response.result?.model || config.customModel || config.model, response.result?.elapsedMs || 0));
  } catch (error) {
    setStatus(error.message || String(error), "error");
  } finally {
    setBusy(false);
  }
}

async function openPanel() {
  await saveConfig();
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) {
    setStatus(t("noTab"), "error");
    return;
  }

  if (/^(chrome|edge|about|devtools):/i.test(tab.url || "")) {
    setStatus(t("internalPage"), "error");
    return;
  }

  try {
    await chrome.tabs.sendMessage(tab.id, { type: "OPEN_STUDY_PANEL" });
    window.close();
  } catch (error) {
    // The page may not have the content script yet; inject it and retry once.
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["config-crypto.js", "content.js"]
      });
      await chrome.tabs.sendMessage(tab.id, { type: "OPEN_STUDY_PANEL" });
      window.close();
    } catch (injectError) {
      setStatus(t("injectError"), "error");
    }
  }
}

function setModels(models, selected) {
  els.model.innerHTML = "";
  const empty = document.createElement("option");
  empty.value = "";
  empty.textContent = t("chooseModel");
  els.model.append(empty);

  for (const model of models || []) {
    const option = document.createElement("option");
    option.value = model;
    option.textContent = model;
    els.model.append(option);
  }

  if (selected && ![...els.model.options].some((option) => option.value === selected)) {
    const option = document.createElement("option");
    option.value = selected;
    option.textContent = selected;
    els.model.append(option);
  }

  els.model.value = selected || "";
}

function setBusy(isBusy) {
  els.fetchModels.disabled = isBusy;
  els.testProxy.disabled = isBusy;
  els.testModel.disabled = isBusy;
  els.save.disabled = isBusy;
  els.openOptions.disabled = isBusy;
}

function getFormSignature(config = readForm()) {
  return JSON.stringify({
    provider: normalizeProvider(config.provider),
    apiKey: String(config.apiKey || "").trim(),
    baseUrl: String(config.baseUrl || "").trim(),
    endpointPath: String(config.endpointPath || "").trim(),
    proxyUrl: String(config.proxyUrl || "").trim(),
    model: String(config.model || "").trim(),
    customModel: String(config.customModel || "").trim(),
    outputMode: normalizeOutputMode(config.outputMode),
    systemPrompt: String(config.systemPrompt || defaults.systemPrompt || "").trim(),
    models: Array.isArray(config.models) ? config.models.map((model) => String(model || "").trim()).filter(Boolean) : []
  });
}

function recordSavedState(config = readForm()) {
  savedFormSignature = getFormSignature(config);
  formHasUnsavedChanges = false;
  updateDirtyUi();
}

function updateDirtyState(options = {}) {
  const wasDirty = formHasUnsavedChanges;
  formHasUnsavedChanges = getFormSignature() !== savedFormSignature;
  updateDirtyUi();
  if (formHasUnsavedChanges && options.announce && !wasDirty) {
    setStatus(t("unsavedChanges"), "warning");
  }
}

function updateDirtyUi() {
  document.body.classList.toggle("has-unsaved-config", formHasUnsavedChanges);
  els.save.classList.toggle("has-unsaved", formHasUnsavedChanges);
  if (formHasUnsavedChanges) {
    els.status.textContent = t("unsavedChanges");
    return;
  }
  hideWarningToast();
  if (els.status.textContent === t("unsavedChanges")) {
    els.status.textContent = "";
  }
}

function handleBeforeUnload(event) {
  updateDirtyState({ announce: false });
  if (!formHasUnsavedChanges) {
    return;
  }
  event.preventDefault();
  event.returnValue = t("unsavedLeaveConfirm");
}

function setStatus(text, type = "info") {
  els.status.textContent = text;
  showStatusToast(text, type);
}

function showStatusToast(text, type = "info") {
  const isWarning = type === "warning";
  const stack = getToastStack();
  let toast = document.querySelector(isWarning ? ".app-toast.is-warning" : ".app-toast.is-transient");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = isWarning ? "app-toast is-warning" : "app-toast is-transient";
    toast.setAttribute("role", "status");
  }
  if (isWarning) {
    stack.prepend(toast);
  } else {
    stack.append(toast);
  }

  toast.textContent = text;
  toast.classList.toggle("is-error", type === "error");
  window.requestAnimationFrame(() => toast.classList.add("is-visible"));
  if (isWarning) {
    return;
  }

  window.clearTimeout(transientToastTimer);
  transientToastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, type === "error" ? 5200 : 2600);
}

function hideWarningToast() {
  const toast = document.querySelector(".app-toast.is-warning");
  if (!toast) {
    return;
  }
  toast.classList.remove("is-visible");
}

function getToastStack() {
  let stack = document.querySelector(".app-toast-stack");
  if (!stack) {
    stack = document.createElement("div");
    stack.className = "app-toast-stack";
    document.body.append(stack);
  }
  return stack;
}

function formatHttpStatus(status) {
  const number = Number(status);
  return Number.isFinite(number) && number > 0 ? `HTTP ${number}` : "OK";
}

function applyPopupUi(config) {
  const language = I18N[config?.uiLanguage] ? config.uiLanguage : "zh-CN";
  const theme = config?.theme === "dark" ? "dark" : "light";
  const textScale = Math.min(Math.max(Number(config?.textScale) || 100, 85), 130);
  document.documentElement.lang = language;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.setProperty("--ui-font-scale", String(textScale / 100));

  for (const node of document.querySelectorAll("[data-i18n]")) {
    const value = t(node.dataset.i18n);
    if (typeof value === "string") {
      node.textContent = value;
    }
  }
  for (const node of document.querySelectorAll("[data-i18n-placeholder]")) {
    const value = t(node.dataset.i18nPlaceholder);
    if (typeof value === "string") {
      node.placeholder = value;
    }
  }
  for (const node of document.querySelectorAll("[data-i18n-title]")) {
    const value = t(node.dataset.i18nTitle);
    if (typeof value === "string") {
      node.title = value;
    }
  }

  const selected = els.model.value;
  const models = [...els.model.options].map((option) => option.value).filter(Boolean);
  setModels(models, selected);
  updateApiKeyToggleState();
  updateEndpointPathPlaceholder();
}

function t(key) {
  const language = I18N[currentConfig?.uiLanguage] ? currentConfig.uiLanguage : "zh-CN";
  return I18N[language]?.[key] ?? I18N["zh-CN"][key] ?? key;
}
