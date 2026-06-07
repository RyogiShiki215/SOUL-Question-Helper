<div align="center">

# SOUL Question Helper

**SOUL-style quiz helper for Chrome MV3**

SOUL / Moodle focused · bring your own AI key · OpenAI / Gemini / Anthropic compatible

[![Chrome MV3](https://img.shields.io/badge/Chrome-MV3-4285F4?logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/)
[![Storage](https://img.shields.io/badge/Storage-chrome.storage.local-64748B)](https://developer.chrome.com/docs/extensions/reference/api/storage)
[![Providers](https://img.shields.io/badge/AI-OpenAI%20%7C%20Gemini%20%7C%20Anthropic-111827)](#features)
[![License](https://img.shields.io/badge/License-GPLv3-green.svg)](LICENSE)

[简体中文](#简体中文) · [繁體中文](#繁體中文) · [English](#english)

Author: **Ha.**

</div>

---

## 简体中文

### 这是什么

SOUL Question Helper 是一个 Chrome MV3 学习辅助扩展，主要面向 **SOUL / Moodle 这类标准 quiz 页面**。它会尽量读取页面中的题目、选项和可填写控件，调用你自己配置的大模型生成答案草稿、简短解释，并让你选择查看、填入、翻译或继续追问。

重要说明：它不是通用网页答题器。SOUL / Moodle 类题目页面支持最稳定，其他网页只做 best-effort 识别，不保证能正确抓题、分析或填入。

### 功能亮点

| 模块 | 功能 |
| --- | --- |
| 题目识别 | 支持单选、多选、下拉选择、文本填空、essay / TinyMCE 等 Moodle 常见控件 |
| 答案辅助 | 可先查看答案和解释，也可分析后直接填入 |
| 自动流程 | 支持填入并自动下一页，并尽量避开 Finish / Submit all 等最终提交按钮 |
| 背景执行 | 面板关闭后可继续已有的自动下一页流程；状态会保存到 `chrome.storage.local` |
| 快捷键 | 可自定义「分析页面快捷键」和「终止动作快捷键」 |
| 终止动作 | 可停止当前分析、翻译、聊天回复等待和已排队的自动下一页 |
| 右键菜单 | 可右键打开面板，也可把选中文本发送到聊天框 |
| 聊天面板 | 支持多轮提问、选中文本带入、回复语言选择、单条重新回复 |
| 翻译 | 中文简体 / 中文繁体模式下可翻译题目、答案和解释 |
| 模型协议 | 支持 OpenAI、Gemini、Anthropic 协议 |
| 自定义端点 | 支持 Base URL + 可选端点路径，兼容 OpenAI-like 服务 |
| 模型管理 | 可拉取模型列表、自定义模型，并测试当前模型连通性 |
| 代理转发 | 支持可选转发 URL 或 `socks5://127.0.0.1:1080` 形式提示，并可测试连通性 |
| 本地配置 | 使用 `chrome.storage.local` 保存设置；API Key 使用本地可逆混淆保存 |
| 设置体验 | 支持简体中文、繁体中文、英文、白天/黑夜主题、文字大小、浮动按钮开关 |
| 未保存提示 | popup 和设置页都会在有未保存修改时显示常驻提示 |
| 配置文件 | 支持导出 / 导入配置；导出时默认不包含 API Key |

### 安装

1. 打开 Chrome：`chrome://extensions/`
2. 开启右上角的「开发者模式」。
3. 点击「加载已解压的扩展程序」。
4. 选择 `study-helper-extension` 文件夹。

如果要在本地 `.html` 文件上测试，请在扩展详情里开启「允许访问文件网址」。

### 基本使用

1. 在右上角 popup 或设置页选择协议：OpenAI / Gemini / Anthropic。
2. 填入 API Key、Base URL、模型；端点路径可留空使用协议默认值。
3. 在 SOUL 或类似 quiz 页面打开面板。
4. 点击「分析页面」，或使用你设置的分析快捷键。
5. 根据需要查看答案、填入控件、翻译内容、进入聊天，或启动自动下一页。

### 常用设置

| 设置 | 说明 |
| --- | --- |
| 协议 | OpenAI / Gemini / Anthropic |
| 地址 | 模型服务 Base URL |
| 端点路径 | 可选；留空则使用当前协议默认路径 |
| 代理转发 / SOCKS URL | 可选，例如 `socks5://127.0.0.1:1080` |
| 模型 | 可从服务拉取，也可手动输入自定义模型 |
| 默认动作 | 先看答案、分析后填入、填入并自动下一页 |
| 背景执行 | 允许关闭面板后继续已有自动下一页流程 |
| 分析页面快捷键 | 在网页中触发分析；开启背景执行时不会强制打开面板 |
| 终止动作快捷键 | 停止当前动作和自动下一页流程 |
| 回复语言 | 聊天回复可跟随 UI 或指定简体中文 / 繁体中文 / 英文 |
| 浮动按钮 | 显示或隐藏吸附边缘的启动按钮 |

### 代理转发格式

配置转发 URL 时，扩展会把模型请求包装后发送给你的代理服务：

```json
{
  "url": "https://api.example.com/v1/chat/completions",
  "method": "POST",
  "headers": {
    "Authorization": "Bearer ...",
    "Content-Type": "application/json"
  },
  "body": {}
}
```

代理服务可以直接返回模型原始响应，也可以包一层：

```json
{
  "body": {}
}
```

### 权限说明

| 权限 | 用途 |
| --- | --- |
| `<all_urls>` / content scripts | 用于在 SOUL、Moodle、本地 HTML 和其他用户主动打开的题目页面中注入面板并读取可见题目控件 |
| `activeTab` / `scripting` | 用于用户点击扩展、右键菜单或打开面板时，将内容脚本注入当前页面 |
| `storage` | 用于在 `chrome.storage.local` 保存模型、端点、语言、主题、快捷键和背景执行状态 |
| `contextMenus` | 用于右键打开面板，以及把选中文本发送到聊天框 |
| `proxy` | 仅在用户配置 `socks5://...` 代理时使用，用于临时设置 Chrome 代理完成模型请求 |

这些权限用于本地学习辅助工作流。扩展不会自动提交最终测验，也不会默认导出 API Key。

### 范围和限制

- 主要适用于 SOUL / Moodle 这类标准 quiz 页面。
- 其他网页取决于 DOM 结构，不保证识别正确。
- 扩展会尝试避免最终提交动作，但仍建议人工确认。
- 大模型输出应作为学习草稿，不应替代你的判断。
- API Key 的本地混淆是可逆保护，不等同于系统级密钥保险箱。

---

## 繁體中文

### 這是什麼

SOUL Question Helper 是一個 Chrome MV3 學習輔助擴充功能，主要面向 **SOUL / Moodle 這類標準 quiz 頁面**。它會盡量讀取頁面中的題目、選項和可填寫控制項，呼叫你自己設定的大模型產生答案草稿、簡短解釋，並讓你選擇查看、填入、翻譯或繼續追問。

重要說明：它不是通用網頁答題器。SOUL / Moodle 類題目頁面支援最穩定，其他網頁只做 best-effort 辨識，不保證能正確抓題、分析或填入。

### 功能亮點

| 模組 | 功能 |
| --- | --- |
| 題目辨識 | 支援單選、多選、下拉選擇、文字填空、essay / TinyMCE 等 Moodle 常見控制項 |
| 答案輔助 | 可先查看答案和解釋，也可分析後直接填入 |
| 自動流程 | 支援填入並自動下一頁，並盡量避開 Finish / Submit all 等最終提交按鈕 |
| 背景執行 | 面板關閉後可繼續既有的自動下一頁流程；狀態會儲存到 `chrome.storage.local` |
| 快捷鍵 | 可自訂「分析頁面快捷鍵」和「終止動作快捷鍵」 |
| 終止動作 | 可停止目前分析、翻譯、聊天回覆等待和已排程的自動下一頁 |
| 右鍵選單 | 可右鍵開啟面板，也可把選取文字送到聊天框 |
| 聊天面板 | 支援多輪提問、選取文字帶入、回覆語言選擇、單則重新回覆 |
| 翻譯 | 中文簡體 / 中文繁體模式下可翻譯題目、答案和解釋 |
| 模型協議 | 支援 OpenAI、Gemini、Anthropic 協議 |
| 自訂端點 | 支援 Base URL + 可選端點路徑，兼容 OpenAI-like 服務 |
| 模型管理 | 可拉取模型列表、自訂模型，並測試目前模型連通性 |
| 代理轉發 | 支援可選轉發 URL 或 `socks5://127.0.0.1:1080` 形式提示，並可測試連通性 |
| 本機設定 | 使用 `chrome.storage.local` 儲存設定；API Key 使用本機可逆混淆儲存 |
| 設定體驗 | 支援簡體中文、繁體中文、英文、白天/黑夜主題、文字大小、浮動按鈕開關 |
| 未儲存提示 | popup 和設定頁都會在有未儲存修改時顯示常駐提示 |
| 設定檔 | 支援匯出 / 匯入設定；匯出時預設不包含 API Key |

### 安裝

1. 打開 Chrome：`chrome://extensions/`
2. 開啟右上角的「開發人員模式」。
3. 點擊「載入未封裝項目」。
4. 選擇 `study-helper-extension` 資料夾。

如果要在本機 `.html` 檔案上測試，請在擴充功能詳細資料中開啟「允許存取檔案網址」。

### 基本使用

1. 在右上角 popup 或設定頁選擇協議：OpenAI / Gemini / Anthropic。
2. 填入 API Key、Base URL、模型；端點路徑可留空使用協議預設值。
3. 在 SOUL 或類似 quiz 頁面開啟面板。
4. 點擊「分析頁面」，或使用你設定的分析快捷鍵。
5. 依需要查看答案、填入控制項、翻譯內容、進入聊天，或啟動自動下一頁。

### 常用設定

| 設定 | 說明 |
| --- | --- |
| 協議 | OpenAI / Gemini / Anthropic |
| 地址 | 模型服務 Base URL |
| 端點路徑 | 可選；留空則使用目前協議預設路徑 |
| 代理轉發 / SOCKS URL | 可選，例如 `socks5://127.0.0.1:1080` |
| 模型 | 可從服務拉取，也可手動輸入自訂模型 |
| 預設動作 | 先看答案、分析後填入、填入並自動下一頁 |
| 背景執行 | 允許關閉面板後繼續既有自動下一頁流程 |
| 分析頁面快捷鍵 | 在網頁中觸發分析；開啟背景執行時不會強制打開面板 |
| 終止動作快捷鍵 | 停止目前動作和自動下一頁流程 |
| 回覆語言 | 聊天回覆可跟隨 UI 或指定簡體中文 / 繁體中文 / 英文 |
| 浮動按鈕 | 顯示或隱藏吸附邊緣的啟動按鈕 |

### 代理轉發格式

配置轉發 URL 時，擴充功能會把模型請求包裝後送給你的代理服務：

```json
{
  "url": "https://api.example.com/v1/chat/completions",
  "method": "POST",
  "headers": {
    "Authorization": "Bearer ...",
    "Content-Type": "application/json"
  },
  "body": {}
}
```

代理服務可以直接返回模型原始回應，也可以包一層：

```json
{
  "body": {}
}
```

### 權限說明

| 權限 | 用途 |
| --- | --- |
| `<all_urls>` / content scripts | 用於在 SOUL、Moodle、本機 HTML 和其他使用者主動開啟的題目頁面中注入面板並讀取可見題目控制項 |
| `activeTab` / `scripting` | 用於使用者點擊擴充功能、右鍵選單或開啟面板時，將內容腳本注入目前頁面 |
| `storage` | 用於在 `chrome.storage.local` 儲存模型、端點、語言、主題、快捷鍵和背景執行狀態 |
| `contextMenus` | 用於右鍵開啟面板，以及把選取文字送到聊天框 |
| `proxy` | 僅在使用者設定 `socks5://...` 代理時使用，用於暫時設定 Chrome 代理完成模型請求 |

這些權限用於本機學習輔助流程。擴充功能不會自動提交最終測驗，也不會預設匯出 API Key。

### 範圍和限制

- 主要適用於 SOUL / Moodle 這類標準 quiz 頁面。
- 其他網頁取決於 DOM 結構，不保證辨識正確。
- 擴充功能會嘗試避免最終提交動作，但仍建議人工確認。
- 大模型輸出應作為學習草稿，不應取代你的判斷。
- API Key 的本機混淆是可逆保護，不等同於系統級密鑰保險箱。

---

## English

### What It Is

SOUL Question Helper is a Chrome MV3 study-assistant extension built mainly for **SOUL / Moodle-style quiz pages**. It tries to read questions, options, and fillable controls from the page, calls your configured AI provider, and returns draft answers with short explanations.

Important note: this is not a universal webpage solver. SOUL / Moodle-like quiz pages are the primary target. Other webpages are handled on a best-effort basis and are not guaranteed to work.

### Features

| Area | Capability |
| --- | --- |
| Question detection | Attempts to detect single choice, multiple choice, selects, text inputs, Moodle essay, and TinyMCE fields |
| Answer assistance | Review answers and explanations first, or fill controls after analysis |
| Auto flow | Optionally fill and move to the next page while avoiding final-submit buttons |
| Background run | Keeps an existing auto-next flow running after the panel closes; stored in `chrome.storage.local` |
| Shortcuts | Custom shortcuts for analyzing the page and stopping the current action |
| Stop action | Stops analysis, translation, chat reply waits, and queued auto-next work |
| Context menus | Open the panel from right-click, or send selected text into chat |
| Chat panel | Multi-turn chat, selected-text context, reply language selection, per-message regeneration |
| Translation | Translate questions, answers, and explanations in Simplified or Traditional Chinese modes |
| Model protocols | Supports OpenAI, Gemini, and Anthropic |
| Custom endpoints | Supports Base URL + optional endpoint path for OpenAI-like services |
| Model management | Fetch models, enter custom models, and test the current model |
| Proxy forwarding | Optional forwarding URL or `socks5://127.0.0.1:1080` hint, with connectivity testing |
| Local config | Settings are stored in `chrome.storage.local`; API keys use reversible local obfuscation |
| UI preferences | Simplified Chinese, Traditional Chinese, English, light / dark theme, text size, floating launcher toggle |
| Unsaved warnings | Popup and settings page show persistent warnings when changes are not saved |
| Config files | Export and import config files; API keys are excluded by default |

### Installation

1. Open Chrome: `chrome://extensions/`
2. Enable Developer mode.
3. Click Load unpacked.
4. Select the `study-helper-extension` directory.

To test saved local `.html` files, enable Allow access to file URLs in the extension details page.

### Basic Flow

1. Open the popup or options page and choose a protocol: OpenAI / Gemini / Anthropic.
2. Enter your API key, base URL, and model. The endpoint path can stay blank to use the protocol default.
3. Open the panel on a SOUL or SOUL-like quiz page.
4. Click Analyze Page, or press your configured analyze shortcut.
5. Review answers, fill controls, translate content, continue in chat, or run the auto-next flow.

### Configuration

| Setting | Description |
| --- | --- |
| Protocol | OpenAI / Gemini / Anthropic |
| Address | Model service Base URL |
| Endpoint path | Optional; blank means the current protocol default path |
| Forwarding / SOCKS URL | Optional; for example `socks5://127.0.0.1:1080` |
| Model | Fetch from provider or enter manually |
| Default action | Review first, fill after analysis, or fill and auto next page |
| Background run | Allows an existing auto-next flow to continue after the panel closes |
| Analyze page shortcut | Triggers page analysis; with background run enabled, it does not force-open the panel |
| Stop action shortcut | Stops current actions and auto-next flow |
| Reply language | Follow UI, Simplified Chinese, Traditional Chinese, or English |
| Floating button | Show or hide the edge-snapping launcher |

### Proxy Forwarding Payload

When a forwarding URL is configured, the extension sends:

```json
{
  "url": "https://api.example.com/v1/chat/completions",
  "method": "POST",
  "headers": {
    "Authorization": "Bearer ...",
    "Content-Type": "application/json"
  },
  "body": {}
}
```

The forwarding server can return the provider response directly, or wrap it as:

```json
{
  "body": {}
}
```

### Permissions

| Permission | Purpose |
| --- | --- |
| `<all_urls>` / content scripts | Injects the panel and reads visible quiz controls on SOUL, Moodle, local HTML, and other user-opened study pages |
| `activeTab` / `scripting` | Injects the content script into the current tab when the user clicks the extension, context menu, or panel entry |
| `storage` | Stores models, endpoints, language, theme, shortcuts, and background-run state in `chrome.storage.local` |
| `contextMenus` | Adds right-click actions for opening the panel and sending selected text to chat |
| `proxy` | Used only when the user configures a `socks5://...` proxy, so model requests can temporarily use Chrome proxy settings |

These permissions support the local study-helper workflow. The extension does not auto-submit final quizzes and does not export API keys by default.

### Scope And Limitations

- Built mainly for SOUL / Moodle-style quiz pages.
- Other webpages depend on their DOM structure and are not guaranteed.
- The extension tries to avoid final-submit actions, but manual review is still recommended.
- Treat generated answers as study drafts, not as a substitute for your own judgment.
- The API key obfuscation is reversible local protection, not a system-level secret vault.

---

## Project Structure

```text
study-helper-extension/
├── manifest.json        # Chrome MV3 manifest
├── background.js        # Provider calls, model tests, proxy handling, context menus
├── content.js           # Page panel, extraction, filling, chat, translation, shortcuts
├── popup.html/css/js    # Compact extension popup
├── options.html/css/js  # Full settings page
├── config-crypto.js     # Local reversible API-key obfuscation helpers
├── assets/              # Extension icons and logo assets
├── LICENSE
└── README.md
```

---

<div align="center">

**Designed for SOUL-style learning workflows. Other webpages are best-effort only.**

</div>

---

## Author And License

- Author: **Ha.**
- Copyright: **Copyright (C) 2026 Ha.**
- License: **GNU General Public License v3.0**. See [LICENSE](LICENSE).
