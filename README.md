# Web Context Sidebar — unofficial sidebar extension 
this just a muse created project not fully done by me.

A Firefox version of the Muse for Chrome idea: Muse in a side panel,
with one-click context from the page you're on.

**This is not the official Muse extension.** Meta only ships Muse for
Chrome (https://muse.ai/chrome-extension). There is no official Firefox
version. This build does not talk to Meta's servers and cannot let the
cloud Muse control your Firefox tabs the way the official Chrome
extension does. What it does:

- Adds a **Muse sidebar** in Firefox (Ctrl+Shift+M, or the toolbar button)
- Shows the current page title + URL
- **Ask Muse about this page / Summarise / Explain selection** — builds
  a prompt with the page excerpt, copies it to your clipboard, and opens
  https://muse.ai in a new tab. You paste it with Ctrl+V.
- Right-click context menu: "Ask Muse about this page", "Ask Muse about
  this selection", "Summarise this page with Muse"
- Works on normal web pages. It can't read Firefox system pages
  (`about:`, `addons.mozilla.org`, PDFs) — title + URL are still sent.

## Files

```
manifest.json          Manifest V3, sidebar_action, gecko id muse-firefox@ayoub.local
background.js          Context menus, toolbar button, opens muse.ai, saves last prompt
content.js             Extracts title / URL / selected text / page excerpt
sidebar/
  sidebar.html         Sidebar panel
  sidebar.css          Light + dark styling
  sidebar.js           Builds the prompt, copies it, refreshes on tab change
icons/icon-{16,32,48,96}.png
```

## Install (temporary — works in any Firefox, removed on restart)

1. Open Firefox, go to `about:debugging`
2. Click **This Firefox** in the left sidebar
3. Click **Load Temporary Add-on…**
4. Select `manifest.json` in this folder (or the `.xpi` file)
5. The Muse sidebar opens. Sign in at muse.ai if asked.

## Install permanently

Firefox release refuses unsigned add-ons permanently. For a permanent
install you need one of:

- **Firefox Developer Edition or Nightly:** `about:config` →
  set `xpinstall.signatures.required` to `false`, then
  `about:addons` → gear icon → **Install Add-on From File…** → pick the `.xpi`
- **Or get it signed by Mozilla:** submit the `.xpi` / source to
  addons.mozilla.org (AMO) for signing. That's the only way to ship it
  to normal Firefox users.

Only install extensions you trust — setting `xpinstall.signatures.required`
to `false` allows any unsigned extension.

## Why paste instead of auto-fill?

muse.ai has no documented URL parameter to pre-fill a prompt, and
framing muse.ai in an iframe is blocked by the site. So the reliable
path is: copy prompt → open muse.ai → paste. One extra keystroke,
no fragile hacks.

## If you want the full remote-control version

The official Chrome extension lets Muse itself drive your browser.
Replicating that in Firefox needs a local bridge: an extension that
talks over WebSocket to a small server on your PC, which Muse reaches
over Tailscale. That's a bigger build.

## Publishing it officially on AMO (so other people can install it)

This is the "listed" route — free, no registration fee:

1. Create a Mozilla account at addons.mozilla.org, set a display name.
2. Go to the Add-ons Developer Hub (addons.mozilla.org/developers/).
3. Upload a .zip with manifest.json at the root, choose **On this site**
   (listed) — or **On your own** (self-distributed) if you only want a
   signed .xpi to share yourself.
4. Fill in the listing: name, description, screenshots, privacy note
   (this extension collects no data — see data_collection_permissions: none
   in manifest.json, required for new extensions since 3 Nov 2025).
5. Submit. Mozilla signs every build; automated checks run first, then
   manual review if selected. Expect up to ~24h for signing, or 3 days
   to 3 weeks if it goes to manual review.

After the first manual submission you can automate updates with
`web-ext sign` + AMO API keys. Every version number can only be used
once — bump `version` in manifest.json for each new upload.

## Legal note — read before publishing as "Web Context Sidebar"

Building this for yourself is not illegal: it doesn't hack, scrape or
automate muse.ai, it doesn't copy Meta's code, and it doesn't touch
their servers. It just opens muse.ai in a tab and copies text you
choose to paste.

Publishing it publicly is where the name matters:

- Don't call it "Web Context Sidebar" or "Muse from Meta", don't use
  Meta's logo, and don't imply it's official. "Muse" is Meta's
  trademark — using it as your product name / brand is the part that
  can get a takedown or an AMO rejection.
- This build is therefore renamed "Web Context Sidebar (Unofficial Helper for muse.ai)",
  with a clear disclaimer in the manifest, sidebar and listing.
  That's the same pattern other unofficial Muse projects use: a
  distinct name, and "Muse" used only to describe what it opens.
- Don't collect data, don't inject anything into muse.ai, and don't
  automate logins or prompts on Meta's site. Keep it as a manual
  copy-paste helper and you're on the safe side of both AMO policy
  and trademark.

This is general information, not legal advice.
