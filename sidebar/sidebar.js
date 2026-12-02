// Muse for Firefox — sidebar logic
let currentPage = { title: "", url: "", text: "", selection: "" };

function buildPrompt(question, includeExcerpt) {
  const parts = [];
  if (currentPage.title || currentPage.url) {
    parts.push(`About this page: ${currentPage.title || "(no title)"} (${currentPage.url || ""})`);
  }
  if (currentPage.selection) {
    parts.push(`Selected text:\n"""${currentPage.selection.slice(0, 4000)}"""`);
  } else if (includeExcerpt && currentPage.text) {
    parts.push(`Page excerpt:\n"""${currentPage.text.slice(0, 4000)}"""`);
  }
  parts.push(question || "Summarise this page for me, and tell me what matters in it.");
  return parts.join("\n\n");
}

function setStatus(msg) {
  document.getElementById("status").textContent = msg || "";
}

async function refreshPage() {
  const titleEl = document.getElementById("page-title");
  const urlEl = document.getElementById("page-url");
  const noteEl = document.getElementById("page-note");
  try {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (!tab) { titleEl.textContent = "No active tab"; return; }
    currentPage = { title: tab.title || "", url: tab.url || "", text: "", selection: "" };
    titleEl.textContent = currentPage.title || "(no title)";
    urlEl.textContent = currentPage.url || "";
    try {
      const page = await browser.tabs.sendMessage(tab.id, { type: "GET_PAGE" });
      if (page) {
        currentPage = page;
        titleEl.textContent = page.title || currentPage.title;
      }
      noteEl.classList.add("hidden");
    } catch (e) {
      // about:, addons.mozilla.org, PDFs etc. — content scripts can't run there.
      noteEl.textContent = "Can't read this page (Firefox system page or PDF). Title + URL will still be sent.";
      noteEl.classList.remove("hidden");
    }
  } catch (e) {
    titleEl.textContent = "Couldn't read the current tab.";
  }
}

function preview() {
  const q = document.getElementById("question").value.trim();
  const include = document.getElementById("include-excerpt").checked;
  const prompt = buildPrompt(q, include);
  document.getElementById("prompt-preview").textContent = prompt;
  return prompt;
}

async function copyPrompt(prompt) {
  try {
    await navigator.clipboard.writeText(prompt);
    setStatus("Copied — paste it into muse.ai with Ctrl+V.");
    return true;
  } catch (e) {
    setStatus("Copy failed — select the prompt below and copy it manually.");
    return false;
  }
}

document.getElementById("ask-btn").addEventListener("click", async () => {
  const prompt = preview();
  await copyPrompt(prompt);
  await browser.runtime.sendMessage({ type: "OPEN_MUSE" });
  setStatus("Copied — muse.ai opened in a new tab. Paste with Ctrl+V.");
});

document.getElementById("copy-btn").addEventListener("click", async () => {
  await copyPrompt(preview());
});

document.getElementById("summarise-btn").addEventListener("click", async () => {
  document.getElementById("question").value = "Summarise this page in a few short bullet points.";
  const prompt = preview();
  await copyPrompt(prompt);
  await browser.runtime.sendMessage({ type: "OPEN_MUSE" });
});

document.getElementById("explain-btn").addEventListener("click", async () => {
  const q = currentPage.selection
    ? `Explain this selected text in simple terms: "${currentPage.selection.slice(0, 2000)}"`
    : "Explain the main idea of this page in simple terms.";
  document.getElementById("question").value = q;
  const prompt = preview();
  await copyPrompt(prompt);
  await browser.runtime.sendMessage({ type: "OPEN_MUSE" });
});

document.getElementById("open-btn").addEventListener("click", () => {
  browser.runtime.sendMessage({ type: "OPEN_MUSE" });
});

document.getElementById("question").addEventListener("input", preview);
document.getElementById("include-excerpt").addEventListener("change", preview);

// Refresh when the user switches tabs.
browser.tabs.onActivated.addListener(refreshPage);
browser.tabs.onUpdated.addListener((tabId, change, tab) => {
  if (tab.active && change.status === "complete") refreshPage();
});

refreshPage();
preview();
