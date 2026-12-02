// Content script: extracts readable text from the current page.
function cleanText(s) {
  return (s || "").replace(/\s+/g, " ").trim();
}

function getPageText() {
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
