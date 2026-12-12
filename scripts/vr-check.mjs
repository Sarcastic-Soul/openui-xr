// The VR path end to end: start the emulated headset (IWER), aim the right controller's ray at a
// panel button, pull the trigger, and check the button's action reached the app. Leaves a
// screenshot with the IWER DevUI visible. Needs the dev server running (npm run dev).
//   node scripts/vr-check.mjs [out.png]
// Browser as in scripts/shot.mjs: Playwright's Chromium, or CHROME_PATH.
import { chromium } from "playwright";

const out = process.argv[2] ?? "vr-check.png";
const base = `http://localhost:${process.env.PORT || 5301}`;
const args = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
if (process.platform === "linux") args.push("--no-sandbox");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args });
let ok = false;
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const actions = [];
  page.on("console", (m) => {
    if (m.text().startsWith("[openui-xr] action")) actions.push(m.text());
    else if (m.type() === "error") console.log("console.error:", m.text().slice(0, 200));
  });
  await page.goto(`${base}/?sample=Welcome%20card`);
  await page.waitForTimeout(4000);
  await page.click("#vr"); // a real user gesture starts the session
  await page.waitForFunction(() => !!window.xrDevice && window.openuiXR, null, { timeout: 15000 });
  await page.waitForTimeout(1500);

  const aimed = await page.evaluate(async () => {
    const { panel } = window.openuiXR;
    const device = window.xrDevice;
    const frame = () => new Promise((r) => setTimeout(r, 120));
    // The button's center in world space.
    let button;
    panel.object.traverse((o) => {
      if (!button && o.properties?.peek?.()?.text === "Try a chart") button = o.parent;
    });
    if (!button) return { error: "no button" };
    button.updateWorldMatrix(true, false);
    const target = { x: button.matrixWorld.elements[12], y: button.matrixWorld.elements[13], z: button.matrixWorld.elements[14] };
    // Put the right controller below and in front of the head, pointing at the button.
    const from = { x: 0.15, y: 1.25, z: -0.25 };
    // Take the controllers over from the DevUI (it then shows the scripted pose and trigger).
    device.controlMode = "programmatic";
    const controller = device.controllers.right;
    controller.position.set(from.x, from.y, from.z);
    let d = { x: target.x - from.x, y: target.y - from.y, z: target.z - from.z };
    const len = Math.hypot(d.x, d.y, d.z);
    d = { x: d.x / len, y: d.y / len, z: d.z / len };
    // The rotation taking the controller's forward (0, 0, -1) to d: the axis is forward x d =
    // (d.y, -d.x, 0), and w = 1 + forward . d (normalized below).
    const q = { x: d.y, y: -d.x, z: 0, w: 1 - d.z };
    const n = Math.hypot(q.x, q.y, q.z, q.w);
    controller.quaternion.set(q.x / n, q.y / n, q.z / n, q.w / n);
    device.notifyStateChange();
    for (let i = 0; i < 6; i++) await frame();
    controller.updateButtonValue("trigger", 1);
    device.notifyStateChange();
    await frame();
    controller.updateButtonValue("trigger", 0);
    device.notifyStateChange();
    for (let i = 0; i < 6; i++) await frame();
    // Hand control back so the DevUI panels show in the screenshot (they keep the scripted pose).
    device.controlMode = "manual";
    for (let i = 0; i < 6; i++) await frame();
    return { target, status: document.getElementById("status").textContent };
  });
  console.log("aimed at", JSON.stringify(aimed.target ?? aimed), "status:", aimed.status);
  await page.waitForTimeout(500);
  await page.screenshot({ path: out });
  ok = actions.some((a) => a.includes("Try a chart") || a.includes("Show me a chart")) || /continue_conversation/.test(aimed.status ?? "");
  console.log(ok ? "PASS: the controller trigger fired the button's action" : "FAIL: no action", actions.slice(0, 2).join(" | "));
  console.log("saved", out);
} finally {
  await browser.close();
}
process.exit(ok ? 0 : 1);
