// Web Context Sidebar — background script (MV3, Firefox)
// Unofficial community build. It does NOT connect to Meta's servers
// and cannot let the cloud Muse control your tabs like the official
// Muse for Chrome does. It gives you Muse in a Firefox sidebar,
// plus one-click page context that you paste into muse.ai.

const MUSE_URL = "https://muse.ai";

function buildPrompt(page, question) {
  const parts = [];
  if (page.title || page.url) {
    parts.push(`About this page: ${page.title || "(no title)"} (${page.url || ""})`);
  }
  if (page.selection) {
    parts.push(`Selected text:\n"""${page.selection.slice(0, 4000)}"""`);
  }
  if (page.text && !page.selection) {
    parts.push(`Page excerpt:\n"""${page.text.slice(0, 4000)}"""`);
  }
  parts.push(question || "Summarise this page for me, and tell me what matters in it.");
  return parts.join("\n\n");
}

async function getPage(tabId) {
  try {
    const page = await browser.tabs.sendMessage(tabId, { type: "GET_PAGE" });
    return page || {};
  } catch (e) {
    // Content script can't run here (about: pages, addons.mozilla.org, PDFs, etc.)
    const tab = await browser.tabs.get(tabId);
    return { title: tab.title || "", url: tab.url || "", text: "", selection: "" };
  }
}

async function askMuse(question, includeExcerpt = true) {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab) return;
  const page = await getPage(tab.id);
  if (!includeExcerpt) page.text = "";
  const prompt = buildPrompt(page, question);

  // Save it so the sidebar can show it, and try to copy it.
  await browser.storage.local.set({ lastPrompt: prompt, lastPage: { title: page.title, url: page.url }, lastSavedAt: Date.now() });
  try {
    await navigator.clipboard.writeText(prompt);
  } catch (e) {
    // Clipboard from background is best-effort in Firefox; sidebar copy button is the fallback.
  }

  await browser.tabs.create({ url: MUSE_URL });
  try {
    await browser.notifications.create({
      type: "basic",
      title: "Web Context Sidebar",
      message: "Prompt copied — paste it into muse.ai (Ctrl+V)."
    });
  } catch (e) { /* notifications are optional */ }
}

browser.runtime.onInstalled.addListener(() => {
  browser.contextMenus.create({
    id: "ask-muse-page",
    title: "Ask muse.ai about this page",
    contexts: ["page"]
  });
  browser.contextMenus.create({
    id: "ask-muse-selection",
    title: "Ask muse.ai about this selection",
    contexts: ["selection"]
  });
  browser.contextMenus.create({
    id: "ask-muse-summarise",
    title: "Summarise this page for muse.ai",
    contexts: ["page"]
  });
});

browser.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "ask-muse-page") {
    askMuse("What is this page about? Explain it clearly and tell me what matters in it.");
  } else if (info.menuItemId === "ask-muse-selection") {
    askMuse(`Explain this selected text in simple terms: "${(info.selectionText || "").slice(0, 2000)}"`);
  } else if (info.menuItemId === "ask-muse-summarise") {
    askMuse("Summarise this page in a few short bullet points.");
  }
});

// Toolbar button toggles the sidebar (Firefox sidebarAction API).
browser.action.onClicked.addListener(() => {
  browser.sidebarAction.open().catch(() => {
    // If the sidebar can't open (e.g. no window), fall back to muse.ai in a tab.
    browser.tabs.create({ url: MUSE_URL });
  });
});

// Messages from the sidebar.
browser.runtime.onMessage.addListener((msg) => {
  if (msg && msg.type === "ASK_MUSE") {
    return askMuse(msg.question, msg.includeExcerpt !== false);
  }
  if (msg && msg.type === "OPEN_MUSE") {
    return browser.tabs.create({ url: MUSE_URL });
  }
  return undefined;
});
