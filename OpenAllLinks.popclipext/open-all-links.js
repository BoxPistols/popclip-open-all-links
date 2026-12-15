// Open All Links — opens every http(s) link in the selection.
// Hold Shift when clicking to open the tabs in the background.

// Decode the character references that can appear in an href value.
// One pass, so "&amp;lt;" becomes "&lt;" and is not decoded a second time.
const NAMED_ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (whole, ref) => {
    if (ref[0] !== "#") return NAMED_ENTITIES[ref.toLowerCase()];
    const hex = ref[1] === "x" || ref[1] === "X";
    const code = parseInt(ref.slice(hex ? 2 : 1), hex ? 16 : 10);
    try {
      return String.fromCodePoint(code);
    } catch (e) {
      return whole;
    }
  });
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
  //    The value may be in double quotes, in single quotes, or unquoted.
  const re = /(?:^|\s)href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>`]+))/gi;
  for (const m of html.matchAll(re)) {
    const value = m[1] !== undefined ? m[1] : m[2] !== undefined ? m[2] : m[3];
    urls.add(normalize(decodeEntities(value).trim()));
  }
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
