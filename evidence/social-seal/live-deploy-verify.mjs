/*
 * Post-deployment verification on https://thalevora.com:
 * seal geometry, footer social (structure + hover/focus via forced
 * pseudo-states), canonical/HTTPS, console errors, artwork spot-check.
 */
import { spawn } from "node:child_process";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9339;
const BASE = "https://thalevora.com";
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`, "--window-size=1440,3000", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function devtools(path, method = "GET") {
  for (let i = 0; i < 40; i++) {
    try { const r = await fetch(`http://127.0.0.1:${PORT}${path}`, { method }); if (r.ok) return await r.json(); } catch { /* retry */ }
    await sleep(250);
  }
  throw new Error("devtools not reachable");
}
const target = await devtools("/json/new?" + encodeURIComponent("about:blank"), "PUT");
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0;
const pending = new Map();
const errors = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  } else if (msg.method === "Runtime.exceptionThrown") {
    errors.push("exception: " + JSON.stringify(msg.params.exceptionDetails?.text || ""));
  } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
    errors.push("console.error: " + msg.params.args.map((a) => a.value ?? a.description ?? "").join(" "));
  } else if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") {
    errors.push("log: " + msg.params.entry.text + " " + (msg.params.entry.url || ""));
  }
};
function send(method, params = {}) {
  const msgId = ++id;
  ws.send(JSON.stringify({ id: msgId, method, params }));
  return new Promise((resolve, reject) => pending.set(msgId, { resolve, reject }));
}
function waitForLoad() {
  return new Promise((resolve) => {
    const h = (ev) => { const m = JSON.parse(ev.data); if (m.method === "Page.loadEventFired") { ws.removeEventListener("message", h); resolve(); } };
    ws.addEventListener("message", h);
  });
}
async function nav(url) { const done = waitForLoad(); await send("Page.navigate", { url }); await done; }
async function evaluate(expression, awaitPromise = false) {
  const r = await send("Runtime.evaluate", { expression, awaitPromise, returnByValue: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
}
await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
await send("DOM.enable");
await send("CSS.enable");

const out = {};
async function setW(w, h) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w <= 480 });
}

/* --- Footer social + canonical on home, desktop then mobile --- */
out.footer = {};
for (const w of [1440, 390]) {
  await setW(w, w === 390 ? 7000 : 3000);
  const mark = errors.length;
  await nav(BASE + "/");
  await sleep(1500);
  out.footer[w] = await evaluate(`(() => {
    const social = document.querySelector(".site-footer__social");
    const links = document.querySelector(".site-footer__links");
    const legal = document.querySelector(".site-footer__legal");
    const anchors = social ? Array.from(social.querySelectorAll("a")) : [];
    const de = document.documentElement;
    const canon = document.querySelector('link[rel="canonical"]');
    return {
      present: !!social,
      orderOk: !!(social && links && legal &&
        (links.compareDocumentPosition(social) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        (social.compareDocumentPosition(legal) & Node.DOCUMENT_POSITION_FOLLOWING)),
      protocol: location.protocol,
      canonical: canon ? canon.getAttribute("href") : null,
      overflow: de.scrollWidth > de.clientWidth,
      navTextLinks: links ? /instagram|facebook/i.test(links.innerText) : null,
      anchors: anchors.map(a => {
        const r = a.getBoundingClientRect();
        const svg = a.querySelector("svg");
        return {
          href: a.getAttribute("href"),
          ariaLabel: a.getAttribute("aria-label"),
          rel: a.getAttribute("rel"),
          target: a.getAttribute("target"),
          svgAriaHidden: svg ? svg.getAttribute("aria-hidden") : null,
          touch: Math.round(r.width) + "x" + Math.round(r.height),
          color: getComputedStyle(a).color,
          justify: getComputedStyle(social).justifyContent,
        };
      }),
    };
  })()`);
  out.footer[w].newErrors = errors.slice(mark);
}

/* Hover + focus-visible (desktop) */
{
  const doc = await send("DOM.getDocument", { depth: -1 });
  const node = await send("DOM.querySelector", { nodeId: doc.root.nodeId, selector: ".site-footer__social a" });
  const before = await evaluate(`getComputedStyle(document.querySelector(".site-footer__social a")).color`);
  await send("CSS.forcePseudoState", { nodeId: node.nodeId, forcedPseudoClasses: ["hover"] });
  await sleep(700);
  const hover = await evaluate(`getComputedStyle(document.querySelector(".site-footer__social a")).color`);
  await send("CSS.forcePseudoState", { nodeId: node.nodeId, forcedPseudoClasses: [] });
  await sleep(300);
  await send("CSS.forcePseudoState", { nodeId: node.nodeId, forcedPseudoClasses: ["focus", "focus-visible"] });
  await sleep(700);
  const focus = await evaluate(`(() => { const cs = getComputedStyle(document.querySelector(".site-footer__social a")); return { color: cs.color, outlineStyle: cs.outlineStyle, outlineWidth: cs.outlineWidth, outlineColor: cs.outlineColor }; })()`);
  await send("CSS.forcePseudoState", { nodeId: node.nodeId, forcedPseudoClasses: [] });
  out.socialStates = { default: before, hover, focus };
}

/* --- Seal on certificates, desktop then mobile --- */
out.seal = {};
for (const w of [1440, 390]) {
  await setW(w, w === 390 ? 7000 : 3000);
  const mark = errors.length;
  await nav(BASE + "/certificates/");
  await sleep(1500);
  out.seal[w] = await evaluate(`(() => {
    const seal = document.querySelector(".certificate-layout__seal");
    const aside = document.querySelector(".certificate-layout__aside");
    const panel = document.querySelector(".lookup");
    if (!seal) return { missing: true };
    const r = seal.getBoundingClientRect();
    const ar = aside.getBoundingClientRect();
    const cs = getComputedStyle(seal);
    const de = document.documentElement;
    return {
      width: +r.width.toFixed(1),
      centreOffset: Math.round((r.left - ar.left) - (ar.width - r.width) / 2),
      gap: Math.round(panel.getBoundingClientRect().top - r.bottom),
      marginBottom: +parseFloat(cs.marginBottom).toFixed(1),
      aspectNatural: +(seal.naturalWidth / seal.naturalHeight).toFixed(4),
      aspectRendered: +(r.width / r.height).toFixed(4),
      lookupPresent: !!panel,
      overflow: de.scrollWidth > de.clientWidth,
    };
  })()`);
  out.seal[w].newErrors = errors.slice(mark);
}

/* --- Artwork page spot-check (unchanged) --- */
await setW(1440, 3000);
const markA = errors.length;
await nav(BASE + "/works/the-pearl-legacy/");
await sleep(1500);
out.artwork = await evaluate(`(() => {
  const de = document.documentElement;
  const imgs = Array.from(document.images);
  return {
    title: document.title,
    h1: document.querySelector("h1")?.textContent?.trim(),
    overflow: de.scrollWidth > de.clientWidth,
    images: imgs.length,
    broken: imgs.filter(i => !i.complete || i.naturalWidth === 0).length,
  };
})()`);
out.artwork.newErrors = errors.slice(markA);

/* --- Other refined pages quick structural check --- */
out.pages = {};
for (const page of ["/stories/", "/privacy/"]) {
  await nav(BASE + page);
  await sleep(1200);
  out.pages[page] = await evaluate(`(() => {
    const de = document.documentElement;
    const prose = document.querySelector(".privacy-page .prose");
    return {
      overflow: de.scrollWidth > de.clientWidth,
      broken: Array.from(document.images).filter(i => !i.complete || i.naturalWidth === 0).length,
      privacyColCount: prose ? getComputedStyle(prose).columnCount : null,
      storyRows: document.querySelectorAll(".story-index__item").length,
    };
  })()`);
}

out.totalConsoleErrors = errors.length;
out.allConsoleErrors = errors;
console.log(JSON.stringify(out, null, 2));
ws.close();
chrome.kill();
process.exit(0);
