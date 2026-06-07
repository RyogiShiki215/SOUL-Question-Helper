try {
  importScripts("config-crypto.js");
} catch {
  // node --check runs outside the extension worker; runtime loading still happens in Chrome.
}

const DEFAULT_BASE_URLS = {
  openai: "https://api.openai.com/v1",
  gemini: "https://generativelanguage.googleapis.com/v1beta",
  anthropic: "https://api.anthropic.com/v1"
};

const DEFAULT_ENDPOINT_PATHS = {
  openai: "/chat/completions",
  gemini: "/models/{model}:generateContent",
  anthropic: "/messages"
};

const DEFAULT_CONFIG = {
  provider: "openai",
  apiKey: "",
  baseUrl: DEFAULT_BASE_URLS.openai,
  endpointPath: "",
  proxyUrl: "",
  model: "",
  customModel: "",
  outputMode: "review",
  uiLanguage: "zh-CN",
  chatLanguage: "follow",
  theme: "light",
  textScale: 100,
  floatingLauncher: true,
  backgroundAutoFlow: false,
  analyzeShortcut: "",
  stopShortcut: "",
  systemPrompt:
    "You are a study assistant. Help the learner understand questions. Give concise, educational explanations. Do not claim certainty when the answer is ambiguous."
};

const CONTEXT_MENU_OPEN_PANEL = "study-question-helper-open-panel";
const CONTEXT_MENU_SEND_TO_CHAT = "study-question-helper-send-to-chat";
const CONTEXT_MENU_I18N = {
  "zh-CN": {
    openPanel: "打开题目助手面板",
    sendToChat: "发送选中文本到聊天框"
  },
  "zh-TW": {
    openPanel: "開啟題目助手面板",
    sendToChat: "傳送選取文字到聊天框"
  },
  "en-US": {
    openPanel: "Open SOUL Question Helper panel",
    sendToChat: "Send selected text to chat"
  }
};

// Chrome proxy settings are global, so SOCKS-backed requests are serialized.
let browserProxyQueue = Promise.resolve();

chrome.runtime.onInstalled.addListener(createContextMenus);
chrome.runtime.onStartup.addListener(createContextMenus);

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "local" && changes.studyHelperConfig) {
    createContextMenus();
  }
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === CONTEXT_MENU_OPEN_PANEL) {
    openStudyPanelInTab(tab).catch((error) => {
      console.warn("Failed to open SOUL Question Helper panel:", error);
    });
    return;
  }

  if (info.menuItemId === CONTEXT_MENU_SEND_TO_CHAT) {
    openStudyChatInTab(tab, info.selectionText || "").catch((error) => {
      console.warn("Failed to send selection to SOUL Question Helper chat:", error);
    });
  }
});

// Central message router for popup, options, and content-script requests.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    if (message?.type === "GET_DEFAULTS") {
      sendResponse({ ok: true, defaults: DEFAULT_CONFIG, baseUrls: DEFAULT_BASE_URLS, endpointPaths: DEFAULT_ENDPOINT_PATHS });
      return;
    }

    if (message?.type === "LIST_MODELS") {
      const models = await listModels(normalizeConfig(message.config));
      sendResponse({ ok: true, models });
      return;
    }

    if (message?.type === "TEST_PROXY") {
      const result = await testProxyConnection(normalizeConfig(message.config));
      sendResponse({ ok: true, result });
      return;
    }

    if (message?.type === "TEST_MODEL") {
      const result = await testModelConnection(normalizeConfig(message.config));
      sendResponse({ ok: true, result });
      return;
    }

    if (message?.type === "ANALYZE_QUESTIONS") {
      const config = await getStoredConfig();
      const result = await analyzeQuestions(config, message.questions || []);
      sendResponse({ ok: true, result, outputMode: config.outputMode });
      return;
    }

    if (message?.type === "TRANSLATE_QUESTIONS") {
      const config = await getStoredConfig();
      const result = await translateQuestions(config, message.questions || [], message.targetLanguage);
      sendResponse({ ok: true, result });
      return;
    }

    if (message?.type === "CHAT_WITH_CONTEXT") {
      const storedConfig = await getStoredConfig();
      const config = {
        ...storedConfig,
        chatLanguage: normalizeChatLanguage(message.chatLanguage || storedConfig.chatLanguage)
      };
      const result = await chatWithContext(config, message.messages || []);
      sendResponse({ ok: true, result });
      return;
    }

    sendResponse({ ok: false, error: "Unknown message type." });
  })().catch((error) => {
    sendResponse({ ok: false, error: error?.message || String(error) });
  });

  return true;
});

async function createContextMenus() {
  if (!chrome.contextMenus?.create) {
    return;
  }

  const config = await getStoredConfig().catch(() => DEFAULT_CONFIG);
  const labels = CONTEXT_MENU_I18N[config.uiLanguage] || CONTEXT_MENU_I18N[DEFAULT_CONFIG.uiLanguage];

  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: CONTEXT_MENU_OPEN_PANEL,
      title: labels.openPanel,
      contexts: ["page", "selection", "link", "editable", "image", "video", "audio", "frame"],
      documentUrlPatterns: ["http://*/*", "https://*/*", "file:///*"]
    });
    chrome.contextMenus.create({
      id: CONTEXT_MENU_SEND_TO_CHAT,
      title: labels.sendToChat,
      contexts: ["selection"],
      documentUrlPatterns: ["http://*/*", "https://*/*", "file:///*"]
    });
  });
}

async function openStudyPanelInTab(tab) {
  await sendPanelMessage(tab, { type: "OPEN_STUDY_PANEL" });
}

async function openStudyChatInTab(tab, selectedText) {
  await sendPanelMessage(tab, {
    type: "OPEN_STUDY_CHAT",
    selectedText
  });
}

async function sendPanelMessage(tab, message) {
  if (!tab?.id || isRestrictedUrl(tab.url || "")) {
    return;
  }

  try {
    await chrome.tabs.sendMessage(tab.id, message);
  } catch {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["config-crypto.js", "content.js"]
    });
    await chrome.tabs.sendMessage(tab.id, message);
  }
}

function isRestrictedUrl(url) {
  return /^(chrome|edge|about|devtools):/i.test(url || "");
}

async function getStoredConfig() {
  const stored = await chrome.storage.local.get("studyHelperConfig");
  const rawConfig = stored.studyHelperConfig || {};
  const config = StudyHelperSecret.decryptConfig(rawConfig);
  if (StudyHelperSecret.needsSecretMigration(rawConfig)) {
    await chrome.storage.local.set({ studyHelperConfig: StudyHelperSecret.encryptConfig(config) });
  }
  return normalizeConfig(config);
}

function normalizeConfig(config) {
  // Normalize once here so provider calls, tests, and page analysis share the same rules.
  const merged = { ...DEFAULT_CONFIG, ...StudyHelperSecret.decryptConfig(config) };
  const provider = normalizeProvider(merged.provider);
  const providerDefault = DEFAULT_BASE_URLS[provider] ?? DEFAULT_BASE_URLS.openai;
  const model = (merged.customModel || merged.model || "").trim();
  const outputMode = normalizeOutputMode(merged.outputMode);
  return {
    ...merged,
    provider,
    baseUrl: stripTrailingSlash(merged.baseUrl || providerDefault),
    endpointPath: normalizeEndpointPath(merged.endpointPath, provider),
    proxyUrl: (merged.proxyUrl || "").trim(),
    apiKey: (merged.apiKey || "").trim(),
    model,
    outputMode,
    textScale: clampNumber(merged.textScale, 85, 130, DEFAULT_CONFIG.textScale),
    theme: ["light", "dark"].includes(merged.theme) ? merged.theme : DEFAULT_CONFIG.theme,
    uiLanguage: ["zh-CN", "zh-TW", "en-US"].includes(merged.uiLanguage) ? merged.uiLanguage : DEFAULT_CONFIG.uiLanguage,
    chatLanguage: normalizeChatLanguage(merged.chatLanguage),
    floatingLauncher: merged.floatingLauncher !== false,
    backgroundAutoFlow: merged.backgroundAutoFlow === true,
    analyzeShortcut: normalizeShortcut(merged.analyzeShortcut),
    stopShortcut: normalizeShortcut(merged.stopShortcut)
  };
}

function normalizeProvider(value) {
  return ["openai", "gemini", "anthropic"].includes(value) ? value : DEFAULT_CONFIG.provider;
}

function normalizeEndpointPath(value, provider) {
  const path = String(value || "").trim();
  if (!path) {
    return DEFAULT_ENDPOINT_PATHS[provider] || DEFAULT_ENDPOINT_PATHS.openai;
  }
  return path.startsWith("/") ? path : `/${path}`;
}

function normalizeOutputMode(value) {
  if (value === "fillCueNext") {
    return "fill";
  }
  return ["review", "fill", "autoNext"].includes(value) ? value : DEFAULT_CONFIG.outputMode;
}

function normalizeChatLanguage(value) {
  return ["follow", "zh-CN", "zh-TW", "en-US"].includes(value) ? value : DEFAULT_CONFIG.chatLanguage;
}

function normalizeShortcut(value) {
  return String(value || "").trim();
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) {
    return fallback;
  }
  return Math.min(Math.max(number, min), max);
}

function stripTrailingSlash(value) {
  return String(value || "").replace(/\/+$/, "");
}

async function listModels(config) {
  requireConfig(config, { requireModel: false, requireApiKey: false });

  // Providers and OpenAI-compatible services expose model lists at different paths.
  const requests = buildModelListRequests(config);
  let sawSuccessfulEmptyResponse = false;
  let lastError = null;

  for (const request of requests) {
    try {
      const data = await requestJson({ config, ...request });
      const models = extractModelNames(data);
      if (models.length) {
        return models;
      }
      sawSuccessfulEmptyResponse = true;
    } catch (error) {
      lastError = error;
    }
  }

  if (sawSuccessfulEmptyResponse) {
    return [];
  }

  const tried = requests.map((request) => safeUrlPath(request.url)).join(", ");
  throw new Error(`无法拉取模型。已尝试：${tried}。${lastError?.message || ""}`.trim());
}

async function testProxyConnection(config) {
  requireConfig(config, { requireModel: false, requireApiKey: false });

  if (!config.proxyUrl) {
    return {
      mode: "direct",
      status: "not_required"
    };
  }

  const browserProxy = parseBrowserProxyUrl(config.proxyUrl);
  if (browserProxy) {
    await withBrowserProxy(browserProxy, async () => true);
    return {
      mode: browserProxy.scheme,
      status: "ready"
    };
  }

  const targetUrl = getConnectivityTestUrl(config);
  const result = await readFetch(
    config.proxyUrl,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: targetUrl,
        method: "GET",
        headers: {},
        body: null
      })
    },
    12000,
    "转发代理测试失败：无法连接到代理服务器"
  );

  if (!result.ok) {
    throw new Error(`代理服务器返回 HTTP ${result.status}。`);
  }

  const data = result.text ? tryParseJson(result.text) : null;
  if (data?.ok === false || data?.error) {
    const detail = data?.error?.message || data?.message || data?.error || "代理测试失败。";
    throw new Error(String(detail));
  }

  return {
    mode: "forwarding",
    targetUrl,
    status: Number(data?.status) || result.status
  };
}

async function testModelConnection(config) {
  requireConfig(config, { requireModel: true });

  const startedAt = Date.now();
  const text = await completeText(config, [
    {
      role: "system",
      content: "You are testing model connectivity. Return JSON only."
    },
    {
      role: "user",
      content: 'Return exactly this JSON shape with ok true: {"ok":true,"message":"pong"}'
    }
  ]);
  const data = parseJsonObjectFromModel(text);
  if (data?.ok !== true) {
    throw new Error("模型返回了响应，但没有通过 JSON 测试。");
  }

  return {
    model: config.model,
    elapsedMs: Date.now() - startedAt,
    message: String(data.message || "pong")
  };
}

function getConnectivityTestUrl(config) {
  if (config.baseUrl) {
    return config.baseUrl;
  }
  return DEFAULT_BASE_URLS[config.provider] || DEFAULT_BASE_URLS.openai;
}

function buildModelListRequests(config) {
  return getModelListPathCandidates(config).map((path) => {
    const url = config.provider === "gemini" && config.apiKey
      ? appendQueryParam(`${config.baseUrl}${path}`, "key", config.apiKey)
      : `${config.baseUrl}${path}`;
    return {
      url,
      method: "GET",
      headers: getModelListHeaders(config)
    };
  });
}

function getModelListHeaders(config) {
  if (config.provider === "anthropic") {
    return {
      ...(config.apiKey ? { "x-api-key": config.apiKey } : {}),
      "anthropic-version": "2023-06-01"
    };
  }

  if (config.provider === "openai") {
    return config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {};
  }

  return {};
}

function getModelListPathCandidates(config) {
  const protocolPaths = {
    openai: ["/models", "/v1/models", "/model", "/v1/model", "/api/tags", "/api/models"],
    gemini: ["/models", "/v1beta/models", "/v1/models", "/model", "/v1beta/model", "/v1/model"],
    anthropic: ["/models", "/v1/models", "/model", "/v1/model"]
  };

  return uniqueStrings([
    ...inferModelPathsFromEndpoint(config.endpointPath),
    ...(protocolPaths[config.provider] || protocolPaths.openai)
  ]);
}

function inferModelPathsFromEndpoint(endpointPath) {
  // If the user entered a custom endpoint, try nearby /models paths before fallbacks.
  const segments = String(endpointPath || "")
    .split("/")
    .filter(Boolean)
    .map((segment) => segment.split(":")[0]);
  const paths = [];
  const maxPrefixLength = Math.min(3, Math.max(0, segments.length - 1));

  for (let length = maxPrefixLength; length >= 1; length -= 1) {
    const prefixSegments = segments.slice(0, length);
    const last = prefixSegments[prefixSegments.length - 1]?.toLowerCase();
    if (!/^v\d+(?:beta)?$/.test(last) && last !== "api") {
      continue;
    }
    const prefix = `/${prefixSegments.join("/")}`;
    paths.push(`${prefix}/models`, `${prefix}/model`);
  }

  return paths;
}

function extractModelNames(data) {
  // Support common direct, wrapped, and forwarding-proxy response shapes.
  const candidates = [
    data,
    data?.data,
    data?.data?.data,
    data?.data?.models,
    data?.models,
    data?.body?.data,
    data?.body?.data?.data,
    data?.body?.data?.models,
    data?.body?.models,
    data?.result?.data,
    data?.result?.data?.data,
    data?.result?.data?.models,
    data?.result?.models
  ];
  const names = [];

  for (const candidate of candidates) {
    if (!Array.isArray(candidate)) {
      continue;
    }
    for (const item of candidate) {
      const name = extractModelName(item);
      if (name) {
        names.push(name.replace(/^models\//, ""));
      }
    }
  }

  return uniqueStrings(names);
}

function extractModelName(item) {
  if (typeof item === "string") {
    return item;
  }
  if (!item || typeof item !== "object") {
    return "";
  }
  return String(item.id || item.name || item.model || item.displayName || "").trim();
}

function uniqueStrings(values) {
  return [...new Set(values.map((value) => String(value || "").trim()).filter(Boolean))];
}

function safeUrlPath(url) {
  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search ? "?..." : ""}`;
  } catch {
    return url;
  }
}

async function analyzeQuestions(config, questions) {
  requireConfig(config, { requireModel: true });

  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error("没有识别到题目。请确认页面里有可见的题目控件。");
  }

  // Keep the prompt small and selector-free; the content script owns DOM details.
  const compactQuestions = questions.map((question) => ({
    id: question.id,
    type: question.type,
    prompt: question.prompt,
    options: (question.options || []).map((option, index) => ({
      index,
      label: option.label
    }))
  }));

  const userPrompt = [
    "Analyze the following webpage questions.",
    "Return strict JSON only, with this shape:",
    '{"answers":[{"questionId":"q1","optionIndexes":[0],"textAnswer":"","explanation":"short explanation","confidence":0.82}]}',
    "Rules:",
    "- For single-choice/select questions, choose exactly one option index when possible.",
    "- For multiple-choice questions, choose all correct option indexes.",
    "- For text and essay questions, put the drafted response in textAnswer.",
    "- For reflective or open-ended questions, draft a concise first-person study response when appropriate.",
    "- If uncertain, keep the answer empty, explain why, and use low confidence.",
    "- Do not include markdown fences.",
    "",
    JSON.stringify({ questions: compactQuestions }, null, 2)
  ].join("\n");

  const text = await completeText(config, [
    { role: "system", content: config.systemPrompt },
    { role: "user", content: userPrompt }
  ]);

  return parseModelJson(text);
}

async function translateQuestions(config, questions, targetLanguage) {
  requireConfig(config, { requireModel: true });

  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error("没有可翻译的题目。");
  }

  const target = getTranslationTarget(targetLanguage);
  const compactQuestions = questions.map((question) => ({
    id: question.id,
    prompt: question.prompt,
    options: (question.options || []).map((option, index) => ({
      index: Number.isInteger(Number(option.index)) ? Number(option.index) : index,
      label: option.label || ""
    })),
    answer: question.answerText || "",
    explanation: question.explanation || ""
  }));

  const userPrompt = [
    `Translate the following study content into ${target.name}.`,
    "Return strict JSON only, with this shape:",
    '{"translations":[{"questionId":"q1","prompt":"translated question","options":[{"index":0,"label":"translated option"}],"answer":"translated answer","explanation":"translated explanation"}]}',
    "Rules:",
    "- Translate question prompts, every option label, answer text, and explanation text.",
    "- Preserve every questionId exactly.",
    "- Preserve every option index exactly and return the full option list for each question.",
    "- Do not add new answers or explanations. Translate only the answer and explanation text provided.",
    "- If answer or explanation is empty, return an empty string for that field.",
    "- If a question has no options, return an empty options array.",
    "- Keep math, chemical formulas, units, citations, and proper nouns accurate.",
    target.instruction,
    "- Do not include markdown fences.",
    "",
    JSON.stringify({ questions: compactQuestions }, null, 2)
  ].join("\n");

  const text = await completeText(config, [
    { role: "system", content: "You are a precise study-material translator. Return JSON only." },
    { role: "user", content: userPrompt }
  ]);

  return parseTranslationJson(text);
}

async function chatWithContext(config, messages) {
  requireConfig(config, { requireModel: true });

  const chatMessages = normalizeChatMessages(messages);
  if (!chatMessages.length) {
    throw new Error("没有可发送的聊天内容。");
  }

  const responseLanguage = getChatResponseLanguage(config.chatLanguage, config.uiLanguage);
  const userPrompt = [
    "Answer the learner's chat message about the selected webpage study content.",
    "Return strict JSON only, with this shape:",
    '{"reply":"concise helpful answer"}',
    "Rules:",
    "- Be concise and educational.",
    responseLanguage.instruction,
    "- If the user pasted a question, explain the reasoning clearly.",
    "- If the answer is uncertain, say what is uncertain and what information is needed.",
    "- Do not include markdown fences.",
    "",
    JSON.stringify({ messages: chatMessages }, null, 2)
  ].join("\n");

  const text = await completeText(config, [
    {
      role: "system",
      content: `You are a study chat assistant. Help the learner reason through selected webpage material. Reply in ${responseLanguage.name}.`
    },
    { role: "user", content: userPrompt }
  ]);

  return parseChatJson(text);
}

function getChatResponseLanguage(chatLanguage, uiLanguage) {
  const language = normalizeChatLanguage(chatLanguage) === "follow"
    ? (["zh-CN", "zh-TW", "en-US"].includes(uiLanguage) ? uiLanguage : DEFAULT_CONFIG.uiLanguage)
    : normalizeChatLanguage(chatLanguage);

  if (language === "zh-TW") {
    return {
      name: "Traditional Chinese (繁體中文)",
      instruction: "- Reply in Traditional Chinese (繁體中文)."
    };
  }
  if (language === "en-US") {
    return {
      name: "English",
      instruction: "- Reply in clear natural English."
    };
  }
  return {
    name: "Simplified Chinese (简体中文)",
    instruction: "- Reply in Simplified Chinese (简体中文)."
  };
}

function normalizeChatMessages(messages) {
  // Bound chat history so context-menu chats stay quick and predictable.
  return (Array.isArray(messages) ? messages : [])
    .slice(-10)
    .map((message) => ({
      role: message?.role === "assistant" ? "assistant" : "user",
      content: String(message?.content || "").trim().slice(0, 6000)
    }))
    .filter((message) => message.content);
}

function getTranslationTarget(language) {
  if (language === "zh-TW") {
    return {
      name: "Traditional Chinese (繁體中文)",
      instruction: "- Use Traditional Chinese characters and natural Traditional Chinese wording."
    };
  }
  if (language === "zh-CN") {
    return {
      name: "Simplified Chinese (简体中文)",
      instruction: "- Use Simplified Chinese characters and natural Mainland Chinese wording."
    };
  }
  return {
    name: "English",
    instruction: "- Use clear natural English."
  };
}

function requireConfig(config, { requireModel, requireApiKey = true }) {
  if (requireApiKey && !config.apiKey) {
    throw new Error("请先在插件设置里填写 API Key。");
  }
  if (!config.baseUrl) {
    throw new Error("请先填写 API 地址。");
  }
  if (requireModel && !config.model) {
    throw new Error("请先选择或填写模型名称。");
  }
}

async function completeText(config, messages) {
  // Dispatch by protocol while keeping the higher-level prompt code provider-neutral.
  if (config.provider === "gemini") {
    return completeGemini(config, messages);
  }

  if (config.provider === "anthropic") {
    return completeAnthropic(config, messages);
  }

  return completeOpenAICompatible(config, messages);
}

async function completeOpenAICompatible(config, messages) {
  const url = buildEndpointUrl(config);
  const body = {
    model: config.model,
    messages,
    temperature: 0.2,
    response_format: { type: "json_object" }
  };

  let data;
  try {
    data = await requestJson({
      config,
      url,
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json"
      },
      body
    });
  } catch (error) {
    if (!String(error?.message || "").includes("response_format")) {
      throw error;
    }
    delete body.response_format;
    data = await requestJson({
      config,
      url,
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json"
      },
      body
    });
  }

  return data.choices?.[0]?.message?.content || "";
}

async function completeGemini(config, messages) {
  const url = appendQueryParam(buildEndpointUrl(config), "key", config.apiKey);
  const text = messages.map((message) => `${message.role.toUpperCase()}:\n${message.content}`).join("\n\n");
  const data = await requestJson({
    config,
    url,
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: {
      contents: [{ role: "user", parts: [{ text }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    }
  });

  return (data.candidates?.[0]?.content?.parts || []).map((part) => part.text || "").join("");
}

async function completeAnthropic(config, messages) {
  const system = messages.find((message) => message.role === "system")?.content || "";
  const anthropicMessages = messages
    .filter((message) => message.role !== "system")
    .map((message) => ({ role: message.role === "assistant" ? "assistant" : "user", content: message.content }));

  const data = await requestJson({
    config,
    url: buildEndpointUrl(config),
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": config.apiKey,
      "anthropic-version": "2023-06-01"
    },
    body: {
      model: config.model,
      max_tokens: 1600,
      temperature: 0.2,
      system,
      messages: anthropicMessages
    }
  });

  return (data.content || []).map((part) => part.text || "").join("");
}

function buildEndpointUrl(config) {
  const path = normalizeEndpointPath(config.endpointPath, config.provider)
    .replace(/\{model\}/g, encodeURIComponent(config.model || ""));
  return `${config.baseUrl}${path}`;
}

function appendQueryParam(url, key, value) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
}

async function requestJson({ config, url, method, headers, body }) {
  // proxyUrl can be either a browser-level SOCKS URL or a JSON forwarding endpoint.
  const browserProxy = parseBrowserProxyUrl(config.proxyUrl);
  const usingForwardingProxy = config.proxyUrl && !browserProxy;
  const request = {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  };
  const result = browserProxy
    ? await withBrowserProxy(browserProxy, () => readFetch(url, request, 45000, `API 请求失败：无法通过 ${safeUrlForMessage(config.proxyUrl)} 访问模型端点`))
    : usingForwardingProxy
      ? await readFetch(config.proxyUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url, method, headers, body })
        }, 45000, "转发代理请求失败：无法连接到代理服务器")
      : await readFetch(url, request, 45000, "API 请求失败");

  const text = result.text;
  let data = text ? tryParseJson(text) : {};

  if (usingForwardingProxy && data && data.body !== undefined) {
    if (Number(data.status) >= 400) {
      const detail = data.body?.error?.message || data.body?.message || `HTTP ${data.status}`;
      throw new Error(detail);
    }
    data = typeof data.body === "string" ? tryParseJson(data.body) : data.body;
  }

  if (!result.ok) {
    const detail = data?.error?.message || data?.message || text || `HTTP ${result.status}`;
    throw new Error(detail);
  }

  return data;
}

async function readFetch(url, init, timeoutMs = 45000, context = "请求失败") {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal
    });
    return {
      ok: response.ok,
      status: response.status,
      text: await response.text()
    };
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error(`${context}：请求超时，请检查网络、代理或 API 地址。目标：${safeUrlForMessage(url)}`);
    }
    throw createNetworkError(error, url, context);
  } finally {
    clearTimeout(timeout);
  }
}

function createNetworkError(error, url, context) {
  const original = error?.message || String(error);
  if (/Failed to fetch|NetworkError|Load failed|fetch/i.test(original)) {
    return new Error(
      `${context}：无法连接到 ${safeUrlForMessage(url)}。请检查地址、端口、服务是否运行、防火墙，以及 SOCKS/转发代理是否能访问该地址。`
    );
  }
  return error instanceof Error ? error : new Error(original);
}

function safeUrlForMessage(value) {
  try {
    const parsed = new URL(value);
    return `${parsed.protocol}//${parsed.host}${parsed.pathname}`.replace(/\/$/, "");
  } catch {
    return String(value || "");
  }
}

function parseBrowserProxyUrl(value) {
  // Only SOCKS URLs use chrome.proxy; other URLs are treated as forwarding services.
  if (!value || !/^socks[45]:\/\//i.test(value)) {
    return null;
  }

  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error("SOCKS 代理地址格式不正确，请使用 socks5://127.0.0.1:1080。");
  }

  const scheme = parsed.protocol.replace(":", "").toLowerCase();
  if (!["socks4", "socks5"].includes(scheme)) {
    return null;
  }

  if (parsed.username || parsed.password) {
    throw new Error("暂不支持带用户名密码的 SOCKS 代理地址。请使用 socks5://host:port。");
  }

  const host = parsed.hostname.replace(/^\[|\]$/g, "");
  const port = Number(parsed.port || 1080);
  if (!host || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SOCKS 代理地址格式不正确，请使用 socks5://127.0.0.1:1080。");
  }

  return { scheme, host, port };
}

function withBrowserProxy(proxyServer, operation) {
  // Queue operations so one request cannot restore another request's proxy setting.
  const previous = browserProxyQueue.catch(() => {});
  const current = previous.then(() => withBrowserProxyLocked(proxyServer, operation));
  browserProxyQueue = current.catch(() => {});
  return current;
}

async function withBrowserProxyLocked(proxyServer, operation) {
  if (!chrome.proxy?.settings) {
    throw new Error("当前扩展没有 proxy 权限，无法使用 socks5:// 代理。请重新加载扩展。");
  }

  const previous = await chromeProxyGet();
  if (previous.levelOfControl === "not_controllable") {
    throw new Error("Chrome 代理设置当前不可控，无法使用 socks5:// 代理。");
  }

  const proxyConfig = {
    mode: "fixed_servers",
    rules: {
      singleProxy: {
        scheme: proxyServer.scheme,
        host: proxyServer.host,
        port: proxyServer.port
      },
      bypassList: ["<local>"]
    }
  };

  await chromeProxySet(proxyConfig);
  try {
    return await operation();
  } finally {
    await restoreChromeProxy(previous.value);
  }
}

function chromeProxyGet() {
  return new Promise((resolve, reject) => {
    chrome.proxy.settings.get({ incognito: false }, (details) => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve(details || {});
    });
  });
}

function chromeProxySet(value) {
  return new Promise((resolve, reject) => {
    chrome.proxy.settings.set({ value, scope: "regular" }, () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve();
    });
  });
}

function chromeProxyClear() {
  return new Promise((resolve, reject) => {
    chrome.proxy.settings.clear({ scope: "regular" }, () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve();
    });
  });
}

async function restoreChromeProxy(previousValue) {
  try {
    if (previousValue) {
      await chromeProxySet(previousValue);
    } else {
      await chromeProxyClear();
    }
  } catch (error) {
    console.warn("Failed to restore Chrome proxy settings:", error);
  }
}

function parseModelJson(text) {
  return normalizeAnswers(parseJsonObjectFromModel(text));
}

function parseTranslationJson(text) {
  return normalizeTranslations(parseJsonObjectFromModel(text));
}

function parseChatJson(text) {
  const data = parseJsonObjectFromModel(text);
  return {
    reply: String(data?.reply || data?.answer || data?.message || "")
  };
}

function parseJsonObjectFromModel(text) {
  // Models sometimes wrap JSON in fences or prose; recover the first object if needed.
  const cleaned = String(text || "")
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/i, "")
    .trim();

  const direct = tryParseJson(cleaned);
  if (direct) {
    return direct;
  }

  const match = cleaned.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error("模型没有返回可解析的 JSON。");
  }

  return tryParseJson(match[0]);
}

function normalizeAnswers(data) {
  // Validate the model response into the shape expected by the content script.
  const answers = Array.isArray(data?.answers) ? data.answers : [];
  return {
    answers: answers.map((answer) => ({
      questionId: String(answer.questionId || ""),
      optionIndexes: Array.isArray(answer.optionIndexes)
        ? answer.optionIndexes.map((index) => Number(index)).filter(Number.isInteger)
        : [],
      textAnswer: String(answer.textAnswer || ""),
      explanation: String(answer.explanation || ""),
      confidence: Number.isFinite(Number(answer.confidence)) ? Number(answer.confidence) : 0
    }))
  };
}

function normalizeTranslations(data) {
  const translations = Array.isArray(data?.translations) ? data.translations : [];
  return {
    translations: translations
      .map((translation) => ({
        questionId: String(translation.questionId || translation.id || ""),
        prompt: String(translation.prompt || translation.translatedPrompt || ""),
        options: normalizeTranslatedOptions(translation.options || translation.translatedOptions || []),
        answer: String(translation.answer || translation.answerText || translatedText(translation.translatedAnswer) || ""),
        explanation: String(translation.explanation || translation.translatedExplanation || "")
      }))
      .filter((translation) => translation.questionId)
  };
}

function normalizeTranslatedOptions(options) {
  if (!Array.isArray(options)) {
    return [];
  }
  return options
    .map((option, index) => {
      if (typeof option === "string") {
        return { index, label: option };
      }
      return {
        index: Number.isInteger(Number(option?.index)) ? Number(option.index) : index,
        label: String(option?.label || option?.text || option?.translatedLabel || "")
      };
    })
    .filter((option) => option.label);
}

function translatedText(value) {
  return value == null ? "" : String(value);
}

function tryParseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
