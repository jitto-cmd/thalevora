/* Console error sweep: 4 pages at 1440 + 390 on the local build */
import { spawn } from "node:child_process";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9338;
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
let current = "boot";
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  } else if (msg.method === "Runtime.exceptionThrown") {
    errors.push("[" + current + "] exception: " + JSON.stringify(msg.params.exceptionDetails?.text || ""));
  } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
    errors.push("[" + current + "] console.error: " + msg.params.args.map((a) => a.value ?? a.description ?? "").join(" "));
  } else if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") {
    errors.push("[" + current + "] log: " + msg.params.entry.text + " " + (msg.params.entry.url || ""));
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
await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
const out = {};
for (const page of ["/", "/stories/", "/certificates/", "/privacy/"]) {
  for (const w of [1440, 390]) {
    current = page + "@" + w;
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: w === 390 ? 7000 : 3000, deviceScaleFactor: 1, mobile: w <= 480 });
    await nav("http://localhost:4173" + page);
    await sleep(1500);
  }
}
current = "post-sweep-idle";
await sleep(1500); /* catch stragglers that arrive after the last page */
out.totalErrors = errors.length;
out.exceptions = errors.filter((e) => e.includes("] exception")).length;
out.consoleErrors = errors.filter((e) => e.includes("] console.error")).length;
out.rscPrefetch404 = errors.filter((e) => e.includes("__next") && e.includes("404")).length;
out.other = errors.filter((e) => !(e.includes("__next") && e.includes("404")) && !e.includes("] exception") && !e.includes("] console.error"));
out.entries = errors;
console.log(JSON.stringify(out, null, 2));
ws.close();
chrome.kill();
process.exit(0);
