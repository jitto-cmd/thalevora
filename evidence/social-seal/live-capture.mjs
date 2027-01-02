/* Capture footer (element) and certificates (full page) screenshots at 1440 and 390 */
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9337;
const BASE = "https://thalevora.com";
const OUT = "C:\\Projects\\Thalevora Website\\evidence\\social-seal";
mkdirSync(OUT, { recursive: true });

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
    const h = (ev) => { const m = JSON.parse(ev.data); if (m.method === "Page.loadEventFired") { ws.removeEventListener("message", h); resolve(); } };
    ws.addEventListener("message", h);
  });
}
async function nav(url) { const done = waitForLoad(); await send("Page.navigate", { url }); await done; }
async function evaluate(expression) {
  const r = await send("Runtime.evaluate", { expression, returnByValue: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
}
async function shot(file, clip) {
  const r = await send("Page.captureScreenshot", clip
    ? { format: "png", captureBeyondViewport: true, clip: { ...clip, scale: 1 } }
    : { format: "png", captureBeyondViewport: true });
  writeFileSync(`${OUT}\\${file}`, Buffer.from(r.data, "base64"));
  console.log(`${file} ${Buffer.from(r.data, "base64").length} bytes`);
}
await send("Page.enable");
await send("Runtime.enable");

/* Footer element shots */
for (const [w, h, tag] of [[1440, 3000, "1440"], [390, 7000, "390"]]) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w <= 480 });
  await nav(BASE + "/");
  await sleep(1200);
  const rect = await evaluate(`(() => { const r = document.querySelector(".site-footer").getBoundingClientRect(); return { x: 0, y: r.top + window.scrollY, width: document.documentElement.clientWidth, height: r.height }; })()`);
  await shot(`live-footer-${tag}.png`, rect);
}

/* Certificates full-page shots (seal + layout) */
for (const [w, h, tag] of [[1440, 3000, "1440"], [390, 7000, "390"]]) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w <= 480 });
  await nav(BASE + "/certificates/");
  await sleep(1500);
  await evaluate("window.scrollTo(0, document.body.scrollHeight)");
  await sleep(800);
  await shot(`live-certificates-${tag}.png`, null);
}

ws.close();
chrome.kill();
process.exit(0);

