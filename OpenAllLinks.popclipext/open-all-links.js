// Open All Links — opens every http(s) link in the selection.
// Hold Shift when clicking to open the tabs in the background.

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&#0*38;/g, "&")
    .replace(/&#x0*26;/gi, "&");
}

// Normalize so that the same page is opened once, even when it appears
// as "https://example.com" in the text and "https://example.com/" in a link.
function normalize(u) {
  try {
    return new URL(u).href;
  } catch (e) {
    return u;
  }
}

function collectUrls(input) {
  const urls = new Set();
  // 1) URLs behind link text (href in the selected HTML)
  const html = input.html || "";
  const re = /href\s*=\s*(["'])(https?:\/\/[^"']+)\1/gi;
  for (const m of html.matchAll(re)) urls.add(normalize(decodeEntities(m[2]).trim()));
  // 2) URLs written directly in the text
  for (const u of input.data.urls) urls.add(normalize(String(u).trim()));
  return [...urls].filter((u) => /^https?:\/\//i.test(u));
}

function parseDomains(text) {
  return (text || "")
    .split(/[\s,]+/)
    .map((d) => d.trim().toLowerCase().replace(/^\*?\./, ""))
    .filter(Boolean);
}

function isSkipped(url, domains) {
  if (domains.length === 0) return false;
  let host;
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch (e) {
    return false;
  }
  return domains.some((d) => host === d || host.endsWith("." + d));
}

const options = popclip.options;
const max = parseInt(options.maxLinks, 10) || 30;
const domains = parseDomains(options.skipDomains);
const list = collectUrls(popclip.input).filter((u) => !isSkipped(u, domains));

if (list.length === 0) {
  popclip.showText("No links found");
} else if (list.length > max) {
  popclip.showText(`${list.length} links (limit ${max})`);
} else {
  const background = popclip.modifiers.shift;
  const openOptions = { backgroundTab: background, activate: !background };
  if (options.browser && options.browser !== "default") {
    openOptions.app = options.browser;
  }
  for (const u of list) popclip.openUrl(u, openOptions);
}
