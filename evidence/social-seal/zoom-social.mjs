/* High-DPI clip of the footer social row for glyph inspection */
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9340;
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
await send("Page.enable");
await send("Runtime.enable");
const done = waitForLoad();
await send("Page.navigate", { url: "http://localhost:4173/" });
await done;
await sleep(1500);
const rect = await send("Runtime.evaluate", { returnByValue: true, expression: `(() => { const r = document.querySelector(".site-footer__social").getBoundingClientRect(); return { x: r.left - 24, y: r.top + window.scrollY - 24, width: r.width + 48, height: r.height + 48 }; })()` });
const clip = { ...rect.result.value, scale: 4 };
const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip });
writeFileSync("C:\\Projects\\Thalevora Website\\evidence\\social-seal\\zoom-social-row.png", Buffer.from(shot.data, "base64"));
console.log("saved zoom-social-row.png");
ws.close();
chrome.kill();
process.exit(0);
