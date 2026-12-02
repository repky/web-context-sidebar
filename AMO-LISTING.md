# AMO listing — copy-paste draft for addons.mozilla.org

Use this when you reach the listing form in the Developer Hub.
Do not paste the whole file — each section below goes in its own field.

## Name
Web Context Sidebar (Unofficial Helper for muse.ai)

## Summary (short, shown in search results)
Unofficial helper for muse.ai that opens it in Firefox and prepares page context for you to paste in. No data collected.

## Description (long)
Web Context Sidebar is an unofficial Firefox sidebar for muse.ai.

What it does:
- Adds a sidebar to Firefox (Ctrl+Shift+M, or the toolbar button)
- Shows the current page title and URL
- Ask about this page, Summarise, and Explain selection build a prompt with the page excerpt, copy it to your clipboard, and open muse.ai in a new tab — you paste it with Ctrl+V
- Right-click menu: Ask muse.ai about this page, Ask muse.ai about this selection, Summarise this page for muse.ai

What it does not do:
- It does not connect to Meta's servers and cannot let the cloud assistant control your Firefox tabs. That is what the official Muse for Chrome extension does, and Meta only ships that one for Chrome.
- It does not log you in, read your muse.ai chats, or send anything anywhere. It only reads the page you are on, when you ask it to, and copies the prompt locally.

Permissions, and why each is needed:
- tabs / activeTab — to know which page you are on
- contextMenus — for the right-click menu
- storage — to remember the last prompt for the sidebar
- clipboardWrite — to copy the prompt
- host access to all URLs — so the content script can read the page excerpt (it never runs on muse.ai itself)

Privacy:
This extension collects no data, sends no data anywhere, and has no analytics, accounts, or tracking. See data_collection_permissions: none in manifest.json.

Disclaimer:
Unofficial community project. Not affiliated with, endorsed by, or connected to Meta. "Muse" is a trademark of Meta, used here only to describe what this extension opens (muse.ai).

## Categories
Productivity

## Tags
sidebar, muse, ai, productivity, summarise

## License
MIT License — pick "MIT License" in the AMO form, and add a LICENSE file to the zip if you publish the source on GitHub later.

## Homepage / Support URL
Homepage: https://muse.ai
Support: leave blank for now, or link to a GitHub repo if you create one for this extension.

## Privacy policy (field on AMO)
This extension collects no personal data, transmits no data, and uses no analytics or tracking. Page text is read locally in your browser only when you use Ask / Summarise, and the prompt is copied to your clipboard on your device.

## Version notes — 1.0.1
Initial public release. Firefox sidebar for muse.ai with page-context prompts, context menu, and keyboard shortcut Ctrl+Shift+M.

## Screenshots (take these yourself in Firefox before submitting)
1. Sidebar open next to a normal web page, showing the current page card
2. Sidebar with a prompt preview visible
3. Right-click menu showing "Ask Muse about this page"

AMO wants at least one screenshot. PNG, 1280x800 or similar, no personal data in the shot.

## Version notes — 1.0.2
Rename to Web Context Sidebar following Gemini legality review: "Muse" removed from the primary product name, reference moved to muse.ai domain in subtitle/description. Content script now explicitly excludes both muse.ai and *.muse.ai. No functional change, no automation added.

## Version notes — 1.0.3
Code cleanup only: removed explanatory comments from the source files. No functional change.
