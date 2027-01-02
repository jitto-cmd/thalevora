/*
 * Production post-deployment verification via Chrome DevTools Protocol.
 * Measures overflow, broken images, layout structure, console errors and
 * certificate-lookup behaviour on https://thalevora.com at 5 widths.
 */
import { spawn } from "node:child_process";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9334;
const BASE = "https://thalevora.com";
const WIDTHS = [1440, 1280, 1024, 768, 390];
const PAGES = ["/stories/", "/certificates/", "/privacy/", "/"];

const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    `--remote-debugging-port=${PORT}`,
    "--window-size=1440,3000",
    "about:blank",
  ],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function devtools(path, method = "GET") {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}${path}`, { method });
      if (r.ok) return await r.json();
    } catch {
      /* retry */
    }
    await sleep(250);
  }
  throw new Error("devtools not reachable");
}

const target = await devtools(
  "/json/new?" + encodeURIComponent("about:blank"),
  "PUT",
);
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => {
  ws.onopen = res;
  ws.onerror = rej;
});

let id = 0;
const pending = new Map();
const consoleErrors = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  } else if (msg.method === "Runtime.exceptionThrown") {
    consoleErrors.push("exception: " + JSON.stringify(msg.params.exceptionDetails?.text || ""));
  } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
    consoleErrors.push(
      "console.error: " + msg.params.args.map((a) => a.value ?? a.description ?? "").join(" "),
    );
  } else if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") {
    consoleErrors.push("log: " + msg.params.entry.text + " " + (msg.params.entry.url || ""));
  }
};
function send(method, params = {}) {
  const msgId = ++id;
  ws.send(JSON.stringify({ id: msgId, method, params }));
  return new Promise((resolve, reject) => pending.set(msgId, { resolve, reject }));
}

await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");

async function evaluate(expression, awaitPromise = false) {
  const r = await send("Runtime.evaluate", {
    expression,
    awaitPromise,
    returnByValue: true,
  });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
}

function waitForLoad() {
  return new Promise((resolve) => {
    const handler = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === "Page.loadEventFired") {
        ws.removeEventListener("message", handler);
        resolve();
      }
    };
    ws.addEventListener("message", handler);
  });
}
async function nav(url) {
  const done = waitForLoad();
  await send("Page.navigate", { url });
  await done;
}

const results = {};
const errorsBefore = consoleErrors.length;

for (const page of PAGES) {
  results[page] = {};
  for (const w of WIDTHS) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: w,
      height: w === 390 ? 7000 : 3000,
      deviceScaleFactor: 1,
      mobile: false,
    });
    const errMark = consoleErrors.length;
    await nav(BASE + page);
    await sleep(1200);
    await evaluate("window.scrollTo(0, document.body.scrollHeight)");
    await sleep(800);

    const base = await evaluate(`(() => {
      const de = document.documentElement;
      const imgs = Array.from(document.images);
      const header = document.querySelector("header");
      const footer = document.querySelector("footer");
      return {
        scrollW: de.scrollWidth,
        clientW: de.clientWidth,
        overflow: de.scrollWidth > de.clientWidth,
        images: imgs.length,
        broken: imgs.filter(i => !i.complete || i.naturalWidth === 0).length,
        headerOk: !!header && header.innerText.includes("THAL"),
        footerOk: !!footer && footer.innerText.includes("THAL"),
        title: document.title,
      };
    })()`);

    let extra = {};
    if (page === "/stories/") {
      extra = await evaluate(`(() => {
        const g = s => { const el = document.querySelector(s); return el ? getComputedStyle(el).gridTemplateColumns : null; };
        const thumb = document.querySelector(".story-index__thumb");
        return {
          featured: g(".story-index__item--featured"),
          imageRow: g(".story-index > .story-index__item:not(.story-index__item--no-media)"),
          textRow: g(".story-index__item--no-media"),
          thumb: thumb ? { natural: thumb.naturalWidth + "x" + thumb.naturalHeight,
                           rendered: Math.round(thumb.clientWidth) + "x" + Math.round(thumb.clientHeight),
                           ratioNatural: +(thumb.naturalWidth / thumb.naturalHeight).toFixed(3),
                           ratioRendered: +(thumb.clientWidth / thumb.clientHeight).toFixed(3) } : null,
        };
      })()`);
    } else if (page === "/certificates/") {
      extra = await evaluate(`(() => {
        const layout = document.querySelector(".certificate-layout");
        const seal = document.querySelector(".certificate-layout__seal");
        const aside = document.querySelector(".certificate-layout__aside");
        const first = document.querySelector(".certificate-layout > div:first-child .prose h2");
        return {
          cols: layout ? getComputedStyle(layout).gridTemplateColumns : null,
          sealInAside: !!(seal && aside && aside.contains(seal)),
          asidePos: aside ? getComputedStyle(aside).position : null,
          leftStarts: first ? first.textContent : null,
          lookupPresent: !!document.querySelector(".lookup"),
        };
      })()`);
    } else if (page === "/privacy/") {
      extra = await evaluate(`(() => {
        const prose = document.querySelector(".privacy-page .prose");
        if (!prose) return { proseMissing: true };
        const heads = Array.from(prose.querySelectorAll("h2"));
        const stranded = heads.filter(h => {
          const n = h.nextElementSibling;
          return n && Math.abs(n.getBoundingClientRect().left - h.getBoundingClientRect().left) > 4;
        }).map(h => h.textContent.slice(0, 24));
        return {
          colCount: getComputedStyle(prose).columnCount,
          headings: heads.length,
          stranded,
          order: Array.from(prose.children).map(k => k.tagName).join(","),
          textLength: prose.innerText.length,
        };
      })()`);
    }

    results[page][w] = {
      ...base,
      ...extra,
      newConsoleErrors: consoleErrors.slice(errMark),
    };
  }
}

/* Certificate lookup functional test on production, at 1440 */
await send("Emulation.setDeviceMetricsOverride", {
  width: 1440,
  height: 3000,
  deviceScaleFactor: 1,
  mobile: false,
});
await nav(BASE + "/certificates/");
await sleep(1200);
results.lookup = await evaluate(
  `(async () => {
    const input = document.querySelector(".lookup__input");
    const btn = document.querySelector(".lookup__button");
    const status = () => (document.querySelector(".lookup__result") || {textContent:""}).textContent.replace(/\\s+/g, " ").trim();
    const setVal = v => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      setter.call(input, v);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const out = {};
    setVal(""); btn.click(); await wait(250); out.empty = status();
    setVal("   "); btn.click(); await wait(250); out.whitespaceOnly = status();
    setVal("BH-999"); btn.click(); await wait(250); out.unknown = status().slice(0, 90);
    setVal("  th coa 0001 "); btn.click(); await wait(250); out.normalised = status().slice(0, 90);
    setVal("TH-COA-0001"); btn.click(); await wait(250); out.knownCandidate = status().slice(0, 90);
    return out;
  })()`,
  true,
);

/* Header/footer text consistency across the three refined pages */
const footers = {};
for (const page of ["/stories/", "/certificates/", "/privacy/"]) {
  await nav(BASE + page);
  await sleep(600);
  footers[page] = await evaluate(
    `(() => ({ header: document.querySelector("header")?.innerText.replace(/\\s+/g," ").trim(),
               footer: document.querySelector("footer")?.innerText.replace(/\\s+/g," ").trim() }))()`,
  );
}
const footerHashes = new Set(Object.values(footers).map((v) => JSON.stringify(v)));
results.headerFooterConsistent = footerHashes.size === 1;
results.consoleErrorsTotal = consoleErrors;
results.errorsBeforeNav = errorsBefore;

console.log(JSON.stringify(results, null, 2));
ws.close();
chrome.kill();
process.exit(0);
