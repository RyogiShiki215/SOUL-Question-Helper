(() => {
if (window.__studyQuestionHelperLoaded) {
  window.dispatchEvent(new CustomEvent("study-question-helper-open"));
  return;
}

window.__studyQuestionHelperLoaded = true;

const PANEL_ID = "study-question-helper-root";
const TOGGLE_ID = `${PANEL_ID}-toggle`;
let TOGGLE_SIZE = 34;
let TOGGLE_CORE_SIZE = 26;
const TOGGLE_EDGE_GAP = 12;
const TOGGLE_MARGIN = 8;
const TOGGLE_STORAGE_KEY = "study-question-helper-toggle-geometry";
const PANEL_STORAGE_KEY = "study-question-helper-panel-state";
const PANEL_MARGIN = 8;
const PANEL_MIN_WIDTH = 320;
const PANEL_MIN_HEIGHT = 300;
const CHAT_INPUT_MIN_HEIGHT = 112;
const CHAT_INPUT_MAX_HEIGHT = 240;
const CHAT_INPUT_DEFAULT_HEIGHT = 148;
const MOVE_THRESHOLD = 4;
const CONFIG_KEY = "studyHelperConfig";
const DEFAULT_UI_CONFIG = {
  uiLanguage: "zh-CN",
  chatLanguage: "follow",
  theme: "light",
  textScale: 100,
  floatingLauncher: true,
  backgroundAutoFlow: false,
  analyzeShortcut: "",
  stopShortcut: "",
  iconSize: 34
};
const PANEL_I18N = {
  "zh-CN": {
    title: "题目助手",
    waiting: "等待分析页面",
    recognized: (count) => `已识别 ${count} 题`,
    close: "关闭",
    dragPanel: "拖动面板",
    resizePanel: "调整大小",
    scan: "分析本页",
    scanning: "分析中...",
    translate: "翻译题目",
    translating: "翻译中...",
    translationLoading: "正在翻译题目、答案和解释...",
    translated: "翻译已完成。",
    translationTitle: "翻译结果",
    translationQuestion: "题目",
    translationOptions: "选项",
    translationAnswer: "答案",
    translationExplanation: "解释",
    originalOptions: "原文选项",
    noQuestions: "没有识别到可翻译的题目。",
    typeSingle: "单选",
    typeMultiple: "多选",
    typeSelect: "下拉选择",
    typeText: "填空",
    typeEssay: "文本",
    questionsMode: "题目",
    chatMode: "聊天",
    chatPlaceholder: "把选中的题目放在这里，再输入你想问的问题...",
    chatSend: "发送",
    chatSending: "发送中...",
    chatEmpty: "选中文字后右键发送到这里，或直接输入问题。",
    chatSelectionAdded: "已放入聊天框。",
    chatNoReply: "模型没有返回回答。",
    chatRegenerate: "重新回复",
    chatNoUserMessage: "没有可重新回复的问题。",
    chatReplyLanguage: "回复语言",
    chatLanguageFollow: "跟随界面",
    chatLanguageZhCN: "简体中文",
    chatLanguageZhTW: "繁體中文",
    chatLanguageEn: "English",
    fillAll: "全部填入",
    backgroundAutoLabel: "后台运行",
    backgroundAutoStart: "开启",
    backgroundAutoStop: "关闭",
    backgroundAutoTitle: "不改变默认动作；仅允许关闭面板后继续已有的自动下一页流程。",
    backgroundAutoStarted: "后台运行已开启。",
    backgroundAutoStopped: "后台运行已关闭。",
    actionStopped: "已终止当前动作。",
    actionStopIdle: "当前没有正在运行的动作。",
    clearCurrent: "清除",
    clearCurrentTitle: "清除当前内容",
    cleared: "已清除当前内容。",
    notice: "只填写控件，不会提交表单。",
    loading: "正在读取题目并请求模型...",
    empty: "点击“分析本页”或“翻译题目”开始。",
    fillOne: "填入本题",
    noExplanation: "模型没有给出解释。",
    unknown: "未确定",
    confidence: "置信度",
    filled: "已填入可识别答案。",
    noAnswer: "这题没有可填入的答案。",
    extensionContextInvalidated: "扩展刚刚重新加载过，请刷新当前网页后再试。",
    extensionDisconnected: "插件面板连接已断开，请刷新当前网页后再试。",
    nextNotFound: "没有找到下一页按钮。",
    nextClicked: "已自动进入下一页。",
    untitledQuestion: "未命名题目",
    option: "选项",
    launcherTitle: "拖动到边缘，点击打开题目助手",
    launcherLabel: "打开题目助手"
  },
  "zh-TW": {
    title: "題目助手",
    waiting: "等待分析頁面",
    recognized: (count) => `已識別 ${count} 題`,
    close: "關閉",
    dragPanel: "拖動面板",
    resizePanel: "調整大小",
    scan: "分析頁面",
    scanning: "分析中...",
    translate: "翻譯題目",
    translating: "翻譯中...",
    translationLoading: "正在翻譯題目、答案和解釋...",
    translated: "翻譯已完成。",
    translationTitle: "翻譯結果",
    translationQuestion: "題目",
    translationOptions: "選項",
    translationAnswer: "答案",
    translationExplanation: "解釋",
    originalOptions: "原文選項",
    noQuestions: "沒有識別到可翻譯的題目。",
    typeSingle: "單選",
    typeMultiple: "多選",
    typeSelect: "下拉選擇",
    typeText: "填空",
    typeEssay: "文字",
    questionsMode: "題目",
    chatMode: "聊天",
    chatPlaceholder: "把選取的題目放在這裡，再輸入你想問的問題...",
    chatSend: "送出",
    chatSending: "送出中...",
    chatEmpty: "選取文字後右鍵傳送到這裡，或直接輸入問題。",
    chatSelectionAdded: "已放入聊天框。",
    chatNoReply: "模型沒有返回回答。",
    chatRegenerate: "重新回覆",
    chatNoUserMessage: "沒有可重新回覆的問題。",
    chatReplyLanguage: "回覆語言",
    chatLanguageFollow: "跟隨介面",
    chatLanguageZhCN: "簡體中文",
    chatLanguageZhTW: "繁體中文",
    chatLanguageEn: "English",
    fillAll: "全部填入",
    backgroundAutoLabel: "背景執行",
    backgroundAutoStart: "開啟",
    backgroundAutoStop: "關閉",
    backgroundAutoTitle: "不改變預設動作；僅允許關閉面板後繼續既有的自動下一頁流程。",
    backgroundAutoStarted: "背景執行已開啟。",
    backgroundAutoStopped: "背景執行已關閉。",
    actionStopped: "已終止目前動作。",
    actionStopIdle: "目前沒有正在執行的動作。",
    clearCurrent: "清除",
    clearCurrentTitle: "清除目前內容",
    cleared: "已清除目前內容。",
    notice: "只會填入控制項，不會送出表單。",
    loading: "正在讀取題目並詢問模型...",
    empty: "按「分析頁面」或「翻譯題目」開始。",
    fillOne: "填入此題",
    noExplanation: "模型沒有提供解釋。",
    unknown: "不確定",
    confidence: "置信度",
    filled: "已填入識別到的答案。",
    noAnswer: "此題沒有可填入的答案。",
    extensionContextInvalidated: "擴充功能剛剛重新載入過，請重新整理目前網頁後再試。",
    extensionDisconnected: "插件面板連線已中斷，請重新整理目前網頁後再試。",
    nextNotFound: "找不到下一頁按鈕。",
    nextClicked: "已移到下一頁。",
    untitledQuestion: "未命名題目",
    option: "選項",
    launcherTitle: "拖到邊緣，點擊開啟助手",
    launcherLabel: "開啟題目助手"
  },
  "en-US": {
    title: "SOUL Question Helper",
    waiting: "Waiting to analyze the page",
    recognized: (count) => `${count} question${count === 1 ? "" : "s"} found`,
    close: "Close",
    dragPanel: "Drag panel",
    resizePanel: "Resize",
    scan: "Analyze Page",
    scanning: "Analyzing...",
    translate: "Translate",
    translating: "Translating...",
    translationLoading: "Translating questions, answers, and explanations...",
    translated: "Translation complete.",
    translationTitle: "Translation",
    translationQuestion: "Question",
    translationOptions: "Options",
    translationAnswer: "Answer",
    translationExplanation: "Explanation",
    originalOptions: "Original options",
    noQuestions: "No translatable questions were found.",
    typeSingle: "Single choice",
    typeMultiple: "Multiple choice",
    typeSelect: "Select",
    typeText: "Text",
    typeEssay: "Essay",
    questionsMode: "Questions",
    chatMode: "Chat",
    chatPlaceholder: "Drop selected text here, then type what you want to ask...",
    chatSend: "Send",
    chatSending: "Sending...",
    chatEmpty: "Select text, right-click to send it here, or type a question directly.",
    chatSelectionAdded: "Added to chat box.",
    chatNoReply: "The model did not return a reply.",
    chatRegenerate: "Regenerate",
    chatNoUserMessage: "No question is available to regenerate.",
    chatReplyLanguage: "Reply language",
    chatLanguageFollow: "Follow UI",
    chatLanguageZhCN: "简体中文",
    chatLanguageZhTW: "繁體中文",
    chatLanguageEn: "English",
    fillAll: "Fill All",
    backgroundAutoLabel: "Background Run",
    backgroundAutoStart: "On",
    backgroundAutoStop: "Off",
    backgroundAutoTitle: "Does not change the default action; only keeps an existing auto-next flow running after the panel is closed.",
    backgroundAutoStarted: "Background run is on.",
    backgroundAutoStopped: "Background run is off.",
    actionStopped: "Current action stopped.",
    actionStopIdle: "No action is running.",
    clearCurrent: "Clear",
    clearCurrentTitle: "Clear current content",
    cleared: "Current content cleared.",
    notice: "Fills controls only. It will not submit forms.",
    loading: "Reading questions and asking the model...",
    empty: "Click “Analyze Page” or “Translate” to start.",
    fillOne: "Fill This Question",
    noExplanation: "The model did not provide an explanation.",
    unknown: "Uncertain",
    confidence: "Confidence",
    filled: "Recognized answers filled.",
    noAnswer: "No fillable answer for this question.",
    extensionContextInvalidated: "The extension was reloaded. Refresh this webpage and try again.",
    extensionDisconnected: "The panel connection was lost. Refresh this webpage and try again.",
    nextNotFound: "No next page button found.",
    nextClicked: "Moved to the next page.",
    untitledQuestion: "Untitled question",
    option: "Option",
    launcherTitle: "Drag to an edge, click to open helper",
    launcherLabel: "Open question helper"
  }
};

// In-memory UI state; the small persisted subset is handled by savePanelState().
let panelState = {
  open: false,
  activeMode: "questions",
  questions: [],
  result: null,
  translationResult: null,
  busy: false,
  translating: false,
  chatDraft: "",
  chatMessages: [],
  chatBusy: false,
  chatError: "",
  chatInputHeight: CHAT_INPUT_DEFAULT_HEIGHT,
  error: "",
  geometry: null,
  autoFlowActive: false,
  backgroundAutoFlow: false
};

// Incrementing this cancels stale async render/fill work after mode changes or clears.
let panelWorkVersion = 0;
let panelNoticeVisible = true;
let panelNoticeTimer = null;
let toggleGeometry = null;
let suppressToggleClick = false;
let uiConfig = { ...DEFAULT_UI_CONFIG };
let currentOutputMode = "review";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === "OPEN_STUDY_PANEL") {
    openPanel("questions");
    sendResponse({ ok: true });
  }

  if (message?.type === "OPEN_STUDY_CHAT") {
    openChatPanel(message.selectedText || "");
    sendResponse({ ok: true });
  }
});

window.addEventListener("study-question-helper-open", openPanel);
window.addEventListener("resize", keepPanelInViewport);
window.addEventListener("resize", keepToggleInViewport);
window.addEventListener("keydown", handlePageShortcuts, true);

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "local" && changes[CONFIG_KEY]) {
    applyUiConfig(changes[CONFIG_KEY].newValue || {});
  }
});

loadUiConfig().then(bootContent).catch(bootContent);

function bootContent() {
  // Restore the helper after same-tab quiz navigation, including auto-next flows.
  restorePanelState();
  if (!isAutoNextMode(currentOutputMode) && panelState.autoFlowActive) {
    panelState.autoFlowActive = false;
    savePanelState();
  }
  injectToggle();
  if (panelState.open) {
    window.setTimeout(openPanel, 80);
  }

  if (shouldResumeAutoFlow()) {
    window.setTimeout(() => {
      if (panelState.autoFlowActive && !panelState.busy) {
        analyzePage();
      }
    }, 900);
  }
}

function injectToggle() {
  const existingButton = document.getElementById(TOGGLE_ID);
  if (existingButton) {
    existingButton.remove();
  }
  if (!uiConfig.floatingLauncher) {
    return;
  }

  const button = document.createElement("button");
  button.id = TOGGLE_ID;
  button.type = "button";
  button.innerHTML = `
    <span class="sqh-toggle-core" aria-hidden="true">
      <svg class="sqh-glyph" viewBox="0 0 24 24" focusable="false" aria-hidden="true">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
        <path d="M5 3v4"></path>
        <path d="M19 17v4"></path>
        <path d="M3 5h4"></path>
        <path d="M17 19h4"></path>
      </svg>
    </span>
  `;
  styleToggleButton(button);
  applyToggleGeometry(button);
  button.addEventListener("pointerdown", (event) => startToggleDrag(event, button));
  button.addEventListener("click", (event) => {
    if (suppressToggleClick) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    openPanel();
  });
  document.documentElement.append(button);
}

async function loadUiConfig() {
  const stored = await chrome.storage.local.get(CONFIG_KEY);
  applyUiConfig(stored[CONFIG_KEY] || {});
}

function applyUiConfig(config) {
  // Apply live settings changes from popup/options without reinjecting the script.
  uiConfig = normalizeUiConfig(config);
  currentOutputMode = normalizeOutputMode(config.outputMode);
  panelState.backgroundAutoFlow = uiConfig.backgroundAutoFlow;
  TOGGLE_SIZE = uiConfig.iconSize;
  TOGGLE_CORE_SIZE = Math.max(18, uiConfig.iconSize - 8);

  if (!isAutoNextMode(currentOutputMode) && panelState.autoFlowActive) {
    panelState.autoFlowActive = false;
    savePanelState();
  }

  const button = document.getElementById(TOGGLE_ID);
  if (!uiConfig.floatingLauncher) {
    button?.remove();
  } else if (button) {
    styleToggleButton(button);
    keepToggleInViewport();
  } else {
    injectToggle();
  }

  if (panelState.open) {
    renderPanel();
  }
}

function normalizeUiConfig(config) {
  const language = ["zh-CN", "zh-TW", "en-US"].includes(config.uiLanguage) ? config.uiLanguage : DEFAULT_UI_CONFIG.uiLanguage;
  const theme = ["light", "dark"].includes(config.theme) ? config.theme : DEFAULT_UI_CONFIG.theme;
  return {
    uiLanguage: language,
    chatLanguage: normalizeChatLanguage(config.chatLanguage),
    theme,
    textScale: clamp(Number(config.textScale) || DEFAULT_UI_CONFIG.textScale, 85, 130),
    floatingLauncher: config.floatingLauncher !== false,
    backgroundAutoFlow: config.backgroundAutoFlow === true,
    analyzeShortcut: normalizeShortcut(config.analyzeShortcut),
    stopShortcut: normalizeShortcut(config.stopShortcut),
    iconSize: DEFAULT_UI_CONFIG.iconSize
  };
}

function normalizeOutputMode(value) {
  if (value === "fillCueNext") {
    return "fill";
  }
  return ["review", "fill", "autoNext"].includes(value) ? value : "review";
}

function isAutoNextMode(value) {
  return value === "autoNext";
}

function shouldResumeAutoFlow() {
  return panelState.autoFlowActive && isAutoNextMode(currentOutputMode);
}

function normalizeChatLanguage(value) {
  return ["follow", "zh-CN", "zh-TW", "en-US"].includes(value) ? value : DEFAULT_UI_CONFIG.chatLanguage;
}

function normalizeShortcut(value) {
  return String(value || "").trim();
}

function handlePageShortcuts(event) {
  if (event.repeat) {
    return;
  }

  if (handleStopShortcut(event)) {
    return;
  }
  handleAnalyzeShortcut(event);
}

function handleStopShortcut(event) {
  if (!shouldHandleShortcut(uiConfig.stopShortcut, event)) {
    return false;
  }

  event.preventDefault();
  event.stopPropagation();
  stopCurrentAction();
  return true;
}

function handleAnalyzeShortcut(event) {
  if (!shouldHandleShortcut(uiConfig.analyzeShortcut, event)) {
    return false;
  }

  event.preventDefault();
  event.stopPropagation();
  if (!panelState.backgroundAutoFlow) {
    openPanel("questions");
  }
  analyzePage();
  return true;
}

function shouldHandleShortcut(shortcut, event) {
  if (!shortcut || !shortcutMatchesEvent(shortcut, event)) {
    return false;
  }
  if (isEditableShortcutTarget(event.target) && !shortcutHasCommandModifier(shortcut)) {
    return false;
  }
  return true;
}

function stopCurrentAction() {
  const hadActiveAction = panelState.busy || panelState.translating || panelState.chatBusy || panelState.autoFlowActive;
  if (!hadActiveAction) {
    showToast(tPanel("actionStopIdle"));
    return;
  }

  panelWorkVersion += 1;
  panelState.busy = false;
  panelState.translating = false;
  panelState.chatBusy = false;
  panelState.autoFlowActive = false;
  savePanelState();
  renderPanelIfOpen();
  showToast(tPanel("actionStopped"));
  if (panelState.open && panelState.activeMode === "chat") {
    focusChatDraft();
  }
}

function shortcutMatchesEvent(shortcut, event) {
  const parsed = parseShortcut(shortcut);
  if (!parsed.key) {
    return false;
  }
  return parsed.ctrl === event.ctrlKey
    && parsed.alt === event.altKey
    && parsed.shift === event.shiftKey
    && parsed.meta === event.metaKey
    && parsed.key === normalizeShortcutKey(event.key);
}

function parseShortcut(shortcut) {
  const parsed = {
    ctrl: false,
    alt: false,
    shift: false,
    meta: false,
    key: ""
  };

  for (const rawPart of String(shortcut || "").split("+")) {
    const part = rawPart.trim();
    const lower = part.toLowerCase();
    if (!part) {
      continue;
    }
    if (lower === "ctrl" || lower === "control") {
      parsed.ctrl = true;
    } else if (lower === "alt" || lower === "option") {
      parsed.alt = true;
    } else if (lower === "shift") {
      parsed.shift = true;
    } else if (lower === "meta" || lower === "cmd" || lower === "command" || lower === "win") {
      parsed.meta = true;
    } else {
      parsed.key = normalizeShortcutKey(part);
    }
  }

  return parsed;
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

function shortcutHasCommandModifier(shortcut) {
  const parsed = parseShortcut(shortcut);
  return parsed.ctrl || parsed.alt || parsed.meta;
}

function isEditableShortcutTarget(target) {
  const element = target instanceof Element ? target : null;
  return Boolean(element?.closest("input, textarea, select, [contenteditable='true'], [contenteditable='']"));
}

function styleToggleButton(button) {
  button.setAttribute("aria-label", tPanel("launcherLabel"));
  button.setAttribute("title", tPanel("launcherTitle"));
  Object.assign(button.style, {
    position: "fixed",
    zIndex: "2147483600",
    width: `${TOGGLE_SIZE}px`,
    height: `${TOGGLE_SIZE}px`,
    border: uiConfig.theme === "dark" ? "1px solid rgba(255,255,255,.16)" : "1px solid rgba(208,213,221,.9)",
    borderRadius: "999px",
    background: uiConfig.theme === "dark" ? "rgba(10,10,10,0.85)" : "rgba(255,255,255,0.85)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    color: uiConfig.theme === "dark" ? "#ededed" : "#111111",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0",
    font: "700 12px system-ui, sans-serif",
    boxShadow: uiConfig.theme === "dark" ? "0 8px 18px rgba(0,0,0,.3)" : "0 8px 18px rgba(15,23,42,.14)",
    cursor: "grab",
    touchAction: "none",
    userSelect: "none",
    transition: "left .18s ease, top .18s ease, box-shadow .18s ease"
  });

  const core = button.querySelector(".sqh-toggle-core");
  if (core) {
    Object.assign(core.style, {
      width: `${TOGGLE_CORE_SIZE}px`,
      height: `${TOGGLE_CORE_SIZE}px`,
      borderRadius: "999px",
      background: "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: "1",
      letterSpacing: "0"
    });
  }

  const glyph = button.querySelector(".sqh-glyph");
  if (glyph) {
    const glyphSize = Math.max(22, Math.round(TOGGLE_CORE_SIZE * 0.98));
    Object.assign(glyph.style, {
      width: `${glyphSize}px`,
      height: `${glyphSize}px`,
      display: "block",
      fill: "none",
      stroke: uiConfig.theme === "dark" ? "#f7f7f5" : "#171717",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    });
  }
}

function getToggleGeometry() {
  if (toggleGeometry) {
    toggleGeometry = clampToggleGeometry(toggleGeometry);
    return toggleGeometry;
  }

  toggleGeometry = readToggleGeometry() || {
    left: window.innerWidth - TOGGLE_SIZE - TOGGLE_EDGE_GAP,
    top: Math.max(TOGGLE_MARGIN, window.innerHeight - TOGGLE_SIZE - 72)
  };
  toggleGeometry = clampToggleGeometry(toggleGeometry);
  return toggleGeometry;
}

function applyToggleGeometry(button) {
  const geometry = getToggleGeometry();
  button.style.left = `${geometry.left}px`;
  button.style.top = `${geometry.top}px`;
  button.style.right = "auto";
  button.style.bottom = "auto";
}

function startToggleDrag(event, button) {
  if (event.button !== 0) {
    return;
  }

  const start = { ...getToggleGeometry() };
  const startX = event.clientX;
  const startY = event.clientY;
  let moved = false;
  button.setPointerCapture?.(event.pointerId);
  button.style.transition = "none";
  button.style.cursor = "grabbing";
  button.style.boxShadow = uiConfig.theme === "dark" ? "0 10px 24px rgba(0,0,0,.38)" : "0 10px 24px rgba(15,23,42,.2)";
  event.preventDefault();

  const move = (moveEvent) => {
    const deltaX = moveEvent.clientX - startX;
    const deltaY = moveEvent.clientY - startY;
    if (Math.abs(deltaX) > MOVE_THRESHOLD || Math.abs(deltaY) > MOVE_THRESHOLD) {
      moved = true;
    }
    toggleGeometry = clampToggleGeometry({
      left: start.left + deltaX,
      top: start.top + deltaY
    });
    applyToggleGeometry(button);
  };

  const done = () => {
    window.removeEventListener("pointermove", move);
    button.style.transition = "left .18s ease, top .18s ease, box-shadow .18s ease";
    button.style.cursor = "grab";
    button.style.boxShadow = uiConfig.theme === "dark" ? "0 8px 18px rgba(0,0,0,.3)" : "0 8px 18px rgba(15,23,42,.14)";

    if (moved) {
      suppressToggleClick = true;
      toggleGeometry = snapToggleGeometry(toggleGeometry);
      saveToggleGeometry(toggleGeometry);
      applyToggleGeometry(button);
      window.setTimeout(() => {
        suppressToggleClick = false;
      }, 220);
      return;
    }

    suppressToggleClick = true;
    openPanel();
    window.setTimeout(() => {
      suppressToggleClick = false;
    }, 220);
  };

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", done, { once: true });
}

function snapToggleGeometry(geometry) {
  const current = clampToggleGeometry(geometry);
  const centerX = current.left + TOGGLE_SIZE / 2;
  const centerY = current.top + TOGGLE_SIZE / 2;
  const distances = {
    left: centerX,
    right: window.innerWidth - centerX,
    top: centerY,
    bottom: window.innerHeight - centerY
  };
  const edge = Object.entries(distances).sort((a, b) => a[1] - b[1])[0][0];

  if (edge === "left") {
    return {
      left: TOGGLE_EDGE_GAP,
      top: clamp(current.top, TOGGLE_MARGIN, window.innerHeight - TOGGLE_SIZE - TOGGLE_MARGIN)
    };
  }
  if (edge === "right") {
    return {
      left: window.innerWidth - TOGGLE_SIZE - TOGGLE_EDGE_GAP,
      top: clamp(current.top, TOGGLE_MARGIN, window.innerHeight - TOGGLE_SIZE - TOGGLE_MARGIN)
    };
  }
  if (edge === "top") {
    return {
      left: clamp(current.left, TOGGLE_MARGIN, window.innerWidth - TOGGLE_SIZE - TOGGLE_MARGIN),
      top: TOGGLE_EDGE_GAP
    };
  }
  return {
    left: clamp(current.left, TOGGLE_MARGIN, window.innerWidth - TOGGLE_SIZE - TOGGLE_MARGIN),
    top: window.innerHeight - TOGGLE_SIZE - TOGGLE_EDGE_GAP
  };
}

function clampToggleGeometry(geometry) {
  const minLeft = TOGGLE_EDGE_GAP;
  const minTop = TOGGLE_EDGE_GAP;
  const maxLeft = Math.max(minLeft, window.innerWidth - TOGGLE_SIZE - TOGGLE_EDGE_GAP);
  const maxTop = Math.max(minTop, window.innerHeight - TOGGLE_SIZE - TOGGLE_EDGE_GAP);
  return {
    left: clamp(Number(geometry?.left) || minLeft, minLeft, maxLeft),
    top: clamp(Number(geometry?.top) || minTop, minTop, maxTop)
  };
}

function keepToggleInViewport() {
  const button = document.getElementById(TOGGLE_ID);
  if (!button) {
    return;
  }
  toggleGeometry = snapToggleGeometry(getToggleGeometry());
  saveToggleGeometry(toggleGeometry);
  applyToggleGeometry(button);
}

function readToggleGeometry() {
  try {
    const stored = JSON.parse(localStorage.getItem(TOGGLE_STORAGE_KEY) || "null");
    if (Number.isFinite(stored?.left) && Number.isFinite(stored?.top)) {
      return stored;
    }
  } catch {
    return null;
  }
  return null;
}

function saveToggleGeometry(geometry) {
  try {
    localStorage.setItem(TOGGLE_STORAGE_KEY, JSON.stringify(geometry));
  } catch {
    // Some pages disable storage; the button still works for the current page.
  }
}

function openPanel(mode) {
  const wasOpen = panelState.open;
  if (mode) {
    panelState.activeMode = mode;
  }
  if (panelState.activeMode === "questions") {
    resetPanelNotice();
  }
  panelState.open = true;
  renderPanel();
  savePanelState();

  if (!wasOpen) {
    const shell = document.getElementById(PANEL_ID)?.shadowRoot?.querySelector('.panel');
    shell?.animate([
      { opacity: 0, transform: 'scale(0.98) translateY(6px)' },
      { opacity: 1, transform: 'scale(1) translateY(0)' }
    ], {
      duration: 250,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'forwards'
    });
  }
}

function openChatPanel(selectedText) {
  const text = cleanText(selectedText);
  const wasOpen = panelState.open;
  panelState.open = true;
  panelState.activeMode = "chat";
  panelState.chatError = "";
  if (text) {
    panelState.chatDraft = panelState.chatDraft
      ? `${panelState.chatDraft.trim()}\n\n${text}`
      : text;
  }
  renderPanel();
  savePanelState();
  focusChatDraft();
  if (text) {
    showToast(tPanel("chatSelectionAdded"));
  }
  
  if (!wasOpen) {
    const shell = document.getElementById(PANEL_ID)?.shadowRoot?.querySelector('.panel');
    shell?.animate([
      { opacity: 0, transform: 'scale(0.98) translateY(6px)' },
      { opacity: 1, transform: 'scale(1) translateY(0)' }
    ], {
      duration: 250,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'forwards'
    });
  }
}

function closePanel() {
  panelState.open = false;
  if (!panelState.backgroundAutoFlow) {
    panelState.autoFlowActive = false;
  }
  clearPanelNoticeTimer();
  savePanelState();
  const root = document.getElementById(PANEL_ID);
  root?.remove();
}

function resetPanelNotice() {
  panelNoticeVisible = true;
  clearPanelNoticeTimer();
}

function schedulePanelNoticeHide() {
  if (panelNoticeTimer) {
    return;
  }
  panelNoticeTimer = window.setTimeout(() => {
    panelNoticeTimer = null;
    if (!panelState.open || panelState.activeMode !== "questions" || !panelNoticeVisible) {
      return;
    }
    panelNoticeVisible = false;
    renderPanel();
  }, 3450);
}

function clearPanelNoticeTimer() {
  if (!panelNoticeTimer) {
    return;
  }
  window.clearTimeout(panelNoticeTimer);
  panelNoticeTimer = null;
}

function renderPanel() {
  // Rebuild the shadow DOM each render so event bindings and mode-specific markup stay simple.
  let host = document.getElementById(PANEL_ID);
  if (!host) {
    host = document.createElement("div");
    host.id = PANEL_ID;
    document.documentElement.append(host);
  }

  const shadow = host.shadowRoot || host.attachShadow({ mode: "open" });
  shadow.innerHTML = "";

  const style = document.createElement("style");
  style.textContent = getPanelCss();
  shadow.append(style);

  const shell = document.createElement("aside");
  shell.className = "panel";
  const isChatMode = panelState.activeMode === "chat";
  const showNotice = !isChatMode && panelNoticeVisible;
  shell.dataset.theme = uiConfig.theme;
  shell.dataset.mode = isChatMode ? "chat" : "questions";
  shell.dataset.notice = showNotice ? "visible" : "hidden";
  shell.style.setProperty("--sqh-font-scale", String(uiConfig.textScale / 100));
  const controlsDisabled = panelState.busy || panelState.translating;
  shell.innerHTML = `
    <div class="drag-zone" data-action="drag" title="${escapeHtml(tPanel("dragPanel"))}" aria-label="${escapeHtml(tPanel("dragPanel"))}">
      <span></span>
    </div>
    <header>
      <div>
        <h2>${escapeHtml(tPanel("title"))}</h2>
        <p>${panelState.questions.length ? escapeHtml(tPanel("recognized", panelState.questions.length)) : escapeHtml(tPanel("waiting"))}</p>
      </div>
      <div class="header-actions">
        <button class="ghost text-ghost" data-action="clear-current" title="${escapeHtml(tPanel("clearCurrentTitle"))}" type="button">${escapeHtml(tPanel("clearCurrent"))}</button>
        <button class="ghost" data-action="close" title="${escapeHtml(tPanel("close"))}" type="button">×</button>
      </div>
    </header>
    <div class="mode-tabs" role="tablist">
      <button class="${!isChatMode ? "is-active" : ""}" data-mode="questions" type="button" role="tab" aria-selected="${!isChatMode}">${escapeHtml(tPanel("questionsMode"))}</button>
      <button class="${isChatMode ? "is-active" : ""}" data-mode="chat" type="button" role="tab" aria-selected="${isChatMode}">${escapeHtml(tPanel("chatMode"))}</button>
    </div>
    ${
      isChatMode
        ? `<div class="chat-toolbar">
            <label>
              <span>${escapeHtml(tPanel("chatReplyLanguage"))}</span>
              <select data-action="chat-language" aria-label="${escapeHtml(tPanel("chatReplyLanguage"))}">
                ${renderChatLanguageOption("follow", tPanel("chatLanguageFollow"))}
                ${renderChatLanguageOption("zh-CN", tPanel("chatLanguageZhCN"))}
                ${renderChatLanguageOption("zh-TW", tPanel("chatLanguageZhTW"))}
                ${renderChatLanguageOption("en-US", tPanel("chatLanguageEn"))}
              </select>
            </label>
          </div>`
        : `<div class="actions">
            <button data-action="scan" type="button" ${controlsDisabled ? "disabled" : ""}>${panelState.busy ? escapeHtml(tPanel("scanning")) : escapeHtml(tPanel("scan"))}</button>
            <button class="secondary" data-action="translate" type="button" ${controlsDisabled ? "disabled" : ""}>${panelState.translating ? escapeHtml(tPanel("translating")) : escapeHtml(tPanel("translate"))}</button>
            <button class="secondary" data-action="fill-all" type="button" ${controlsDisabled || !panelState.result?.answers?.length ? "disabled" : ""}>${escapeHtml(tPanel("fillAll"))}</button>
          </div>
          <div class="automation-row ${panelState.backgroundAutoFlow ? "is-active" : ""}">
            <span>${escapeHtml(tPanel("backgroundAutoLabel"))}</span>
            <button class="secondary" data-action="toggle-background-auto" type="button" aria-pressed="${panelState.backgroundAutoFlow}" ${controlsDisabled ? "disabled" : ""} title="${escapeHtml(tPanel("backgroundAutoTitle"))}">
              ${escapeHtml(panelState.backgroundAutoFlow ? tPanel("backgroundAutoStop") : tPanel("backgroundAutoStart"))}
            </button>
          </div>
          ${showNotice ? `<div class="notice">${escapeHtml(tPanel("notice"))}</div>` : ""}`
    }
    <div class="body"></div>
    <div class="resize-handle resize-n" data-action="resize" data-dir="n" title="${escapeHtml(tPanel("resizePanel"))}" aria-label="${escapeHtml(tPanel("resizePanel"))}"></div>
    <div class="resize-handle resize-e" data-action="resize" data-dir="e" title="${escapeHtml(tPanel("resizePanel"))}" aria-label="${escapeHtml(tPanel("resizePanel"))}"></div>
    <div class="resize-handle resize-s" data-action="resize" data-dir="s" title="${escapeHtml(tPanel("resizePanel"))}" aria-label="${escapeHtml(tPanel("resizePanel"))}"></div>
    <div class="resize-handle resize-w" data-action="resize" data-dir="w" title="${escapeHtml(tPanel("resizePanel"))}" aria-label="${escapeHtml(tPanel("resizePanel"))}"></div>
    <div class="resize-handle resize-ne" data-action="resize" data-dir="ne" title="${escapeHtml(tPanel("resizePanel"))}" aria-label="${escapeHtml(tPanel("resizePanel"))}"></div>
    <div class="resize-handle resize-nw" data-action="resize" data-dir="nw" title="${escapeHtml(tPanel("resizePanel"))}" aria-label="${escapeHtml(tPanel("resizePanel"))}"></div>
    <div class="resize-handle resize-se" data-action="resize" data-dir="se" title="${escapeHtml(tPanel("resizePanel"))}" aria-label="${escapeHtml(tPanel("resizePanel"))}"></div>
    <div class="resize-handle resize-sw" data-action="resize" data-dir="sw" title="${escapeHtml(tPanel("resizePanel"))}" aria-label="${escapeHtml(tPanel("resizePanel"))}"></div>
  `;
  shadow.append(shell);
  applyPanelGeometry(shell);
  if (showNotice) {
    schedulePanelNoticeHide();
  } else {
    clearPanelNoticeTimer();
  }

  shell.querySelector('[data-action="close"]').addEventListener("click", closePanel);
  shell.querySelector('[data-action="clear-current"]').addEventListener("click", clearCurrentContent);
  for (const button of shell.querySelectorAll("[data-mode]")) {
    button.addEventListener("click", () => setPanelMode(button.dataset.mode || "questions"));
  }
  shell.querySelector('[data-action="scan"]')?.addEventListener("click", analyzePage);
  shell.querySelector('[data-action="translate"]')?.addEventListener("click", translatePageQuestions);
  shell.querySelector('[data-action="fill-all"]')?.addEventListener("click", fillAllAnswers);
  shell.querySelector('[data-action="toggle-background-auto"]')?.addEventListener("click", toggleBackgroundAutoFlow);
  shell.querySelector('[data-action="chat-language"]')?.addEventListener("change", (event) => {
    setChatLanguage(event.target.value);
  });
  shell.querySelector('[data-action="drag"]').addEventListener("pointerdown", (event) => startPanelDrag(event, shell));
  for (const handle of shell.querySelectorAll('[data-action="resize"]')) {
    handle.addEventListener("pointerdown", (event) => startPanelResize(event, shell, handle.dataset.dir || "se"));
  }

  const body = shell.querySelector(".body");
  if (isChatMode) {
    renderChatMode(body);
    return;
  }

  if (panelState.error) {
    body.append(createMessage(panelState.error, "error"));
  }

  if (panelState.busy) {
    body.append(createMessage(tPanel("loading"), "loading"));
    return;
  }

  if (panelState.translating) {
    body.append(createMessage(tPanel("translationLoading"), "loading"));
    if (!panelState.questions.length) {
      return;
    }
  }

  if (panelState.result?.answers?.length) {
    body.append(...renderAnswers());
    return;
  }

  if (panelState.questions.length) {
    body.append(...panelState.questions.map(renderQuestionPreview));
    return;
  }

  body.append(createMessage(tPanel("empty"), "empty"));
}

function setPanelMode(mode) {
  const nextMode = mode === "chat" ? "chat" : "questions";
  if (nextMode === "questions" && panelState.activeMode !== "questions") {
    resetPanelNotice();
  }
  panelState.activeMode = nextMode;
  panelState.error = "";
  renderPanel();
  savePanelState();
  if (panelState.activeMode === "chat") {
    focusChatDraft();
  }
}

function clearCurrentContent() {
  panelWorkVersion += 1;
  panelState.autoFlowActive = false;
  panelState.busy = false;
  panelState.translating = false;
  panelState.chatBusy = false;

  if (panelState.activeMode === "chat") {
    panelState.chatDraft = "";
    panelState.chatMessages = [];
    panelState.chatError = "";
  } else {
    panelState.questions = [];
    panelState.result = null;
    panelState.translationResult = null;
    panelState.error = "";
  }

  savePanelState();
  renderPanel();
  showToast(tPanel("cleared"));

  if (panelState.activeMode === "chat") {
    focusChatDraft();
  }
}

async function toggleBackgroundAutoFlow() {
  if (panelState.busy || panelState.translating) {
    return;
  }

  panelState.backgroundAutoFlow = !panelState.backgroundAutoFlow;
  savePanelState();
  renderPanel();

  try {
    const stored = await chrome.storage.local.get(CONFIG_KEY);
    const config = StudyHelperSecret.decryptConfig(stored[CONFIG_KEY] || {});
    await chrome.storage.local.set({
      [CONFIG_KEY]: StudyHelperSecret.encryptConfig({
        ...config,
        backgroundAutoFlow: panelState.backgroundAutoFlow
      })
    });
    showToast(tPanel(panelState.backgroundAutoFlow ? "backgroundAutoStarted" : "backgroundAutoStopped"));
  } catch (error) {
    panelState.backgroundAutoFlow = !panelState.backgroundAutoFlow;
    savePanelState();
    renderPanel();
    panelState.error = formatPanelError(error);
    showToast(panelState.error);
  }
}

function renderChatLanguageOption(value, label) {
  const selected = normalizeChatLanguage(uiConfig.chatLanguage) === value ? " selected" : "";
  return `<option value="${escapeHtml(value)}"${selected}>${escapeHtml(label)}</option>`;
}

async function setChatLanguage(value) {
  const chatLanguage = normalizeChatLanguage(value);
  uiConfig.chatLanguage = chatLanguage;

  try {
    const stored = await chrome.storage.local.get(CONFIG_KEY);
    const config = StudyHelperSecret.decryptConfig(stored[CONFIG_KEY] || {});
    await chrome.storage.local.set({
      [CONFIG_KEY]: StudyHelperSecret.encryptConfig({
        ...config,
        chatLanguage
      })
    });
  } catch (error) {
    panelState.chatError = formatPanelError(error);
    renderPanel();
  }
}

function renderChatMode(body) {
  // Chat mode keeps its own draft/history so selected text can be appended across opens.
  body.classList.add("chat-body");

  if (panelState.chatError) {
    body.append(createMessage(panelState.chatError, "error"));
  }

  const log = document.createElement("div");
  log.className = "chat-log";
  if (!panelState.chatMessages.length) {
    log.append(createMessage(tPanel("chatEmpty"), "empty"));
  } else {
    panelState.chatMessages.forEach((message, index) => {
      log.append(renderChatMessage(message, index));
    });
    for (const button of log.querySelectorAll('[data-action="regenerate-chat-message"]')) {
      button.addEventListener("click", () => regenerateChatReplyAt(Number(button.dataset.index)));
    }
  }
  if (panelState.chatBusy) {
    log.append(renderChatMessage({ role: "assistant", content: tPanel("chatSending") }, -1));
  }
  body.append(log);

  const form = document.createElement("form");
  form.className = "chat-form";
  form.style.height = `${clampChatInputHeight(panelState.chatInputHeight)}px`;
  form.innerHTML = `
    <div class="chat-input-resizer" data-action="resize-chat-input" title="${escapeHtml(tPanel("resizePanel"))}" aria-label="${escapeHtml(tPanel("resizePanel"))}" role="separator" aria-orientation="horizontal" tabindex="0"><span></span></div>
    <textarea data-chat-draft rows="4" placeholder="${escapeHtml(tPanel("chatPlaceholder"))}"></textarea>
    <button type="submit" ${panelState.chatBusy ? "disabled" : ""}>${escapeHtml(panelState.chatBusy ? tPanel("chatSending") : tPanel("chatSend"))}</button>
  `;

  const textarea = form.querySelector("[data-chat-draft]");
  textarea.value = panelState.chatDraft;
  textarea.addEventListener("input", () => {
    panelState.chatDraft = textarea.value;
  });
  textarea.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      sendChatMessage(event);
    }
  });
  const resizer = form.querySelector('[data-action="resize-chat-input"]');
  resizer.addEventListener("pointerdown", (event) => {
    startChatInputResize(event, form);
  });
  resizer.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") {
      return;
    }
    event.preventDefault();
    setChatInputHeight(panelState.chatInputHeight + (event.key === "ArrowUp" ? 8 : -8), form);
    savePanelState();
  });
  form.addEventListener("submit", sendChatMessage);
  body.append(form);
}

function renderChatMessage(message, index) {
  const item = document.createElement("article");
  item.className = `chat-message ${message.role === "assistant" ? "assistant" : "user"}`;
  const canRegenerate = message.role === "assistant" && index >= 0 && !panelState.chatBusy;
  item.innerHTML = `
    <p>${escapeHtml(message.content)}</p>
    ${
      canRegenerate
        ? `<div class="chat-message-actions">
            <button class="secondary" data-action="regenerate-chat-message" data-index="${index}" type="button">${escapeHtml(tPanel("chatRegenerate"))}</button>
          </div>`
        : ""
    }
  `;
  return item;
}

async function sendChatMessage(event) {
  event?.preventDefault();
  if (panelState.chatBusy) {
    return;
  }

  const content = panelState.chatDraft.trim();
  if (!content) {
    focusChatDraft();
    return;
  }

  panelState.chatMessages.push({ role: "user", content });
  panelState.chatDraft = "";
  await requestChatReply();
}

async function regenerateChatReplyAt(messageIndex) {
  if (panelState.chatBusy) {
    return;
  }

  if (!Number.isInteger(messageIndex) || panelState.chatMessages[messageIndex]?.role !== "assistant") {
    return;
  }

  const previousMessages = panelState.chatMessages.slice(0, messageIndex);
  const lastUserIndex = findLastChatUserIndex(previousMessages);
  if (lastUserIndex < 0) {
    panelState.chatError = tPanel("chatNoUserMessage");
    renderPanel();
    focusChatDraft();
    return;
  }

  panelState.chatMessages = previousMessages.slice(0, lastUserIndex + 1);
  await requestChatReply();
}

async function requestChatReply() {
  panelState.chatBusy = true;
  panelState.chatError = "";
  const workVersion = panelWorkVersion;
  renderPanel();

  try {
    const response = await chrome.runtime.sendMessage({
      type: "CHAT_WITH_CONTEXT",
      messages: panelState.chatMessages,
      chatLanguage: normalizeChatLanguage(uiConfig.chatLanguage)
    });
    if (workVersion !== panelWorkVersion) {
      return;
    }
    if (!response.ok) {
      throw new Error(response.error || "Chat failed.");
    }
    const reply = response.result?.reply || "";
    if (!reply) {
      throw new Error(tPanel("chatNoReply"));
    }
    panelState.chatMessages.push({ role: "assistant", content: reply });
  } catch (error) {
    if (workVersion !== panelWorkVersion) {
      return;
    }
    panelState.chatError = formatPanelError(error);
  } finally {
    if (workVersion !== panelWorkVersion) {
      return;
    }
    panelState.chatBusy = false;
    renderPanel();
    focusChatDraft();
  }
}

function findLastChatUserIndex(messages = panelState.chatMessages) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index]?.role === "user" && cleanText(messages[index]?.content)) {
      return index;
    }
  }
  return -1;
}

function focusChatDraft() {
  window.setTimeout(() => {
    const input = document.getElementById(PANEL_ID)?.shadowRoot?.querySelector("[data-chat-draft]");
    input?.focus({ preventScroll: true });
  }, 0);
}

function getPanelGeometry() {
  if (panelState.geometry) {
    panelState.geometry = clampPanelGeometry(panelState.geometry);
    return panelState.geometry;
  }

  const width = Math.min(390, Math.max(PANEL_MIN_WIDTH, window.innerWidth - 28));
  const height = Math.min(Math.max(PANEL_MIN_HEIGHT, window.innerHeight - 88), window.innerHeight - PANEL_MARGIN * 2);
  panelState.geometry = clampPanelGeometry({
    left: window.innerWidth - width - 18,
    top: Math.min(70, Math.max(PANEL_MARGIN, window.innerHeight - height - PANEL_MARGIN)),
    width,
    height
  });
  return panelState.geometry;
}

function applyPanelGeometry(shell) {
  const geometry = getPanelGeometry();
  shell.style.left = `${geometry.left}px`;
  shell.style.top = `${geometry.top}px`;
  shell.style.width = `${geometry.width}px`;
  shell.style.height = `${geometry.height}px`;
}

function startPanelDrag(event, shell) {
  if (event.button !== 0) {
    return;
  }

  const start = { ...getPanelGeometry() };
  const startX = event.clientX;
  const startY = event.clientY;
  event.currentTarget.setPointerCapture?.(event.pointerId);
  event.preventDefault();

  const move = (moveEvent) => {
    panelState.geometry = clampPanelGeometry({
      ...start,
      left: start.left + moveEvent.clientX - startX,
      top: start.top + moveEvent.clientY - startY
    });
    applyPanelGeometry(shell);
  };

  const done = () => {
    window.removeEventListener("pointermove", move);
    savePanelState();
  };

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", done, { once: true });
}

function startPanelResize(event, shell, direction) {
  if (event.button !== 0) {
    return;
  }

  const start = { ...getPanelGeometry() };
  const startX = event.clientX;
  const startY = event.clientY;
  event.currentTarget.setPointerCapture?.(event.pointerId);
  event.preventDefault();

  const move = (moveEvent) => {
    const deltaX = moveEvent.clientX - startX;
    const deltaY = moveEvent.clientY - startY;
    panelState.geometry = resizePanelGeometry(start, deltaX, deltaY, direction);
    applyPanelGeometry(shell);
  };

  const done = () => {
    window.removeEventListener("pointermove", move);
    savePanelState();
  };

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", done, { once: true });
}

function resizePanelGeometry(start, deltaX, deltaY, direction) {
  const maxViewportWidth = Math.max(PANEL_MIN_WIDTH, window.innerWidth - PANEL_MARGIN * 2);
  const maxViewportHeight = Math.max(PANEL_MIN_HEIGHT, window.innerHeight - PANEL_MARGIN * 2);
  const minWidth = Math.min(PANEL_MIN_WIDTH, maxViewportWidth);
  const minHeight = Math.min(PANEL_MIN_HEIGHT, maxViewportHeight);
  const startRight = start.left + start.width;
  const startBottom = start.top + start.height;
  const next = { ...start };

  if (direction.includes("e")) {
    const maxWidth = Math.max(minWidth, window.innerWidth - PANEL_MARGIN - start.left);
    next.width = clamp(start.width + deltaX, minWidth, maxWidth);
  }
  if (direction.includes("w")) {
    const maxWidth = Math.max(minWidth, startRight - PANEL_MARGIN);
    next.width = clamp(start.width - deltaX, minWidth, maxWidth);
    next.left = startRight - next.width;
  }
  if (direction.includes("s")) {
    const maxHeight = Math.max(minHeight, window.innerHeight - PANEL_MARGIN - start.top);
    next.height = clamp(start.height + deltaY, minHeight, maxHeight);
  }
  if (direction.includes("n")) {
    const maxHeight = Math.max(minHeight, startBottom - PANEL_MARGIN);
    next.height = clamp(start.height - deltaY, minHeight, maxHeight);
    next.top = startBottom - next.height;
  }

  return clampPanelGeometry(next);
}

function startChatInputResize(event, form) {
  if (event.button !== 0) {
    return;
  }

  const startHeight = clampChatInputHeight(panelState.chatInputHeight);
  const startY = event.clientY;
  event.currentTarget.setPointerCapture?.(event.pointerId);
  event.preventDefault();

  const move = (moveEvent) => {
    setChatInputHeight(startHeight + startY - moveEvent.clientY, form);
  };

  const done = () => {
    window.removeEventListener("pointermove", move);
    savePanelState();
  };

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", done, { once: true });
}

function setChatInputHeight(height, form) {
  panelState.chatInputHeight = clampChatInputHeight(height);
  if (form) {
    form.style.height = `${panelState.chatInputHeight}px`;
  }
}

function clampChatInputHeight(height) {
  return clamp(Number(height) || CHAT_INPUT_DEFAULT_HEIGHT, CHAT_INPUT_MIN_HEIGHT, getChatInputMaxHeight());
}

function getChatInputMaxHeight() {
  const panelHeight = Number(panelState.geometry?.height) || PANEL_MIN_HEIGHT;
  return clamp(Math.round(panelHeight * 0.58), CHAT_INPUT_MIN_HEIGHT, CHAT_INPUT_MAX_HEIGHT);
}

function keepPanelInViewport() {
  if (!panelState.open || !panelState.geometry) {
    return;
  }
  panelState.geometry = clampPanelGeometry(panelState.geometry);
  const host = document.getElementById(PANEL_ID);
  const shell = host?.shadowRoot?.querySelector(".panel");
  if (shell) {
    applyPanelGeometry(shell);
  }
  savePanelState();
}

function restorePanelState() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(PANEL_STORAGE_KEY) || "null");
    if (!stored || typeof stored !== "object") {
      return;
    }
    panelState.open = Boolean(stored.open);
    panelState.activeMode = stored.activeMode === "chat" ? "chat" : "questions";
    panelState.autoFlowActive = Boolean(stored.autoFlowActive);
    if (stored.geometry) {
      panelState.geometry = clampPanelGeometry(stored.geometry);
    }
    panelState.chatInputHeight = Number.isFinite(Number(stored.chatComposerHeight))
      ? clampChatInputHeight(stored.chatComposerHeight)
      : CHAT_INPUT_DEFAULT_HEIGHT;
  } catch {
    // If page storage is unavailable, the panel still works for the current load.
  }
}

function savePanelState() {
  try {
    sessionStorage.setItem(
      PANEL_STORAGE_KEY,
      JSON.stringify({
        open: panelState.open,
        activeMode: panelState.activeMode,
        geometry: panelState.geometry,
        autoFlowActive: panelState.autoFlowActive,
        chatComposerHeight: panelState.chatInputHeight
      })
    );
  } catch {
    // If page storage is unavailable, only cross-page restore is skipped.
  }
}

function clampPanelGeometry(geometry) {
  const maxWidth = Math.max(PANEL_MIN_WIDTH, window.innerWidth - PANEL_MARGIN * 2);
  const maxHeight = Math.max(PANEL_MIN_HEIGHT, window.innerHeight - PANEL_MARGIN * 2);
  const width = clamp(Number(geometry.width) || PANEL_MIN_WIDTH, Math.min(PANEL_MIN_WIDTH, maxWidth), maxWidth);
  const height = clamp(Number(geometry.height) || PANEL_MIN_HEIGHT, Math.min(PANEL_MIN_HEIGHT, maxHeight), maxHeight);
  const maxLeft = Math.max(PANEL_MARGIN, window.innerWidth - width - PANEL_MARGIN);
  const maxTop = Math.max(PANEL_MARGIN, window.innerHeight - height - PANEL_MARGIN);

  return {
    left: clamp(Number(geometry.left) || PANEL_MARGIN, PANEL_MARGIN, maxLeft),
    top: clamp(Number(geometry.top) || PANEL_MARGIN, PANEL_MARGIN, maxTop),
    width,
    height
  };
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function tPanel(key, ...args) {
  const value = PANEL_I18N[uiConfig.uiLanguage]?.[key] ?? PANEL_I18N["zh-CN"][key] ?? key;
  return typeof value === "function" ? value(...args) : value;
}

function renderPanelIfOpen() {
  if (panelState.open) {
    renderPanel();
  }
}

function formatPanelError(error) {
  const message = error?.message || String(error || "");
  if (/Extension context invalidated/i.test(message)) {
    return tPanel("extensionContextInvalidated");
  }
  if (/Receiving end does not exist|Could not establish connection|message port closed/i.test(message)) {
    return tPanel("extensionDisconnected");
  }
  return message;
}

async function analyzePage() {
  if (panelState.busy || panelState.translating) {
    return;
  }

  panelState.error = "";
  panelState.busy = true;
  // Work version prevents late model responses from repainting cleared/switched panels.
  const workVersion = panelWorkVersion;
  updateQuestionsFromPage();
  panelState.result = null;
  renderPanelIfOpen();
  if (!panelState.open) {
    showToast(tPanel("loading"));
  }

  try {
    const response = await chrome.runtime.sendMessage({
      type: "ANALYZE_QUESTIONS",
      questions: panelState.questions
    });
    if (workVersion !== panelWorkVersion) {
      return;
    }
    if (!response.ok) {
      throw new Error(response.error || "分析失败。");
    }
    const outputMode = normalizeOutputMode(response.outputMode);
    panelState.result = response.result;
    panelState.busy = false;
    renderPanelIfOpen();

    if (outputMode === "fill" || isAutoNextMode(outputMode)) {
      fillAllAnswers();
      if (outputMode === "fill") {
        panelState.autoFlowActive = false;
        savePanelState();
      }
      if (isAutoNextMode(outputMode)) {
        panelState.autoFlowActive = true;
        savePanelState();
        renderPanelIfOpen();
        window.setTimeout(() => {
          if (workVersion === panelWorkVersion && panelState.autoFlowActive) {
            clickNextPageButton();
          }
        }, 550);
      }
    } else {
      panelState.autoFlowActive = false;
      savePanelState();
    }
  } catch (error) {
    if (workVersion !== panelWorkVersion) {
      return;
    }
    panelState.busy = false;
    panelState.error = formatPanelError(error);
    panelState.autoFlowActive = false;
    savePanelState();
    renderPanelIfOpen();
    if (!panelState.open) {
      showToast(panelState.error);
    }
  }
}

async function translatePageQuestions() {
  if (panelState.busy || panelState.translating) {
    return;
  }

  panelState.error = "";
  updateQuestionsFromPage();
  if (!panelState.questions.length) {
    panelState.translating = false;
    panelState.translationResult = null;
    panelState.error = tPanel("noQuestions");
    renderPanel();
    return;
  }

  panelState.translating = true;
  // Keep translations tied to the question/result snapshot that requested them.
  const workVersion = panelWorkVersion;
  renderPanel();

  try {
    const payload = buildTranslationPayload();
    const response = await chrome.runtime.sendMessage({
      type: "TRANSLATE_QUESTIONS",
      questions: payload,
      targetLanguage: uiConfig.uiLanguage
    });
    if (workVersion !== panelWorkVersion) {
      return;
    }
    if (!response.ok) {
      throw new Error(response.error || "Translate failed.");
    }
    panelState.translationResult = {
      targetLanguage: uiConfig.uiLanguage,
      signature: translationContextSignature(payload),
      translations: response.result?.translations || []
    };
    panelState.translating = false;
    renderPanel();
    showToast(tPanel("translated"));
  } catch (error) {
    if (workVersion !== panelWorkVersion) {
      return;
    }
    panelState.translating = false;
    panelState.error = formatPanelError(error);
    renderPanel();
  }
}

function updateQuestionsFromPage() {
  const questions = extractQuestions();
  if (questionSignature(questions) !== questionSignature(panelState.questions)) {
    panelState.translationResult = null;
  }
  panelState.questions = questions;
}

function questionSignature(questions) {
  return (questions || [])
    .map((question) => `${question.id}:${question.type}:${question.prompt}:${(question.options || []).map((option) => option.label).join("|")}`)
    .join("\n");
}

function buildTranslationPayload() {
  const answerMap = new Map((panelState.result?.answers || []).map((answer) => [answer.questionId, answer]));
  // Before analysis, translate options too; after analysis, translate only shown content.
  const includeOptions = !answerMap.size;
  return panelState.questions.map((question) => {
    const answer = answerMap.get(question.id);
    return {
      id: question.id,
      prompt: question.prompt,
      options: includeOptions
        ? (question.options || []).map((option, index) => ({
            index,
            label: option.label
          }))
        : [],
      answerText: getAnswerDisplayText(question, answer, { fallback: "" }),
      explanation: answer?.explanation || ""
    };
  });
}

function translationContextSignature(payload = buildTranslationPayload()) {
  return payload
    .map((item) => `${item.id}:${item.prompt}:${(item.options || []).map((option) => `${option.index}:${option.label}`).join("|")}:${item.answerText}:${item.explanation}`)
    .join("\n");
}

function renderAnswers() {
  const answerMap = new Map(panelState.result.answers.map((answer) => [answer.questionId, answer]));
  return panelState.questions.map((question) => {
    const answer = answerMap.get(question.id);
    const card = document.createElement("section");
    card.className = "card";

    const answerText = getAnswerDisplayText(question, answer, { fallback: tPanel("unknown") });
    const confidence = Math.max(0, Math.min(1, Number(answer?.confidence || 0)));

    card.innerHTML = `
      <div class="q-head">
        <span>${escapeHtml(getQuestionHeading(question))}</span>
        <span>${escapeHtml(getQuestionTypeLabel(question.type))} · ${escapeHtml(tPanel("confidence"))} ${Math.round(confidence * 100)}%</span>
      </div>
      <p class="prompt">${escapeHtml(trimText(question.prompt, 280))}</p>
      <div class="answer">${escapeHtml(answerText)}</div>
      <p class="explain">${escapeHtml(answer?.explanation || tPanel("noExplanation"))}</p>
      ${renderTranslationBlock(question, { includeAnswer: true })}
      <button class="secondary" data-action="fill-one" type="button">${escapeHtml(tPanel("fillOne"))}</button>
    `;
    card.querySelector('[data-action="fill-one"]').addEventListener("click", () => fillAnswer(question, answer));
    return card;
  });
}

function renderQuestionPreview(question) {
  const card = document.createElement("section");
  card.className = "card";
  card.innerHTML = `
    <div class="q-head">
      <span>${escapeHtml(getQuestionHeading(question))}</span>
      <span>${escapeHtml(getQuestionTypeLabel(question.type))}</span>
    </div>
    <p class="prompt">${escapeHtml(trimText(question.prompt, 280))}</p>
    ${renderOriginalOptions(question)}
    ${renderTranslationBlock(question, { includeAnswer: false })}
  `;
  return card;
}

function renderOriginalOptions(question) {
  if (!question.options?.length) {
    return "";
  }
  return `
    <div class="option-group">
      <div class="option-group-title">${escapeHtml(tPanel("originalOptions"))}</div>
      <ul>${question.options.map((option) => `<li>${escapeHtml(trimText(option.label, 120))}</li>`).join("")}</ul>
    </div>
  `;
}

function getQuestionHeading(question) {
  const raw = cleanText(question.displayId || question.id || "");
  if (!raw) {
    return "Question";
  }
  if (/^question\b/i.test(raw)) {
    return raw;
  }

  const numeric = raw.match(/^(\d+)(?:[.)])?$/);
  if (numeric) {
    return `Question ${numeric[1]}`;
  }

  const compactId = raw.match(/^q(?:uestion)?[-_\s]*(\d+)$/i);
  if (compactId) {
    return `Question ${compactId[1]}`;
  }

  return raw;
}

function getQuestionTypeLabel(type) {
  const key = {
    single: "typeSingle",
    multiple: "typeMultiple",
    select: "typeSelect",
    text: "typeText",
    essay: "typeEssay"
  }[type];
  return key ? tPanel(key) : cleanText(type || "");
}

function getAnswerDisplayText(question, answer, options = {}) {
  const fallback = options.fallback ?? "";
  const selectedLabels = (answer?.optionIndexes || [])
    .map((index) => question.options?.[index]?.label)
    .filter(Boolean);
  return selectedLabels.length ? selectedLabels.join("；") : answer?.textAnswer || fallback;
}

function renderTranslationBlock(question, options = {}) {
  const translation = getQuestionTranslation(question.id);
  if (!translation || (!translation.prompt && !translation.answer && !translation.explanation && !translation.options?.length)) {
    return "";
  }

  const rows = [
    renderTranslationRow(tPanel("translationQuestion"), translation.prompt, 340),
    options.includeAnswer ? "" : renderTranslationOptions(translation.options),
    options.includeAnswer ? renderTranslationRow(tPanel("translationAnswer"), translation.answer, 220) : "",
    options.includeAnswer ? renderTranslationRow(tPanel("translationExplanation"), translation.explanation, 320) : ""
  ].filter(Boolean).join("");

  return `
    <div class="translation">
      ${rows}
    </div>
  `;
}

function renderTranslationOptions(options) {
  const translatedOptions = (options || [])
    .map((option) => String(option?.label || option?.text || "").trim())
    .filter(Boolean);
  if (!translatedOptions.length) {
    return "";
  }
  return `
    <div class="translation-row">
      <span>${escapeHtml(tPanel("translationOptions"))}</span>
      <ul class="translation-options">
        ${translatedOptions.map((label) => `<li>${escapeHtml(trimText(label, 140))}</li>`).join("")}
      </ul>
    </div>
  `;
}

function renderTranslationRow(label, value, maxLength) {
  if (!value) {
    return "";
  }
  return `
    <div class="translation-row">
      <span>${escapeHtml(label)}</span>
      <p>${escapeHtml(trimText(value, maxLength))}</p>
    </div>
  `;
}

function getQuestionTranslation(questionId) {
  if (panelState.translationResult?.targetLanguage !== uiConfig.uiLanguage) {
    return null;
  }
  if (panelState.translationResult?.signature !== translationContextSignature()) {
    return null;
  }
  return (panelState.translationResult?.translations || []).find((translation) => translation.questionId === questionId) || null;
}

function createMessage(text, className) {
  const message = document.createElement("p");
  message.className = `message ${className}`;
  message.textContent = text;
  return message;
}

function extractQuestions() {
  // Prefer Moodle/SOUL containers first, then fall back to generic visible controls.
  const questions = [];
  const usedInputs = new Set();
  const usedContainers = new Set();

  for (const container of document.querySelectorAll(".que, [id^='question-']")) {
    const question = extractFromContainer(container, questions.length + 1);
    if (!question) {
      continue;
    }
    questions.push(question);
    usedContainers.add(container);
    for (const selector of question.controlSelectors || []) {
      const input = safeQuery(selector);
      if (input) {
        usedInputs.add(input);
      }
    }
  }

  for (const [name, inputs] of groupByName(getVisibleControls("input[type='radio']")).entries()) {
    const visibleInputs = inputs.filter((input) => !usedInputs.has(input) && input.value !== "-1");
    if (!visibleInputs.length) {
      continue;
    }
    questions.push(questionFromChoiceInputs(visibleInputs, "single", questions.length + 1));
  }

  for (const [name, inputs] of groupByName(getVisibleControls("input[type='checkbox']")).entries()) {
    const visibleInputs = inputs.filter((input) => !usedInputs.has(input));
    if (!visibleInputs.length) {
      continue;
    }
    questions.push(questionFromChoiceInputs(visibleInputs, "multiple", questions.length + 1));
  }

  for (const select of getVisibleControls("select")) {
    if (usedInputs.has(select)) {
      continue;
    }
    const options = [...select.options].filter((option) => !option.disabled && option.value !== "");
    if (!options.length) {
      continue;
    }
    const container = findQuestionContainer(select);
    questions.push({
      id: `q${questions.length + 1}`,
      displayId: getDisplayId(container, questions.length + 1),
      type: "select",
      prompt: getPrompt(container, select),
      options: options.map((option) => ({ label: cleanText(option.textContent), selector: cssPath(select), value: option.value })),
      controlSelectors: [cssPath(select)]
    });
  }

  for (const input of getVisibleControls("textarea, input[type='text'], input[type='number'], input[type='search'], input:not([type])")) {
    if (usedInputs.has(input) || isLikelyNavigationInput(input)) {
      continue;
    }
    const container = findQuestionContainer(input);
    if (usedContainers.has(container) && !isTextQuestionContainer(container)) {
      continue;
    }
    questions.push({
      id: `q${questions.length + 1}`,
      displayId: getDisplayId(container, questions.length + 1),
      type: "text",
      prompt: getPrompt(container, input),
      options: [],
      controlSelectors: [cssPath(input)]
    });
  }

  return dedupeQuestions(questions).slice(0, 40);
}

function extractFromContainer(container, index) {
  if (!isVisible(container)) {
    return null;
  }

  const radios = getVisibleDescendants(container, "input[type='radio']").filter((input) => input.value !== "-1");
  if (radios.length) {
    return questionFromChoiceInputs(radios, "single", index, container);
  }

  const checkboxes = getVisibleDescendants(container, "input[type='checkbox']");
  if (checkboxes.length) {
    return questionFromChoiceInputs(checkboxes, "multiple", index, container);
  }

  const select = getVisibleDescendants(container, "select")[0];
  if (select) {
    const options = [...select.options].filter((option) => !option.disabled && option.value !== "");
    if (options.length) {
      return {
        id: `q${index}`,
        displayId: getDisplayId(container, index),
        type: "select",
        prompt: getPrompt(container, select),
        options: options.map((option) => ({ label: cleanText(option.textContent), selector: cssPath(select), value: option.value })),
        controlSelectors: [cssPath(select)]
      };
    }
  }

  const textInput = getTextResponseControl(container);
  if (textInput) {
    return {
      id: `q${index}`,
      displayId: getDisplayId(container, index),
      type: getTextQuestionType(container, textInput),
      prompt: getPrompt(container, textInput),
      options: [],
      controlSelectors: [cssPath(textInput)]
    };
  }

  return null;
}

function questionFromChoiceInputs(inputs, type, index, forcedContainer = null) {
  const container = forcedContainer || findQuestionContainer(inputs[0]);
  return {
    id: `q${index}`,
    displayId: getDisplayId(container, index),
    type,
    prompt: getPrompt(container, inputs[0]),
    options: inputs.map((input) => ({
      label: getInputLabel(input),
      selector: cssPath(input),
      value: input.value
    })),
    controlSelectors: inputs.map(cssPath)
  };
}

function getTextResponseControl(container) {
  // Moodle essay fields often wrap a hidden textarea with TinyMCE; prefer those selectors.
  const essayControl = [
    "textarea[data-fieldtype='editor']",
    ".qtype_essay_response textarea",
    ".qtype_essay_editor textarea",
    "textarea[name$='_answer']",
    "textarea[id$='_answer_id']"
  ]
    .map((selector) => container.querySelector(selector))
    .find((element) => element && !element.disabled);

  if (essayControl) {
    return essayControl;
  }

  return getVisibleDescendants(
    container,
    "textarea, input[type='text'], input[type='number'], input:not([type]), [contenteditable='true']"
  ).find((element) => !isLikelyNavigationInput(element));
}

function getTextQuestionType(container, control) {
  if (
    container.classList?.contains("essay") ||
    control?.matches?.("textarea[data-fieldtype='editor'], .qtype_essay_response textarea, .qtype_essay_editor textarea")
  ) {
    return "essay";
  }
  return "text";
}

function fillAllAnswers() {
  // Fill only recognized controls; final submit/navigation is handled separately.
  const answerMap = new Map((panelState.result?.answers || []).map((answer) => [answer.questionId, answer]));
  for (const question of panelState.questions) {
    fillAnswer(question, answerMap.get(question.id), { silent: true });
  }
  showToast(tPanel("filled"));
}

function clickNextPageButton() {
  // Auto-next intentionally stops when a normal next-page control cannot be found.
  const button = findNextPageControl();
  if (!button) {
    panelState.autoFlowActive = false;
    savePanelState();
    showToast(tPanel("nextNotFound"));
    return;
  }

  showToast(tPanel("nextClicked"));
  button.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
  const workVersion = panelWorkVersion;
  window.setTimeout(() => {
    if (workVersion !== panelWorkVersion || !panelState.autoFlowActive) {
      return;
    }
    if (!isUsableNextControl(button)) {
      panelState.autoFlowActive = false;
      savePanelState();
      return;
    }
    panelState.autoFlowActive = true;
    savePanelState();
    button.click();
  }, 250);
}

function findNextPageControl() {
  // Try known quiz navigation controls before scanning text labels.
  const directSelectors = [
    "#mod_quiz-next-nav",
    ".mod_quiz-next-nav",
    "input[type='submit'][name='next']",
    "button[type='submit'][name='next']",
    "button[name='next']",
    "a[rel='next']"
  ];

  for (const selector of directSelectors) {
    const control = [...document.querySelectorAll(selector)].find((element) => isUsableNextControl(element));
    if (control) {
      return control;
    }
  }

  const candidates = [
    ...document.querySelectorAll("button, input[type='button'], input[type='submit'], a[href]")
  ];

  return candidates.find((element) => {
    if (!isUsableNextControl(element)) {
      return false;
    }
    const text = cleanText(
      element.value ||
        element.textContent ||
        element.getAttribute("aria-label") ||
        element.getAttribute("title") ||
        ""
    ).toLowerCase();
    return /^(next|next page|下一页|下一頁|下页|下頁|继续|繼續)$/i.test(text) || /\bnext\b/.test(text);
  });
}

function isUsableNextControl(element) {
  if (!element || !isVisible(element) || element.disabled || element.getAttribute("aria-disabled") === "true") {
    return false;
  }
  const text = `${element.id || ""} ${element.name || ""} ${element.className || ""} ${element.value || ""} ${element.textContent || ""}`.toLowerCase();
  return !/submit all|finish|save|提交全部|完成|结束|結束|交卷/.test(text);
}

function fillAnswer(question, answer, options = {}) {
  // The model returns question IDs and option indexes; selectors stay page-local here.
  if (!question || !answer) {
    if (!options.silent) {
      showToast(tPanel("noAnswer"));
    }
    return;
  }

  if (question.type === "text" || question.type === "essay") {
    const control = safeQuery(question.controlSelectors?.[0]);
    if (control && answer.textAnswer) {
      setTextAnswerValue(control, answer.textAnswer, question.type);
    }
    return;
  }

  if (question.type === "select") {
    const control = safeQuery(question.controlSelectors?.[0]);
    const option = question.options?.[answer.optionIndexes?.[0]];
    if (control && option) {
      control.value = option.value;
      dispatchValueEvents(control);
    }
    return;
  }

  if (question.type === "single") {
    const option = question.options?.[answer.optionIndexes?.[0]];
    const control = safeQuery(option?.selector);
    if (control) {
      control.click();
      dispatchValueEvents(control);
    }
    return;
  }

  if (question.type === "multiple") {
    const selected = new Set(answer.optionIndexes || []);
    question.options.forEach((option, index) => {
      const control = safeQuery(option.selector);
      if (!control) {
        return;
      }
      const shouldCheck = selected.has(index);
      if (control.checked !== shouldCheck) {
        control.click();
      }
      dispatchValueEvents(control);
    });
  }
}

function setInputValue(control, value) {
  // Use the native value setter so frameworks/listeners see a real input change.
  if (control?.isContentEditable) {
    control.textContent = value;
    dispatchValueEvents(control);
    return;
  }

  const prototype =
    control instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const descriptor = Object.getOwnPropertyDescriptor(prototype, "value");
  descriptor?.set?.call(control, value);
  if (!descriptor?.set) {
    control.value = value;
  }
  dispatchValueEvents(control);
}

function setTextAnswerValue(control, value, type) {
  // Essay editors need both the backing textarea and rich editor surface updated.
  if (type !== "essay" && !isRichTextControl(control)) {
    setInputValue(control, value);
    return;
  }

  const html = textToEditorHtml(value);
  setInputValue(control, html);

  const editor = getTinyMceEditor(control);
  if (editor) {
    editor.setContent(html);
    editor.save?.();
    editor.fire?.("input");
    editor.fire?.("change");
    dispatchValueEvents(control);
    return;
  }

  const iframe = getEditorIframe(control);
  try {
    if (iframe?.contentDocument?.body) {
      iframe.contentDocument.body.innerHTML = html;
      iframe.contentDocument.body.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: value }));
      iframe.contentDocument.body.dispatchEvent(new Event("change", { bubbles: true }));
    }
  } catch {
    // The hidden textarea has already been updated; iframe sync is best-effort.
  }

  dispatchValueEvents(control);
}

function isRichTextControl(control) {
  return Boolean(
    control?.matches?.("textarea[data-fieldtype='editor'], .qtype_essay_response textarea, .qtype_essay_editor textarea") ||
      control?.closest?.(".qtype_essay_response, .qtype_essay_editor")
  );
}

function getTinyMceEditor(control) {
  const api = window.tinymce || window.tinyMCE;
  if (!api || !control?.id) {
    return null;
  }
  try {
    return api.get?.(control.id) || null;
  } catch {
    return null;
  }
}

function getEditorIframe(control) {
  if (!control) {
    return null;
  }
  return (
    document.getElementById(`${control.id}_ifr`) ||
    control.closest(".qtype_essay_response, .qtype_essay_editor, .answer")?.querySelector("iframe.tox-edit-area__iframe, iframe[id$='_ifr']")
  );
}

function textToEditorHtml(value) {
  const paragraphs = String(value || "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (!paragraphs.length) {
    return "";
  }

  return paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`).join("");
}

function dispatchValueEvents(control) {
  control.dispatchEvent(new Event("input", { bubbles: true }));
  control.dispatchEvent(new Event("change", { bubbles: true }));
}

function getVisibleControls(selector) {
  return [...document.querySelectorAll(selector)].filter((element) => isVisible(element) && !element.disabled);
}

function getVisibleDescendants(container, selector) {
  return [...container.querySelectorAll(selector)].filter((element) => isVisible(element) && !element.disabled);
}

function groupByName(inputs) {
  const groups = new Map();
  for (const input of inputs) {
    const key = input.name || cssPath(findQuestionContainer(input));
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(input);
  }
  return groups;
}

function findQuestionContainer(element) {
  return (
    element.closest(".que, [id^='question-'], fieldset, [class*='question'], [data-question], li, article, section, form") ||
    element.parentElement ||
    document.body
  );
}

function getPrompt(container, control) {
  // Pull common quiz prompt labels first; generic fallback removes answer controls.
  const direct =
    cleanText(container?.querySelector?.(".qtext")?.textContent) ||
    cleanText(container?.querySelector?.("legend")?.textContent) ||
    cleanText(container?.querySelector?.("[data-region='question-text']")?.textContent) ||
    cleanText(getAssociatedLabel(control));

  if (direct) {
    return direct;
  }

  const clone = container.cloneNode(true);
  for (const element of clone.querySelectorAll("input, textarea, select, button, option, [data-region='answer-label'], .answer, .ablock")) {
    element.remove();
  }
  return cleanText(clone.textContent) || cleanText(control.placeholder) || tPanel("untitledQuestion");
}

function getInputLabel(input) {
  const aria = input.getAttribute("aria-labelledby");
  if (aria) {
    const label = aria
      .split(/\s+/)
      .map((id) => document.getElementById(id)?.textContent || "")
      .join(" ");
    if (cleanText(label)) {
      return cleanText(label).replace(/^[a-z]\.\s*/i, "");
    }
  }

  const label = getAssociatedLabel(input);
  if (label) {
    return cleanText(label).replace(/^[a-z]\.\s*/i, "");
  }

  const answerLabel = input.closest(".r0, .r1, label, li, div")?.querySelector("[data-region='answer-label']");
  if (answerLabel) {
    return cleanText(answerLabel.textContent).replace(/^[a-z]\.\s*/i, "");
  }

  const nearby = input.closest(".r0, .r1, label, li, div");
  return cleanText(nearby?.textContent).replace(/^[a-z]\.\s*/i, "") || input.value || tPanel("option");
}

function getAssociatedLabel(control) {
  if (!control) {
    return "";
  }
  if (control.id) {
    const label = document.querySelector(`label[for="${cssAttr(control.id)}"]`);
    if (label) {
      return label.textContent || "";
    }
  }
  const wrapped = control.closest("label");
  return wrapped?.textContent || "";
}

function getDisplayId(container, fallback) {
  const number =
    cleanText(container?.querySelector?.(".qno")?.textContent) ||
    cleanText(container?.querySelector?.(".no")?.textContent) ||
    cleanText(container?.querySelector?.("[class*='number']")?.textContent);
  return number || `Question ${fallback}`;
}

function dedupeQuestions(questions) {
  const seen = new Set();
  return questions.filter((question) => {
    const key = `${question.type}:${question.prompt}:${question.options?.map((option) => option.label).join("|")}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function isTextQuestionContainer(container) {
  return Boolean(container?.querySelector?.("textarea, input[type='text'], input[type='number'], input:not([type])"));
}

function isLikelyNavigationInput(input) {
  const text = `${input.type || ""} ${input.name || ""} ${input.id || ""} ${input.placeholder || ""} ${input.getAttribute("aria-label") || ""}`.toLowerCase();
  return /search|query|filter|message|chat|comment|email|login|password|token|sesskey/.test(text);
}

function isVisible(element) {
  if (!element || element.type === "hidden" || element.hidden || element.getAttribute("aria-hidden") === "true") {
    return false;
  }
  const style = getComputedStyle(element);
  if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) {
    return false;
  }
  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

function cssPath(element) {
  if (!element) {
    return "";
  }
  if (element.id) {
    return `#${cssEscape(element.id)}`;
  }
  const parts = [];
  let current = element;
  while (current && current.nodeType === Node.ELEMENT_NODE && current !== document.body) {
    let part = current.localName;
    if (current.classList?.length) {
      part += `.${[...current.classList].slice(0, 2).map(cssEscape).join(".")}`;
    }
    const siblings = [...current.parentElement.children].filter((child) => child.localName === current.localName);
    if (siblings.length > 1) {
      part += `:nth-of-type(${siblings.indexOf(current) + 1})`;
    }
    parts.unshift(part);
    current = current.parentElement;
  }
  return parts.join(">");
}

function cssEscape(value) {
  if (window.CSS?.escape) {
    return window.CSS.escape(value);
  }
  return String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
}

function cssAttr(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function safeQuery(selector) {
  if (!selector) {
    return null;
  }
  try {
    return document.querySelector(selector);
  } catch {
    return null;
  }
}

function cleanText(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function trimText(value, max) {
  const text = cleanText(value);
  return text.length > max ? `${text.slice(0, max - 1)}...` : text;
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(text) {
  const toast = document.createElement("div");
  toast.textContent = text;
  Object.assign(toast.style, {
    position: "fixed",
    right: "18px",
    bottom: "72px",
    zIndex: "2147483601",
    background: uiConfig.theme === "dark" ? "#f3f4f6" : "#111827",
    color: uiConfig.theme === "dark" ? "#111827" : "#fff",
    borderRadius: "8px",
    padding: "9px 12px",
    font: `${Math.round(13 * (uiConfig.textScale / 100))}px system-ui, sans-serif`,
    boxShadow: "0 10px 28px rgba(17,24,39,.22)"
  });
  document.documentElement.append(toast);
  setTimeout(() => toast.remove(), 1800);
}

function getPanelCss() {
  return `
    * { box-sizing: border-box; }
    .panel {
      --sqh-font-scale: 1;
      --sqh-bg: rgba(255, 255, 255, 0.85);
      --sqh-surface: #ffffff;
      --sqh-text: #111111;
      --sqh-muted: #666666;
      --sqh-border: rgba(0, 0, 0, 0.1);
      --sqh-card-border: rgba(0, 0, 0, 0.08);
      --sqh-primary: #111111;
      --sqh-primary-text: #ffffff;
      --sqh-secondary-bg: rgba(0, 0, 0, 0.05);
      --sqh-notice-bg: rgba(0, 0, 0, 0.03);
      --sqh-notice-border: rgba(0, 0, 0, 0.08);
      --sqh-notice-text: #111111;
      --sqh-answer-bg: rgba(0, 0, 0, 0.03);
      --sqh-answer-text: #111111;
      --sqh-error-bg: rgba(217, 4, 41, 0.05);
      --sqh-error-border: rgba(217, 4, 41, 0.2);
      --sqh-error-text: #d90429;
      position: fixed;
      z-index: 2147483600;
      display: grid;
      gap: 10px;
      border: 1px solid var(--sqh-border);
      border-radius: 8px;
      background: var(--sqh-bg);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      color: var(--sqh-text);
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0,0,0,0.02) inset;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      padding: 8px 14px 14px;
      overflow: hidden;
      min-width: ${PANEL_MIN_WIDTH}px;
      min-height: ${PANEL_MIN_HEIGHT}px;
    }
    .panel[data-mode="questions"][data-notice="visible"] {
      grid-template-rows: auto auto auto auto auto minmax(0, auto) minmax(0, 1fr);
    }
    .panel[data-mode="questions"][data-notice="hidden"] {
      grid-template-rows: auto auto auto auto auto minmax(0, 1fr);
    }
    .panel[data-mode="chat"] {
      grid-template-rows: auto auto auto auto minmax(0, 1fr);
    }
    .panel[data-theme="dark"] {
      --sqh-bg: rgba(10, 10, 10, 0.85);
      --sqh-surface: #141414;
      --sqh-text: #ededed;
      --sqh-muted: #a0a0a0;
      --sqh-border: rgba(255, 255, 255, 0.12);
      --sqh-card-border: rgba(255, 255, 255, 0.08);
      --sqh-primary: #ededed;
      --sqh-primary-text: #0a0a0a;
      --sqh-secondary-bg: rgba(255, 255, 255, 0.08);
      --sqh-notice-bg: rgba(255, 255, 255, 0.05);
      --sqh-notice-border: rgba(255, 255, 255, 0.1);
      --sqh-notice-text: #d4d4d4;
      --sqh-answer-bg: rgba(255, 255, 255, 0.03);
      --sqh-answer-text: #ededed;
      --sqh-error-bg: rgba(239, 68, 68, 0.1);
      --sqh-error-border: rgba(239, 68, 68, 0.3);
      --sqh-error-text: #ef4444;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255,255,255,0.05) inset;
    }
    .drag-zone {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 8px;
      margin-bottom: -4px;
      cursor: move;
      touch-action: none;
      user-select: none;
    }
    .drag-zone span {
      display: block;
      width: 88px;
      height: 5px;
      border-radius: 999px;
      background: #98a2b3;
      box-shadow: 0 1px 0 rgba(255, 255, 255, .7) inset;
    }
    .drag-zone:hover span {
      background: #667085;
    }
    .resize-handle {
      position: absolute;
      touch-action: none;
      user-select: none;
    }
    .resize-n,
    .resize-s {
      left: 18px;
      right: 18px;
      height: 8px;
      cursor: ns-resize;
    }
    .resize-n {
      top: 0;
    }
    .resize-s {
      bottom: 0;
    }
    .resize-e,
    .resize-w {
      top: 18px;
      bottom: 18px;
      width: 8px;
      cursor: ew-resize;
    }
    .resize-e {
      right: 0;
    }
    .resize-w {
      left: 0;
    }
    .resize-ne,
    .resize-nw,
    .resize-se,
    .resize-sw {
      width: 18px;
      height: 18px;
    }
    .resize-ne {
      top: 0;
      right: 0;
      cursor: nesw-resize;
    }
    .resize-nw {
      top: 0;
      left: 0;
      cursor: nwse-resize;
    }
    .resize-se {
      right: 0;
      bottom: 0;
      cursor: nwse-resize;
    }
    .resize-sw {
      left: 0;
      bottom: 0;
      cursor: nesw-resize;
    }

    .resize-nw::after,
    .resize-ne::after,
    .resize-se::after,
    .resize-sw::after {
      content: "";
      position: absolute;
      width: 10px;
      height: 10px;
      border: 1.5px solid transparent;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, border-color 0.2s ease;
    }
    
    .panel:hover .resize-nw::after,
    .panel:hover .resize-ne::after,
    .panel:hover .resize-se::after,
    .panel:hover .resize-sw::after {
      opacity: 0.35;
      border-color: var(--sqh-muted);
    }

    .resize-nw:hover::after,
    .resize-ne:hover::after,
    .resize-se:hover::after,
    .resize-sw:hover::after {
      opacity: 1 !important;
      border-color: var(--sqh-text) !important;
    }

    .resize-nw::after { left: 4px; top: 4px; border-right: none; border-bottom: none; border-top-left-radius: 4px; }
    .resize-ne::after { right: 4px; top: 4px; border-left: none; border-bottom: none; border-top-right-radius: 4px; }
    .resize-se::after { right: 4px; bottom: 4px; border-left: none; border-top: none; border-bottom-right-radius: 4px; }
    .resize-sw::after { left: 4px; bottom: 4px; border-right: none; border-top: none; border-bottom-left-radius: 4px; }

    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    header > div:first-child {
      min-width: 0;
    }
    .header-actions {
      display: flex;
      align-items: center;
      flex: 0 0 auto;
      gap: 4px;
    }
    h2, p { margin: 0; }
    h2 { font-size: calc(17px * var(--sqh-font-scale)); line-height: 1.25; }
    header p, .notice, .q-head, .explain, .message, li { color: var(--sqh-muted); font-size: calc(12px * var(--sqh-font-scale)); }
    button {
      min-height: 32px;
      border: 1px solid var(--sqh-primary);
      border-radius: 6px;
      background: var(--sqh-primary);
      color: var(--sqh-primary-text);
      cursor: pointer;
      font-family: inherit;
      font-size: calc(13px * var(--sqh-font-scale));
      font-weight: 500;
      padding: 0 12px;
      transition: all 0.2s ease;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    }
    button:hover:not(:disabled) {
      opacity: 0.9;
    }
    button:disabled {
      cursor: not-allowed;
      opacity: .5;
    }
    .secondary {
      border: 1px solid var(--sqh-border);
      background: var(--sqh-secondary-bg);
      color: var(--sqh-text);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
    }
    .secondary:hover:not(:disabled) {
      background: var(--sqh-border); /* Slightly brighter */
    }
    .ghost {
      width: 32px;
      min-height: 32px;
      padding: 0;
      background: transparent;
      color: var(--sqh-muted);
      font-size: 24px;
      line-height: 1;
      border: 1px solid transparent;
      box-shadow: none;
    }
    .ghost.text-ghost {
      width: auto;
      min-width: 44px;
      border: 1px solid transparent;
      border-radius: 7px;
      padding: 0 8px;
      font-size: calc(12px * var(--sqh-font-scale));
      font-weight: 700;
    }
    .ghost:hover {
      background: var(--sqh-secondary-bg);
      color: var(--sqh-text);
    }
    .ghost.text-ghost:hover {
      border-color: var(--sqh-border);
    }
    .mode-tabs {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px;
      border: 1px solid var(--sqh-border);
      border-radius: 8px;
      background: var(--sqh-secondary-bg);
      padding: 4px;
    }
    .mode-tabs button {
      min-height: 28px;
      border-radius: 6px;
      border: 1px solid transparent;
      box-shadow: none;
      background: transparent;
      color: var(--sqh-muted);
      padding: 0 8px;
    }
    .mode-tabs button:hover:not(.is-active) {
      color: var(--sqh-text);
    }
    .mode-tabs button.is-active {
      background: var(--sqh-surface);
      color: var(--sqh-text);
      border-color: var(--sqh-border);
      box-shadow: 0 1px 2px rgba(0,0,0,0.06);
    }
    .actions {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .actions button {
      min-width: 0;
      padding: 0 8px;
    }
    .automation-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 38px;
      border: 1px solid var(--sqh-border);
      border-radius: 8px;
      background: var(--sqh-secondary-bg);
      padding: 6px 10px 6px 12px;
      transition: all 0.2s ease;
    }
    .automation-row span {
      min-width: 0;
      color: var(--sqh-muted);
      font-size: calc(13px * var(--sqh-font-scale));
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      transition: color 0.2s ease;
    }
    .automation-row.is-active {
      background: var(--sqh-surface);
      border-color: color-mix(in srgb, var(--sqh-primary), var(--sqh-border) 20%);
    }
    .automation-row.is-active span {
      color: var(--sqh-text);
    }
    .automation-row button {
      position: relative;
      flex: 0 0 36px;
      width: 36px;
      height: 20px;
      min-height: 20px;
      border-radius: 10px;
      border: none;
      background: var(--sqh-border);
      padding: 0;
      font-size: 0;
      color: transparent;
      cursor: pointer;
      transition: background 0.2s ease;
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.05);
      outline: none;
    }
    .automation-row button::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 2px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      transform: translateY(-50%);
      transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background 0.2s ease;
      box-shadow: 0 0 2px rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.1);
    }
    .automation-row.is-active button {
      background: var(--sqh-primary);
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.1);
    }
    .automation-row.is-active button::after {
      transform: translate(16px, -50%);
      background: #ffffff;
    }
    .notice {
      border: 1px solid var(--sqh-notice-border);
      border-radius: 8px;
      background: var(--sqh-notice-bg);
      align-self: start;
      max-height: 72px;
      min-height: 0;
      padding: 9px 10px;
      overflow: hidden;
      color: var(--sqh-notice-text);
      animation: notice-collapse .34s ease 3s forwards;
    }
    @keyframes notice-collapse {
      to {
        max-height: 0;
        margin: 0;
        border-width: 0;
        padding-top: 0;
        padding-bottom: 0;
        opacity: 0;
      }
    }
    .body {
      display: grid;
      align-content: start;
      gap: 10px;
      min-height: 0;
      overflow: auto;
      padding-right: 2px;
    }
    .chat-toolbar {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
      min-height: 0;
    }
    .chat-toolbar button {
      min-height: 30px;
      padding: 0 10px;
      font-size: calc(12px * var(--sqh-font-scale));
    }
    .chat-toolbar label {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--sqh-muted);
      font-size: calc(12px * var(--sqh-font-scale));
      white-space: nowrap;
    }
    .chat-toolbar select {
      min-height: 30px;
      border: 1px solid var(--sqh-border);
      border-radius: 8px;
      background: var(--sqh-surface);
      color: var(--sqh-text);
      font: inherit;
      font-size: calc(12px * var(--sqh-font-scale));
      outline: none;
      padding: 0 28px 0 9px;
    }
    .chat-body {
      grid-template-rows: minmax(0, 1fr) auto;
      align-content: stretch;
      overflow: hidden;
      padding-right: 0;
    }
    .chat-log {
      display: grid;
      align-content: start;
      gap: 8px;
      min-height: 0;
      overflow: auto;
      padding-right: 2px;
    }
    .chat-message {
      border: 1px solid var(--sqh-card-border);
      border-radius: 8px;
      background: var(--sqh-surface);
      color: var(--sqh-text);
      font-size: calc(13px * var(--sqh-font-scale));
      line-height: 1.45;
      padding: 9px 10px;
    }
    .chat-message.user {
      margin-left: 28px;
      border-color: var(--sqh-primary);
      background: var(--sqh-notice-bg);
    }
    .chat-message.assistant {
      margin-right: 28px;
    }
    .chat-message p {
      margin: 0;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .chat-message-actions {
      display: flex;
      justify-content: flex-end;
      margin-top: 8px;
    }
    .chat-message-actions button {
      min-height: 28px;
      border-radius: 7px;
      padding: 0 9px;
      font-size: calc(12px * var(--sqh-font-scale));
    }
    .chat-form {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-rows: 10px minmax(0, 1fr);
      gap: 5px 8px;
      border-top: 1px solid var(--sqh-border);
      padding-top: 8px;
      min-height: ${CHAT_INPUT_MIN_HEIGHT}px;
      max-height: ${CHAT_INPUT_MAX_HEIGHT}px;
    }
    .chat-input-resizer {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 10px;
      cursor: ns-resize;
      touch-action: none;
      transform: translateY(-2px);
      user-select: none;
    }
    .chat-input-resizer span {
      width: 74px;
      height: 4px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--sqh-muted), var(--sqh-border) 28%);
      opacity: 0.9;
      transition: background 120ms ease, opacity 120ms ease, transform 120ms ease;
    }
    .chat-input-resizer:hover span,
    .chat-input-resizer:focus-visible span {
      background: var(--sqh-muted);
      opacity: 1;
      transform: scaleX(1.08);
    }
    .chat-form textarea {
      width: 100%;
      height: 100%;
      min-height: 0;
      max-height: none;
      border: 1px solid var(--sqh-border);
      border-radius: 8px;
      background: var(--sqh-surface);
      color: var(--sqh-text);
      font: inherit;
      font-size: calc(13px * var(--sqh-font-scale));
      line-height: 1.4;
      outline: none;
      padding: 9px 10px;
      resize: none;
    }
    .chat-form textarea:focus {
      border-color: var(--sqh-primary);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--sqh-primary), transparent 78%);
    }
    .chat-form button {
      grid-column: 2;
      grid-row: 2;
      align-self: end;
      min-width: 64px;
    }
    .card {
      display: grid;
      gap: 8px;
      border: 1px solid var(--sqh-card-border);
      border-radius: 8px;
      background: var(--sqh-surface);
      padding: 12px;
    }
    .q-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-weight: 650;
    }
    .prompt {
      color: var(--sqh-text);
      font-size: calc(13px * var(--sqh-font-scale));
      line-height: 1.45;
    }
    .translation {
      display: grid;
      gap: 7px;
      border-left: 3px solid var(--sqh-primary);
      color: var(--sqh-text);
      font-size: calc(12px * var(--sqh-font-scale));
      line-height: 1.45;
      margin: 0;
      padding: 2px 0 2px 10px;
    }
    .translation-row {
      display: grid;
      gap: 4px;
    }
    .translation-row span {
      color: var(--sqh-muted);
      font-size: calc(11px * var(--sqh-font-scale));
      font-weight: 750;
    }
    .translation-row p {
      color: var(--sqh-text);
      margin: 0;
    }
    .translation-options {
      display: grid;
      gap: 3px;
      color: var(--sqh-text);
      margin: 0;
      padding-left: 18px;
    }
    .option-group {
      display: grid;
      gap: 5px;
    }
    .option-group-title {
      color: var(--sqh-muted);
      font-size: calc(11px * var(--sqh-font-scale));
      font-weight: 750;
    }
    .answer {
      border-left: 3px solid #2fb876;
      background: var(--sqh-answer-bg);
      color: var(--sqh-answer-text);
      border-radius: 6px;
      font-size: calc(13px * var(--sqh-font-scale));
      font-weight: 650;
      line-height: 1.4;
      padding: 8px 9px;
    }
    .explain {
      line-height: 1.45;
    }
    ul {
      display: grid;
      gap: 4px;
      margin: 0;
      padding: 0 0 0 16px;
    }
    li {
      line-height: 1.35;
    }
    .message {
      border-radius: 8px;
      background: var(--sqh-surface);
      border: 1px solid var(--sqh-card-border);
      padding: 12px;
      line-height: 1.45;
    }
    .error {
      border-color: var(--sqh-error-border);
      background: var(--sqh-error-bg);
      color: var(--sqh-error-text);
    }
  `;
}
})();
