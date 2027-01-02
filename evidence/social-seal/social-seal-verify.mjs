/*
 * Local verification of the footer social section and Option A seal.
 * Checks structure, ordering, labels, touch targets, hover/focus states
 * (via CSS.forcePseudoState) and seal geometry across widths.
 */
import { spawn } from "node:child_process";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9336;
const BASE = "http://localhost:4173";
const chrome = spawn(
  CHROME,
  ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
   `--remote-debugging-port=${PORT}`, "--window-size=1440,3000", "about:blank"],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function devtools(path, method = "GET") {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}${path}`, { method });
      if (r.ok) return await r.json();
    } catch { /* retry */ }
    await sleep(250);
  }
  throw new Error("devtools not reachable");
}
const target = await devtools("/json/new?" + encodeURIComponent("about:blank"), "PUT");
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  }
};
function send(method, params = {}) {
  const msgId = ++id;
  ws.send(JSON.stringify({ id: msgId, method, params }));
  return new Promise((resolve, reject) => pending.set(msgId, { resolve, reject }));
}
function waitForLoad() {
  return new Promise((resolve) => {
    const handler = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === "Page.loadEventFired") { ws.removeEventListener("message", handler); resolve(); }
    };
    ws.addEventListener("message", handler);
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
await send("DOM.enable");
await send("CSS.enable");

const out = {};

async function setWidth(w, h) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w <= 480 });
}

/* ---------- Footer social ---------- */
await setWidth(1440, 3000);
await nav(BASE + "/");
await sleep(1000);

out.social = await evaluate(`(() => {
  const social = document.querySelector(".site-footer__social");
  const links = document.querySelector(".site-footer__links");
  const legal = document.querySelector(".site-footer__legal");
  if (!social) return { present: false };
  const anchors = Array.from(social.querySelectorAll("a"));
  const orderOk = !!(links && legal &&
    (links.compareDocumentPosition(social) & Node.DOCUMENT_POSITION_FOLLOWING) &&
    (social.compareDocumentPosition(legal) & Node.DOCUMENT_POSITION_FOLLOWING));
  const footer = document.querySelector(".site-footer");
  return {
    present: true,
    orderNavThenSocialThenLegal: orderOk,
    footerBackground: getComputedStyle(footer).backgroundColor,
    navLinkCount: document.querySelectorAll(".site-footer__links li").length,
    navHasInstagramText: document.querySelector(".site-footer__links").innerText.includes("Instagram"),
    navHasFacebookText: document.querySelector(".site-footer__links").innerText.includes("Facebook"),
    anchors: anchors.map(a => {
      const r = a.getBoundingClientRect();
      const svg = a.querySelector("svg");
      const sr = svg ? svg.getBoundingClientRect() : null;
      const cs = getComputedStyle(a);
      return {
        href: a.getAttribute("href"),
        ariaLabel: a.getAttribute("aria-label"),
        target: a.getAttribute("target"),
        rel: a.getAttribute("rel"),
        svgAriaHidden: svg ? svg.getAttribute("aria-hidden") : null,
        touchTarget: Math.round(r.width) + "x" + Math.round(r.height),
        glyph: sr ? Math.round(sr.width) + "x" + Math.round(sr.height) : null,
        color: cs.color,
      };
    }),
    goldVar: getComputedStyle(document.documentElement).getPropertyValue("--gold-on-dark").trim(),
  };
})()`);

/* Hover + focus-visible via forced pseudo-states */
{
  const doc = await send("DOM.getDocument", { depth: -1 });
  const node = await send("DOM.querySelector", {
    nodeId: doc.root.nodeId,
    selector: ".site-footer__social a",
  });
  const before = await evaluate(`getComputedStyle(document.querySelector(".site-footer__social a")).color`);
  await send("CSS.forcePseudoState", { nodeId: node.nodeId, forcedPseudoClasses: ["hover"] });
  await sleep(700); /* let the color transition finish before reading */
  const hover = await evaluate(`getComputedStyle(document.querySelector(".site-footer__social a")).color`);
  await send("CSS.forcePseudoState", { nodeId: node.nodeId, forcedPseudoClasses: [] });
  await sleep(300);
  await send("CSS.forcePseudoState", { nodeId: node.nodeId, forcedPseudoClasses: ["focus", "focus-visible"] });
  await sleep(700);
  const focus = await evaluate(`(() => { const a = document.querySelector(".site-footer__social a"); const cs = getComputedStyle(a); return { color: cs.color, outlineStyle: cs.outlineStyle, outlineWidth: cs.outlineWidth, outlineColor: cs.outlineColor }; })()`);
  await send("CSS.forcePseudoState", { nodeId: node.nodeId, forcedPseudoClasses: [] });
  out.socialStates = { default: before, hover, focus };
}

/* Mobile footer alignment + touch target */
await setWidth(390, 7000);
await sleep(600);
out.socialMobile = await evaluate(`(() => {
  const social = document.querySelector(".site-footer__social");
  const first = social.querySelector("a");
  const sr = social.getBoundingClientRect();
  const fr = first.getBoundingClientRect();
  const de = document.documentElement;
  return {
    justify: getComputedStyle(social).justifyContent,
    firstAnchorLeft: Math.round(fr.left),
    containerLeft: Math.round(sr.left),
    touchTarget: Math.round(fr.width) + "x" + Math.round(fr.height),
    overflow: de.scrollWidth > de.clientWidth,
  };
})()`);

/* ---------- Seal Option A ---------- */
out.seal = {};
for (const w of [1440, 1280, 1024, 768, 390]) {
  await setWidth(w, w === 390 ? 7000 : 3000);
  await nav(BASE + "/certificates/");
  await sleep(900);
  out.seal[w] = await evaluate(`(() => {
    const seal = document.querySelector(".certificate-layout__seal");
    const panel = document.querySelector(".lookup");
    const aside = document.querySelector(".certificate-layout__aside");
    if (!seal) return { missing: true };
    const r = seal.getBoundingClientRect();
    const ar = aside.getBoundingClientRect();
    const cs = getComputedStyle(seal);
    const centreOffset = Math.round((r.left - ar.left) - (ar.width - r.width) / 2);
    return {
      width: +r.width.toFixed(1),
      height: +r.height.toFixed(1),
      centreOffset,
      gapAbovePanel: +parseFloat(cs.marginBottom).toFixed(1),
      display: cs.display,
      aspectNatural: +(seal.naturalWidth / seal.naturalHeight).toFixed(4),
      aspectRendered: +(r.width / r.height).toFixed(4),
      panelTop: Math.round(panel.getBoundingClientRect().top),
      sealBottom: Math.round(r.bottom),
    };
  })()`);
}

console.log(JSON.stringify(out, null, 2));
ws.close();
chrome.kill();
process.exit(0);
