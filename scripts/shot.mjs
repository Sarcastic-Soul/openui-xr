// Screenshot the demo with Playwright.
//   node scripts/shot.mjs <url | /path?query> out.png [waitMs] [js-to-run-after-load]
// Browser: Playwright's own Chromium (run `npx playwright install chromium` once), or an
// installed Chrome when CHROME_PATH is set. A path is resolved against http://localhost:$PORT
// (default 5301, the dev server's port).
import { chromium } from "playwright";

const [, , target, out, waitMs = "5000", script] = process.argv;
if (!target || !out) {
  console.error("usage: node scripts/shot.mjs <url|/path> <out.png> [waitMs] [js]");
  process.exit(1);
}
const url = /^https?:/.test(target) ? target : new URL(target, `http://localhost:${process.env.PORT || 5301}`).href;

// WebGL in a headless browser: software rendering through ANGLE works on every OS.
const args = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
if (process.platform === "linux") args.push("--no-sandbox");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && console.log(`console.${m.type()}:`, m.text().slice(0, 300)));
  page.on("response", (r) => r.status() >= 400 && console.log("http", r.status(), r.url()));
  page.on("pageerror", (e) => console.log("pageerror:", e.message.slice(0, 300)));
  await page.goto(url, { waitUntil: "load" });
  if (script) await page.evaluate(script);
  await page.waitForTimeout(Number(waitMs));
  await page.screenshot({ path: out });
  console.log("saved", out);
} finally {
  await browser.close();
}
