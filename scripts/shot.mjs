// Screenshot the demo with the project's own Playwright and the system Chrome.
//   node scripts/shot.mjs "<url>" out.png [waitMs] [js-to-run-after-load]
import { chromium } from "playwright";

const [, , url, out, waitMs = "5000", script] = process.argv;
const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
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
