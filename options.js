const CONFIG_KEY = "studyHelperConfig";

const I18N = {
  "zh-CN": {
    eyebrow: "SOUL Question Helper",
    title: "设置",
    subtitle: "配置模型、外观和本地偏好。主要适用于 SOUL 这类标准题目页面，其他网页不保证。",
    providerTitle: "模型与端点",
    providerDesc: "选择协议，填写模型服务地址；端点路径可留空使用协议默认值。",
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
    fetchModels: "拉取模型",
    testProxy: "测试代理连通性",
    testingProxy: "正在测试连通性...",
    proxyTestOk: (status) => `代理设置可用（${status}）。`,
    directTestOk: () => "未填写代理，将使用直连。",
    model: "模型",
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
    appearanceTitle: "外观",
    appearanceDesc: "控制面板语言、主题和文字大小。",
    language: "语言",
    theme: "主题",
    lightTheme: "白天",
    darkTheme: "黑夜",
    textSize: "文字大小",
    floatingLauncher: "显示浮动按钮",
    analyzeShortcut: "分析页面快捷键",
    stopShortcut: "终止动作快捷键",
    shortcutPlaceholder: "点击后按组合键",
    shortcutHelp: "在网页中按此快捷键会打开面板并分析当前页面；不会改变默认动作。",
    stopShortcutHelp: "在网页中按此快捷键会停止当前分析、翻译、聊天回复和自动下一页。",
    shortcutRecording: "请按组合键...",
    clearShortcut: "清除",
    promptTitle: "提示词",
    promptDesc: "控制模型回答风格，建议保留学习辅助边界。",
    systemPrompt: "系统提示词",
    configTitle: "配置文件",
    configDesc: "导出当前配置，或恢复默认设置。",
    includeApiKey: "导出时包含 API Key",
    exportConfig: "导出配置文件",
    importConfig: "导入配置文件",
    resetDefaults: "恢复默认设置",
    save: "保存设置",
    openPanel: "打开当前页助手",
    chooseModel: "选择模型",
    showApiKey: "显示 API Key",
    hideApiKey: "隐藏 API Key",
    saved: "已保存。",
    unsavedChanges: "有修改尚未保存。",
    unsavedLeaveConfirm: "有修改尚未保存，离开会丢失这些更改。",
    fetching: "正在拉取模型...",
    fetched: (count) => `已拉取 ${count} 个模型。`,
    exported: "配置文件已导出。",
    imported: "配置文件已导入。",
    importFailed: "配置文件导入失败，请确认 JSON 格式正确。",
    resetConfirm: "确定恢复默认设置吗？API Key 和自定义配置也会清空。",
    resetDone: "已恢复默认设置。",
    noTab: "没有找到当前标签页。",
    internalPage: "Chrome 内部页面不能注入插件面板，请切到普通网页。",
    injectError: "当前页面暂时不能注入插件面板。若是本地 HTML，请在扩展详情里开启“允许访问文件网址”。"
  },
  "zh-TW": {
    eyebrow: "SOUL Question Helper",
    title: "設定",
    subtitle: "設定模型、外觀和本機偏好。主要適用於 SOUL 這類標準題目頁面，其他網頁不保證。",
    providerTitle: "模型與端點",
    providerDesc: "選擇協議，填寫模型服務地址；端點路徑可留空使用協議預設值。",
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
    fetchModels: "拉取模型",
    testProxy: "測試代理連通性",
    testingProxy: "正在測試連通性...",
    proxyTestOk: (status) => `代理設定可用（${status}）。`,
    directTestOk: () => "未填寫代理，將使用直連。",
    model: "模型",
    testModel: "測試目前模型",
    testingModel: "正在測試模型...",
    modelTestOk: (model, elapsed) => `模型測試通過：${model}（${elapsed}ms）。`,
    customModel: "自訂模型",
    customModelPlaceholder: "留空則使用上方模型",
    customModelHelp: "留空則使用上方選取的模型。",
    outputMode: "預設動作",
    reviewMode: "先看答案和解釋",
    fillMode: "分析後直接填入",
    autoNextMode: "分析後填入並自動下一頁",
    appearanceTitle: "外觀",
    appearanceDesc: "控制面板語言、主題和文字大小。",
    language: "語言",
    theme: "主題",
    lightTheme: "白天",
    darkTheme: "黑夜",
    textSize: "文字大小",
    floatingLauncher: "顯示浮動按鈕",
    analyzeShortcut: "分析頁面快捷鍵",
    stopShortcut: "終止動作快捷鍵",
    shortcutPlaceholder: "點擊後按組合鍵",
    shortcutHelp: "在網頁中按此快捷鍵會開啟面板並分析目前頁面；不會改變預設動作。",
    stopShortcutHelp: "在網頁中按此快捷鍵會停止目前分析、翻譯、聊天回覆和自動下一頁。",
    shortcutRecording: "請按組合鍵...",
    clearShortcut: "清除",
    promptTitle: "提示詞",
    promptDesc: "控制模型回答風格，建議保留學習輔助邊界。",
    systemPrompt: "系統提示詞",
    configTitle: "設定檔",
    configDesc: "匯出目前設定，或恢復預設設定。",
    includeApiKey: "匯出時包含 API Key",
    exportConfig: "匯出設定檔",
    importConfig: "匯入設定檔",
    resetDefaults: "恢復預設設定",
    save: "儲存設定",
    openPanel: "開啟目前頁面助手",
    chooseModel: "選擇模型",
    showApiKey: "顯示 API Key",
    hideApiKey: "隱藏 API Key",
    saved: "已儲存。",
    unsavedChanges: "有修改尚未儲存。",
    unsavedLeaveConfirm: "有修改尚未儲存，離開會遺失這些變更。",
    fetching: "正在拉取模型...",
    fetched: (count) => `已拉取 ${count} 個模型。`,
    exported: "設定檔已匯出。",
    imported: "設定檔已匯入。",
    importFailed: "設定檔匯入失敗，請確認 JSON 格式正確。",
    resetConfirm: "確定恢復預設設定嗎？API Key 和自訂設定也會清空。",
    resetDone: "已恢復預設設定。",
    noTab: "找不到目前分頁。",
    internalPage: "Chrome 內部頁面不能注入插件面板，請切到一般網頁。",
    injectError: "目前頁面暫時不能注入插件面板。若是本機 HTML，請在擴充功能詳情裡開啟「允許存取檔案網址」。"
  },
  "en-US": {
    eyebrow: "SOUL Question Helper",
    title: "Settings",
    subtitle: "Configure models, appearance, and local preferences. Built for SOUL-style quiz pages; other webpages are not guaranteed.",
    providerTitle: "Models And Endpoints",
    providerDesc: "Choose a protocol and enter the model service address. Endpoint path can stay blank to use the protocol default.",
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
    fetchModels: "Fetch models",
    testProxy: "Test proxy connectivity",
    testingProxy: "Testing connectivity...",
    proxyTestOk: (status) => `Proxy setting is usable (${status}).`,
    directTestOk: () => "No proxy set. Direct connection will be used.",
    model: "Model",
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
    appearanceTitle: "Appearance",
    appearanceDesc: "Control panel language, theme, and text size.",
    language: "Language",
    theme: "Theme",
    lightTheme: "Light",
    darkTheme: "Dark",
    textSize: "Text size",
    floatingLauncher: "Show floating button",
    analyzeShortcut: "Analyze page shortcut",
    stopShortcut: "Stop action shortcut",
    shortcutPlaceholder: "Click, then press a shortcut",
    shortcutHelp: "On a webpage, this shortcut opens the panel and analyzes the current page. It does not change the default action.",
    stopShortcutHelp: "On a webpage, this shortcut stops current analysis, translation, chat reply, and auto-next.",
    shortcutRecording: "Press a shortcut...",
    clearShortcut: "Clear",
    promptTitle: "Prompt",
    promptDesc: "Control model response style. Keeping the study-assistant boundary is recommended.",
    systemPrompt: "System prompt",
    configTitle: "Config File",
    configDesc: "Export the current configuration, or restore defaults.",
    includeApiKey: "Include API Key in export",
    exportConfig: "Export config file",
    importConfig: "Import config file",
    resetDefaults: "Restore defaults",
    save: "Save settings",
    openPanel: "Open helper on current page",
    chooseModel: "Choose model",
    showApiKey: "Show API Key",
    hideApiKey: "Hide API Key",
    saved: "Saved.",
    unsavedChanges: "Unsaved changes.",
    unsavedLeaveConfirm: "You have unsaved changes. Leaving will discard them.",
    fetching: "Fetching models...",
    fetched: (count) => `Fetched ${count} models.`,
    exported: "Config file exported.",
    imported: "Config file imported.",
    importFailed: "Config import failed. Check that the JSON file is valid.",
    resetConfirm: "Restore default settings? API Key and custom settings will be cleared.",
    resetDone: "Defaults restored.",
    noTab: "No active tab found.",
    internalPage: "Chrome internal pages cannot be injected. Switch to a normal webpage.",
    injectError: "The panel cannot be injected into this page. For local HTML files, enable file URL access in the extension details."
  }
};

let defaults = null;
let baseUrls = null;
let endpointPaths = null;
let silentSaveTimer = null;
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
  uiLanguage: document.getElementById("uiLanguage"),
  theme: document.getElementById("theme"),
  textScale: document.getElementById("textScale"),
  textScaleValue: document.getElementById("textScaleValue"),
  floatingLauncher: document.getElementById("floatingLauncher"),
  analyzeShortcut: document.getElementById("analyzeShortcut"),
  clearAnalyzeShortcut: document.getElementById("clearAnalyzeShortcut"),
  stopShortcut: document.getElementById("stopShortcut"),
  clearStopShortcut: document.getElementById("clearStopShortcut"),
  systemPrompt: document.getElementById("systemPrompt"),
  includeApiKey: document.getElementById("includeApiKey"),
  fetchModels: document.getElementById("fetchModels"),
  testModel: document.getElementById("testModel"),
  exportConfig: document.getElementById("exportConfig"),
  importConfig: document.getElementById("importConfig"),
  importConfigFile: document.getElementById("importConfigFile"),
  resetDefaults: document.getElementById("resetDefaults"),
  save: document.getElementById("save"),
  openPanel: document.getElementById("openPanel"),
  status: document.getElementById("status")
};

init();

async function init() {
  // Defaults live in the background worker so popup/options normalize against one source.
  const response = await chrome.runtime.sendMessage({ type: "GET_DEFAULTS" });
  defaults = response.defaults;
  baseUrls = response.baseUrls;
  endpointPaths = response.endpointPaths;

  const config = await getConfig();
  fillForm(config);
  recordSavedState(readForm());
  bindEvents();
  applyLanguage(config.uiLanguage);
  applyTheme(config.theme);
  applyLiveAppearance(config);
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

  els.uiLanguage.addEventListener("change", () => {
    applyLanguage(els.uiLanguage.value);
    scheduleSilentSave();
  });
  els.theme.addEventListener("change", () => {
    applyTheme(els.theme.value);
    scheduleSilentSave();
  });
  els.textScale.addEventListener("input", () => {
    updateRangeLabels();
    applyLiveAppearance(readForm());
    scheduleSilentSave();
  });
  els.floatingLauncher.addEventListener("change", () => {
    scheduleSilentSave();
  });
  els.analyzeShortcut.addEventListener("focus", () => {
    els.analyzeShortcut.classList.add("is-recording");
    els.analyzeShortcut.placeholder = t("shortcutRecording");
  });
  els.analyzeShortcut.addEventListener("blur", () => {
    els.analyzeShortcut.classList.remove("is-recording");
    els.analyzeShortcut.placeholder = t("shortcutPlaceholder");
  });
  els.analyzeShortcut.addEventListener("keydown", captureAnalyzeShortcut);
  els.clearAnalyzeShortcut.addEventListener("click", () => {
    els.analyzeShortcut.value = "";
    scheduleSilentSave();
  });
  els.stopShortcut.addEventListener("focus", () => {
    els.stopShortcut.classList.add("is-recording");
    els.stopShortcut.placeholder = t("shortcutRecording");
  });
  els.stopShortcut.addEventListener("blur", () => {
    els.stopShortcut.classList.remove("is-recording");
    els.stopShortcut.placeholder = t("shortcutPlaceholder");
  });
  els.stopShortcut.addEventListener("keydown", captureStopShortcut);
  els.clearStopShortcut.addEventListener("click", () => {
    els.stopShortcut.value = "";
    scheduleSilentSave();
  });

  els.fetchModels.addEventListener("click", async () => {
    await saveConfig({ silent: true });
    await fetchModels();
  });
  els.testProxy.addEventListener("click", testProxy);
  els.testModel.addEventListener("click", testModel);

  els.exportConfig.addEventListener("click", exportConfig);
  els.importConfig.addEventListener("click", () => els.importConfigFile.click());
  els.importConfigFile.addEventListener("change", importConfig);
  els.resetDefaults.addEventListener("click", resetDefaults);
  els.save.addEventListener("click", () => saveConfig());
  els.openPanel.addEventListener("click", openPanel);
  els.toggleApiKey.addEventListener("click", toggleApiKeyVisibility);
  bindDirtyTracking();
}

async function getConfig() {
  const stored = await chrome.storage.local.get(CONFIG_KEY);
  const config = StudyHelperSecret.decryptConfig({ ...defaults, ...(stored[CONFIG_KEY] || {}) });
  // iconSize was removed from the UI but may exist in older exported configs.
  delete config.iconSize;
  return config;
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
  els.uiLanguage.value = config.uiLanguage || defaults.uiLanguage;
  els.theme.value = config.theme || defaults.theme;
  els.textScale.value = config.textScale || defaults.textScale;
  els.floatingLauncher.checked = config.floatingLauncher !== false;
  els.analyzeShortcut.value = normalizeShortcut(config.analyzeShortcut || "");
  els.stopShortcut.value = normalizeShortcut(config.stopShortcut || "");
  els.systemPrompt.value = config.systemPrompt || defaults.systemPrompt;
  setModels(config.models || [], config.model || "");
  updateRangeLabels();
  applyLiveAppearance(config);
  updateEndpointPathPlaceholder();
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
    uiLanguage: els.uiLanguage.value,
    theme: els.theme.value,
    textScale: Number(els.textScale.value),
    floatingLauncher: els.floatingLauncher.checked,
    analyzeShortcut: normalizeShortcut(els.analyzeShortcut.value),
    stopShortcut: normalizeShortcut(els.stopShortcut.value),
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
    els.uiLanguage,
    els.theme,
    els.textScale,
    els.floatingLauncher,
    els.analyzeShortcut,
    els.stopShortcut,
    els.systemPrompt
  ];

  for (const field of trackedFields) {
    field.addEventListener("input", () => updateDirtyState({ announce: true }));
    field.addEventListener("change", () => updateDirtyState({ announce: true }));
  }
}

function normalizeOutputMode(value) {
  if (value === "fillCueNext") {
    return "fill";
  }
  return ["review", "fill", "autoNext"].includes(value) ? value : "review";
}

function normalizeProvider(value) {
  return ["openai", "gemini", "anthropic"].includes(value) ? value : "openai";
}

function captureAnalyzeShortcut(event) {
  captureShortcut(event, els.analyzeShortcut);
}

function captureStopShortcut(event) {
  captureShortcut(event, els.stopShortcut);
}

function captureShortcut(event, input) {
  event.preventDefault();
  event.stopPropagation();

  if ((event.key === "Backspace" || event.key === "Delete" || event.key === "Escape") && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
    input.value = "";
    scheduleSilentSave();
    return;
  }

  const shortcut = shortcutFromKeyboardEvent(event);
  if (!shortcut) {
    return;
  }

  input.value = shortcut;
  scheduleSilentSave();
}

function shortcutFromKeyboardEvent(event) {
  const key = normalizeShortcutKey(event.key);
  if (!key) {
    return "";
  }

  const parts = [];
  if (event.ctrlKey) {
    parts.push("Ctrl");
  }
  if (event.altKey) {
    parts.push("Alt");
  }
  if (event.shiftKey) {
    parts.push("Shift");
  }
  if (event.metaKey) {
    parts.push("Meta");
  }
  parts.push(key);
  return parts.join("+");
}

function normalizeShortcutKey(key) {
  const value = String(key || "").trim();
  if (!value || ["Control", "Alt", "Shift", "Meta"].includes(value)) {
    return "";
  }
  const aliases = {
    " ": "Space",
    Esc: "Escape",
    Del: "Delete",
    Return: "Enter"
  };
  if (aliases[value]) {
    return aliases[value];
  }
  return value.length === 1 ? value.toUpperCase() : value;
}

function normalizeShortcut(value) {
  return String(value || "").trim();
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

async function saveConfig(options = {}) {
  const existing = await getConfig();
  // Preserve fields that are not rendered in this form, such as chatLanguage.
  const config = { ...existing, ...readForm() };
  delete config.iconSize;
  await chrome.storage.local.set({ [CONFIG_KEY]: StudyHelperSecret.encryptConfig(config) });
  recordSavedState(config);
  if (!options.silent) {
    setStatus(t("saved"));
  }
  return config;
}

async function fetchModels() {
  setBusy(true);
  setStatus(t("fetching"));
  try {
    const config = readForm();
    const response = await chrome.runtime.sendMessage({ type: "LIST_MODELS", config });
    if (!response.ok) {
      throw new Error(response.error || "Fetch failed.");
    }
    setModels(response.models, config.model);
    await saveConfig({ silent: true });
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

async function exportConfig() {
  const config = await saveConfig({ silent: true });
  const exported = { ...config, exportedAt: new Date().toISOString() };
  delete exported.apiKeyCipher;
  if (!els.includeApiKey.checked) {
    exported.apiKey = "";
  }

  const blob = new Blob([JSON.stringify(exported, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "study-question-helper-config.json";
  link.click();
  URL.revokeObjectURL(url);
  setStatus(t("exported"));
}

async function importConfig() {
  const file = els.importConfigFile.files?.[0];
  els.importConfigFile.value = "";
  if (!file) {
    return;
  }

  try {
    const imported = JSON.parse(await file.text());
    if (!imported || typeof imported !== "object" || Array.isArray(imported)) {
      throw new Error(t("importFailed"));
    }

    const config = normalizeImportedConfig(imported);
    await chrome.storage.local.set({ [CONFIG_KEY]: StudyHelperSecret.encryptConfig(config) });
    fillForm(config);
    recordSavedState(config);
    applyLanguage(config.uiLanguage);
    applyTheme(config.theme);
    applyLiveAppearance(config);
    setStatus(t("imported"));
  } catch (error) {
    setStatus(error.message || t("importFailed"), "error");
  }
}

function normalizeImportedConfig(imported) {
  // Whitelist imported keys so unknown fields cannot leak into runtime config.
  const allowedKeys = [
    "provider",
    "apiKey",
    "apiKeyCipher",
    "baseUrl",
    "endpointPath",
    "proxyUrl",
    "model",
    "customModel",
    "outputMode",
    "uiLanguage",
    "theme",
    "textScale",
    "floatingLauncher",
    "backgroundAutoFlow",
    "analyzeShortcut",
    "stopShortcut",
    "systemPrompt",
    "models",
    "chatLanguage"
  ];
  const picked = {};
  for (const key of allowedKeys) {
    if (Object.prototype.hasOwnProperty.call(imported, key)) {
      picked[key] = imported[key];
    }
  }

  const provider = normalizeProvider(picked.provider || defaults.provider);
  const secrets = StudyHelperSecret.decryptConfig(picked);
  return {
    ...defaults,
    ...picked,
    provider,
    baseUrl: String(picked.baseUrl || baseUrls[provider] || defaults.baseUrl || "").trim(),
    endpointPath: String(picked.endpointPath || "").trim(),
    proxyUrl: String(picked.proxyUrl || "").trim(),
    apiKey: String(secrets.apiKey || "").trim(),
    model: String(picked.model || "").trim(),
    customModel: String(picked.customModel || "").trim(),
    outputMode: normalizeOutputMode(picked.outputMode),
    uiLanguage: ["zh-CN", "zh-TW", "en-US"].includes(picked.uiLanguage) ? picked.uiLanguage : defaults.uiLanguage,
    theme: picked.theme === "dark" ? "dark" : "light",
    textScale: Math.min(Math.max(Number(picked.textScale) || defaults.textScale, 85), 130),
    floatingLauncher: picked.floatingLauncher !== false,
    backgroundAutoFlow: picked.backgroundAutoFlow === true,
    analyzeShortcut: normalizeShortcut(picked.analyzeShortcut),
    stopShortcut: normalizeShortcut(picked.stopShortcut),
    systemPrompt: String(picked.systemPrompt || defaults.systemPrompt || "").trim(),
    models: Array.isArray(picked.models) ? picked.models.map((model) => String(model || "").trim()).filter(Boolean) : []
  };
}

async function resetDefaults() {
  if (!window.confirm(t("resetConfirm"))) {
    return;
  }

  const config = { ...defaults, baseUrl: baseUrls[defaults.provider], endpointPath: "", models: [] };
  await chrome.storage.local.set({ [CONFIG_KEY]: StudyHelperSecret.encryptConfig(config) });
  fillForm(config);
  recordSavedState(config);
  applyLanguage(config.uiLanguage);
  applyTheme(config.theme);
  setStatus(t("resetDone"));
}

async function openPanel() {
  await saveConfig({ silent: true });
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
  } catch {
    try {
      await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["config-crypto.js", "content.js"] });
      await chrome.tabs.sendMessage(tab.id, { type: "OPEN_STUDY_PANEL" });
    } catch {
      setStatus(t("injectError"), "error");
      return;
    }
  }
  setStatus(t("saved"));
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

function applyLanguage(language) {
  const htmlLang = I18N[language] ? language : defaults.uiLanguage;
  document.documentElement.lang = htmlLang;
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
  const currentModel = els.model.value;
  setModels([...els.model.options].map((option) => option.value).filter(Boolean), currentModel);
  updateApiKeyToggleState();
  updateEndpointPathPlaceholder();
  updateDirtyState({ announce: false });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
}

function updateRangeLabels() {
  els.textScaleValue.textContent = `${els.textScale.value}%`;
}

function applyLiveAppearance(config) {
  const textScale = Math.min(Math.max(Number(config.textScale) || defaults.textScale, 85), 130);
  document.documentElement.style.setProperty("--ui-font-scale", String(textScale / 100));
}

function scheduleSilentSave() {
  // Appearance toggles should feel live, but writes are debounced to reduce churn.
  updateDirtyState({ announce: true });
  window.clearTimeout(silentSaveTimer);
  silentSaveTimer = window.setTimeout(() => {
    silentSaveTimer = null;
    saveConfig({ silent: true }).catch((error) => setStatus(error.message || String(error), "error"));
  }, 180);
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
    uiLanguage: ["zh-CN", "zh-TW", "en-US"].includes(config.uiLanguage) ? config.uiLanguage : defaults.uiLanguage,
    theme: config.theme === "dark" ? "dark" : "light",
    textScale: Number(config.textScale) || defaults.textScale,
    floatingLauncher: config.floatingLauncher !== false,
    analyzeShortcut: normalizeShortcut(config.analyzeShortcut),
    stopShortcut: normalizeShortcut(config.stopShortcut),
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

function setBusy(isBusy) {
  els.fetchModels.disabled = isBusy;
  els.testProxy.disabled = isBusy;
  els.testModel.disabled = isBusy;
  els.importConfig.disabled = isBusy;
  els.exportConfig.disabled = isBusy;
  els.save.disabled = isBusy;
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
  }, type === "error" ? 5200 : 2800);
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

function t(key) {
  const language = els.uiLanguage?.value || defaults?.uiLanguage || "zh-CN";
  return I18N[language]?.[key] ?? I18N["zh-CN"][key] ?? key;
}
