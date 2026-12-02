// Muse for Firefox — content script: extracts readable text from the current page.
// Runs on normal web pages only. It never runs on muse.ai itself.

function cleanText(s) {
  return (s || "").replace(/\s+/g, " ").trim();
}

function getPageText() {
  // Prefer the main article content when present, otherwise the body.
  const main = document.querySelector("article, main, [role='main']");
  const el = main || document.body;
  if (!el) return "";
  return cleanText(el.innerText || el.textContent || "").slice(0, 6000);
}

browser.runtime.onMessage.addListener((msg) => {
  if (msg && msg.type === "GET_PAGE") {
    const selection = cleanText(window.getSelection ? window.getSelection().toString() : "");
    return Promise.resolve({
      title: document.title || "",
      url: location.href,
      text: getPageText(),
      selection: selection.slice(0, 4000)
    });
  }
  return undefined;
});
