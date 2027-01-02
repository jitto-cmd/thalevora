/* Supplementary production checks: header nav, artwork page, privacy wording */
import { spawn } from "node:child_process";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9335;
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
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 3000, deviceScaleFactor: 1, mobile: false });

const out = {};

/* 1. Header structure on a refined page */
await nav("https://thalevora.com/stories/");
await sleep(800);
out.header = await evaluate(`(() => {
  const h = document.querySelector("header");
  if (!h) return { present: false };
  const links = Array.from(h.querySelectorAll("a")).map(a => a.textContent.trim()).filter(Boolean);
  const imgs = Array.from(h.querySelectorAll("img")).map(i => ({ alt: i.alt, ok: i.complete && i.naturalWidth > 0 }));
  return { present: true, links, imgs };
})()`);

/* 2. Artwork page unaffected (1440, live) */
await nav("https://thalevora.com/works/the-pearl-legacy/");
await sleep(1500);
out.artworkPage = await evaluate(`(() => {
  const de = document.documentElement;
  const imgs = Array.from(document.images);
  return {
    title: document.title,
    h1: document.querySelector("h1")?.textContent?.trim()?.slice(0, 60),
    overflow: de.scrollWidth > de.clientWidth,
    images: imgs.length,
    broken: imgs.filter(i => !i.complete || i.naturalWidth === 0).length,
    headerPresent: !!document.querySelector("header"),
    footerPresent: !!document.querySelector("footer"),
  };
})()`);

/* 3. Privacy wording: live vs local approved build (byte-level text equality) */
await nav("https://thalevora.com/privacy/");
await sleep(800);
const liveText = await evaluate(`(() => document.querySelector(".privacy-page .prose").innerText)()`);
await nav("http://localhost:4173/privacy/");
await sleep(800);
const localText = await evaluate(`(() => document.querySelector(".privacy-page .prose").innerText)()`);
out.privacyWording = {
  liveLength: liveText.length,
  localLength: localText.length,
  identical: liveText === localText,
  liveHash: (await import("node:crypto")).createHash("sha256").update(liveText).digest("hex").slice(0, 16),
  localHash: (await import("node:crypto")).createHash("sha256").update(localText).digest("hex").slice(0, 16),
};

console.log(JSON.stringify(out, null, 2));
ws.close();
chrome.kill();
process.exit(0);
