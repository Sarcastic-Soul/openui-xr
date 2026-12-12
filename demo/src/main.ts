import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { reversePainterSortStable } from "@pmndrs/uikit";
import { forwardHtmlEvents } from "@pmndrs/pointer-events";
import { createXRLibrary, createXRRenderer } from "../../src";
import { EDITS, SAMPLES } from "./samples";
import { enterXR, updateXRPointers } from "./xr";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const canvas = $<HTMLCanvasElement>("scene");
const statusEl = $("status");
const codeEl = $("code");

// ─── Scene ──────────────────────────────────────────────────────────────────
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.localClippingEnabled = true;
renderer.setTransparentSort(reversePainterSortStable);
renderer.xr.enabled = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color("#1b1917");
scene.add(new THREE.HemisphereLight("#fff6e8", "#2a2522", 2.2));
const sun = new THREE.DirectionalLight("#ffffff", 1.4);
sun.position.set(1.5, 3, 2);
scene.add(sun);
const floor = new THREE.GridHelper(12, 24, "#4a433e", "#2e2926");
scene.add(floor);

const camera = new THREE.PerspectiveCamera(48, 1, 0.01, 60);
camera.position.set(0.25, 1.35, 0.95);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 1.35, -0.9);
controls.enableDamping = true;

// ─── OpenUI XR ──────────────────────────────────────────────────────────────
const library = createXRLibrary();
const PIXEL = 0.0015; // meters per uikit pixel (the renderer's default pixelSize)
const panel = createXRRenderer({
  library,
  width: 820,
  pixelSize: PIXEL,
  maxHeight: new URLSearchParams(location.search).has("full") ? undefined : 1100,
  onAction: (event) => {
    status(`action: ${event.type} "${event.humanFriendlyMessage ?? ""}"`);
    console.info("[openui-xr] action", event);
  },
  onError: (errors) => errors.length && console.warn("[openui-xr]", errors),
});
panel.object.position.set(0, 2.05, -0.9);
scene.add(panel.object);

const events = forwardHtmlEvents(canvas, () => camera, scene);
// The wheel scrolls the panel when the pointer is over it, and zooms only over empty space.
panel.object.addEventListener("pointerenter" as never, () => (controls.enableZoom = false));
panel.object.addEventListener("pointerleave" as never, () => (controls.enableZoom = true));

function resize() {
  const w = innerWidth;
  const h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // Center the scene in the space the open dock leaves: right of it on wide screens, above it
  // where it is a bottom sheet (clicks follow: rays use this projection).
  const dockEl = document.querySelector<HTMLElement>(".dock");
  const open = !!dockEl && !dockEl.classList.contains("folded");
  const side = open && w > 900 ? dockEl!.offsetWidth + 16 : 0;
  const below = open && w <= 900 ? dockEl!.offsetHeight + 8 : 0;
  if (side || below) camera.setViewOffset(w, h, -side / 2, below / 2, w, h);
  else camera.clearViewOffset();
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
// On a narrow or portrait screen, start further back so the whole panel width fits.
if (innerWidth / innerHeight < 1.2) camera.position.z += 1.3 * (1.2 - innerWidth / innerHeight) + 0.4;

let last = performance.now();
renderer.setAnimationLoop((time) => {
  const delta = time - last;
  last = time;
  events.update();
  updateXRPointers(scene, time);
  panel.tick(delta);
  // A long answer (?full) can hang below the floor; hide the grid then, or its lines cut the panel.
  const height = (panel.panel.size.peek()?.[1] ?? 0) * PIXEL;
  floor.visible = panel.object.position.y - height > 0.02;
  if (!renderer.xr.isPresenting) controls.update();
  renderer.render(scene, camera);
});

// ─── Streaming: a saved answer replayed, or the model live ──────────────────
let run = 0;
function status(text: string) {
  statusEl.textContent = text;
}
function showCode(text: string) {
  codeEl.textContent = text;
  codeEl.scrollTop = codeEl.scrollHeight;
}

async function replay(program: string) {
  const id = ++run;
  let shown = "";
  const started = performance.now();
  // About model speed: a few characters every 18 ms.
  for (let i = 0; i < program.length; ) {
    if (id !== run) return;
    i = Math.min(program.length, i + 3 + Math.floor(Math.random() * 6));
    shown = program.slice(0, i);
    panel.update(shown, true);
    showCode(shown);
    status(`streaming ${shown.length} chars`);
    await new Promise((r) => setTimeout(r, 18));
  }
  panel.update(program, false);
  status(`replayed in ${((performance.now() - started) / 1000).toFixed(1)} s`);
}

/** Stream a saved edit-mode reply into the answer on screen, at model speed. */
async function replayEdit(patch: string) {
  const id = ++run;
  const started = performance.now();
  for (let i = 0; i < patch.length; ) {
    if (id !== run) return;
    i = Math.min(patch.length, i + 3 + Math.floor(Math.random() * 6));
    showCode(panel.edit(patch.slice(0, i), true));
    status(`editing: ${i} of ${patch.length} chars`);
    await new Promise((r) => setTimeout(r, 18));
  }
  showCode(panel.edit(patch, false));
  status(`edit applied in ${((performance.now() - started) / 1000).toFixed(1)} s`);
}

/** Ask the model; with `edit`, send the program on screen and merge the patch it returns. */
async function ask(prompt: string, edit = false) {
  const id = ++run;
  status(edit ? "asking for an edit…" : "asking the model…");
  const started = performance.now();
  const current = edit ? (panel.program() ?? "") : "";
  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(edit ? { prompt, current } : { prompt }),
  }).catch((e: Error) => e);
  if (res instanceof Error || !res.ok || !res.body) {
    status(res instanceof Error ? res.message : `${res.status}: ${(await res.text()).slice(0, 120)}`);
    return;
  }
  const model = res.headers.get("x-model") ?? "model";
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (id !== run) {
      void reader.cancel();
      return;
    }
    if (done) break;
    text += decoder.decode(value, { stream: true });
    if (edit) showCode(panel.edit(text, true));
    else {
      panel.update(text, true);
      showCode(text);
    }
    status(`${model}: ${text.length} chars`);
  }
  if (edit) showCode(panel.edit(text, false));
  else panel.update(text, false);
  status(`${model}: done in ${((performance.now() - started) / 1000).toFixed(1)} s`);
}

// The dock folds to its header (button in the header); on narrow screens it starts folded.
const dock = document.querySelector<HTMLElement>(".dock")!;
const fold = $<HTMLButtonElement>("fold");
const setFolded = (folded: boolean) => {
  dock.classList.toggle("folded", folded);
  fold.textContent = folded ? "Show" : "Hide";
  fold.setAttribute("aria-expanded", String(!folded));
  resize();
};
fold.addEventListener("click", () => setFolded(!dock.classList.contains("folded")));
setFolded(matchMedia("(max-width: 900px)").matches);
resize();

const select = $<HTMLSelectElement>("sample");
for (const name of Object.keys(SAMPLES)) select.add(new Option(name, name));
$("replay").addEventListener("click", () => void replay(SAMPLES[select.value]));
$("ask").addEventListener("click", () => {
  const prompt = $<HTMLTextAreaElement>("prompt").value.trim();
  if (prompt) void ask(prompt);
});
$("edit").addEventListener("click", () => {
  const prompt = $<HTMLTextAreaElement>("prompt").value.trim();
  if (prompt) void ask(prompt, true);
  else status("type what to change first");
});
const editButton = $<HTMLButtonElement>("replay-edit");
const syncEditButton = () => (editButton.disabled = !EDITS[select.value]);
select.addEventListener("change", syncEditButton);
editButton.addEventListener("click", () => {
  const patch = EDITS[select.value];
  if (patch) void replayEdit(patch);
});
$("stop").addEventListener("click", () => {
  run++;
  status("stopped");
});
$("vr").addEventListener("click", () => void enterXR(renderer, scene, camera).catch((e) => status(String(e))));

// Deep links for recordings: ?sample=<name>&autoplay
const params = new URLSearchParams(location.search);
const pick = params.get("sample");
if (pick && SAMPLES[pick]) select.value = pick;
if (params.has("autoplay"))
  void replay(SAMPLES[select.value]).then(async () => {
    if (params.has("edit") && EDITS[select.value]) await replayEdit(EDITS[select.value]);
  });
else panel.update(SAMPLES[select.value], false);
syncEditButton();
// ?edit (with ?sample and ?autoplay) applies the sample's saved edit after the replay.
(window as unknown as { openuiXR: unknown }).openuiXR = { panel, replay, replayEdit, ask, camera, controls, scene, SAMPLES, EDITS };
