// WebXR for the demo: a real headset when the browser has one, otherwise Meta's IWER emulator
// (with its DevUI to move the head and controllers). Each controller gets a ray that clicks the
// uikit panel through @pmndrs/pointer-events.
import * as THREE from "three";
import { createRayPointer, type Pointer } from "@pmndrs/pointer-events";

const pointers: Pointer[] = [];

export async function enterXR(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
  const native = await navigator.xr?.isSessionSupported("immersive-vr").catch(() => false);
  if (!native) {
    const { XRDevice, metaQuest3 } = await import("iwer");
    const device = new XRDevice(metaQuest3);
    // Chrome exposes navigator.xr even with no headset: replace it with the emulated runtime.
    device.installRuntime({ forceInstall: true });
    const { DevUI } = await import("@iwer/devui");
    device.installDevUI(DevUI);
    // For scripted checks (scripts/vr-check.mjs): move a controller and pull its trigger.
    (window as unknown as { xrDevice: unknown }).xrDevice = device;
  }
  const session = await navigator.xr!.requestSession("immersive-vr", { optionalFeatures: ["local-floor"] });
  await renderer.xr.setSession(session);
  if (pointers.length) return;
  for (const i of [0, 1]) {
    const controller = renderer.xr.getController(i);
    scene.add(controller);
    const ray = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1.5)]),
      new THREE.LineBasicMaterial({ color: "#e4572e" }),
    );
    controller.add(ray);
    // A trigger pull is slower than a mouse click: allow 800 ms from press to release (default 300).
    const pointer = createRayPointer(() => camera, { current: controller }, {}, { clickThresholdMs: 800 });
    pointers.push(pointer);
    controller.addEventListener("selectstart", () => pointer.down({ button: 0, timeStamp: performance.now() }));
    controller.addEventListener("selectend", () => pointer.up({ button: 0, timeStamp: performance.now() }));
  }
}

export function updateXRPointers(scene: THREE.Scene, time: number) {
  for (const p of pointers) p.move(scene, { timeStamp: time });
}
