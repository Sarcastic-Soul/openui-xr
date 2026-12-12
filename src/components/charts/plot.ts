// Shared chart parts: number formatting, axis steps, the 3D plot box, the frame of
// axes and legends, bars, grid lines.
import { Content, Container, Text } from "@pmndrs/uikit";
import { BoxGeometry, CatmullRomCurve3, Color, CurvePath, Group, LineCurve3, Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry, Vector3, type BufferGeometry, type Curve } from "three";
import type { XRTheme } from "../../theme";
import type { XRContext } from "../../types";
import { textStyle } from "../kit";

// ─── Numbers ─────────────────────────────────────────────────────────────────

export function niceCeil(v: number): number {
  if (!(v > 0)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v - 1e-9) return m * p;
  return 10 * p;
}

export const STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

/**
 * An axis from `lo` to `hi` cut into four round steps (axis labels and grid lines use four), so
 * ticks read 0, 40, 80, 120, 160 rather than 0, 37.5, 75, 113, 150. `fromZero` keeps 0 as an end
 * when the data does not cross it.
 */
export function fourSteps(lo: number, hi: number, fromZero = true): { min: number; max: number } {
  if (fromZero) {
    lo = Math.min(lo, 0);
    hi = Math.max(hi, 0);
  }
  if (!(hi > lo)) hi = lo + 1;
  let p = Math.pow(10, Math.floor(Math.log10((hi - lo) / 4)));
  for (let guard = 0; guard < 40; guard++) {
    for (const m of STEPS) {
      const step = m * p;
      const min = Math.floor(lo / step + 1e-9) * step;
      if (min + 4 * step >= hi - 1e-9) return { min: Object.is(min, -0) ? 0 : min, max: min + 4 * step };
    }
    p *= 10;
  }
  return { min: lo, max: hi };
}

export function fmtNum(v: number): string {
  if (!Number.isFinite(v)) return "";
  const a = Math.abs(v);
  const trim = (n: number) => String(Number(n.toFixed(a >= 100 ? 0 : 1)));
  if (a >= 1e9) return `${trim(v / 1e9)}B`;
  if (a >= 1e6) return `${trim(v / 1e6)}M`;
  if (a >= 1e4) return `${trim(v / 1e3)}k`;
  return String(Number(v.toFixed(a < 10 ? 2 : a < 100 ? 1 : 0)));
}

export const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() && !isNaN(Number(v)) ? Number(v) : null);
export const strings = (v: unknown): string[] => (Array.isArray(v) ? v.map((x) => (x == null ? "" : String(x))) : []);

export type SeriesData = { name: string; values: (number | null)[] };
export function seriesOf(v: unknown): SeriesData[] {
  return (Array.isArray(v) ? v : [])
    .map((s) => (s as { props?: { category?: unknown; values?: unknown } })?.props)
    .filter((p): p is { category?: unknown; values?: unknown } => !!p)
    .map((p) => ({ name: String(p.category ?? ""), values: (Array.isArray(p.values) ? p.values : []).map(num) }));
}

// ─── 3D plumbing ─────────────────────────────────────────────────────────────

export const BOX = new BoxGeometry(1, 1, 1).translate(0.5, 0.5, 0.5);
export const SPHERE = new SphereGeometry(1, 20, 14);
export const FRAME_Z = 0.09; // meters of depth the plot reserves (bars stand 3 cm proud, hover lifts more)
export const BAR_DEPTH = 0.03;

/** A lit, slightly self-lit material whose color survives uikit's inherited `color`. */
export function solid(geometry: BufferGeometry, color: string, opacity = 1, depthWrite = true): Mesh<BufferGeometry, MeshStandardMaterial> {
  const material = new MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.02, emissive: color, emissiveIntensity: 0.22, transparent: opacity < 1, opacity });
  const mesh = new Mesh(geometry, material);
  const base = new Color(color);
  // uikit's Content writes the inherited text color into every mesh it holds; put ours back.
  mesh.onBeforeRender = () => {
    material.color.copy(base);
    material.opacity = opacity;
    material.depthWrite = depthWrite; // see-through fills must not hide what is behind them
  };
  mesh.userData.setColor = (c: string) => {
    base.set(c);
    material.emissive.set(c);
  };
  return mesh;
}

export function on(object: object, type: string, fn: () => void) {
  (object as { addEventListener(t: string, f: () => void): void }).addEventListener(type, fn);
}

export const ease = (cur: number, to: number, dt: number, ms = 140) => {
  const next = cur + (to - cur) * (1 - Math.exp(-dt / ms));
  return Math.abs(to - next) < 1e-4 ? to : next;
};

/**
 * The plot box: a uikit Content holding a Group in plot units, x in [0, aspect] and y in [0, 1];
 * z is in meters. An invisible frame mesh fixes the bounds, so growing geometry never rescales it.
 */
export class Plot {
  readonly content: Content;
  readonly group = new Group();
  private readonly frame: Mesh;
  aspect: number;
  constructor(aspect: number, props: ConstructorParameters<typeof Content>[0]) {
    this.aspect = aspect;
    this.content = new Content({ keepAspectRatio: false, depthAlign: "back", ...props });
    this.frame = new Mesh(new BoxGeometry(1, 1, FRAME_Z).translate(0.5, 0.5, FRAME_Z / 2), new MeshBasicMaterial({ visible: false }));
    this.frame.raycast = () => {};
    this.frame.scale.x = aspect;
    this.content.add(this.frame, this.group);
  }
  /** The laid-out width/height ratio, once uikit has measured the box. */
  measured(): number | undefined {
    const size = (this.content as unknown as { size?: { peek(): [number, number] | undefined } }).size?.peek();
    return size && size[0] > 0 && size[1] > 0 ? size[0] / size[1] : undefined;
  }
  setAspect(a: number) {
    this.aspect = a;
    this.frame.scale.x = a;
    this.refit();
  }
  /** Tell uikit the meshes changed (new meshes get clipping and render order; bounds re-measured). */
  refit() {
    (this.content as unknown as { debounceNotifyAncestorsChanged?: () => void }).debounceNotifyAncestorsChanged?.();
  }
  add(mesh: Mesh) {
    this.group.add(mesh);
    this.refit();
  }
  remove(mesh: Mesh) {
    this.group.remove(mesh);
    (mesh.material as MeshStandardMaterial).dispose();
    if (mesh.geometry !== BOX && mesh.geometry !== SPHERE) mesh.geometry.dispose();
  }
}

/** Chart scaffolding: hover readout, y axis, plot, x labels, legend. */
export class ChartFrame {
  readonly object: Container;
  readonly plotRow: Container;
  readonly readout: Text;
  readonly yAxis: Container;
  readonly xAxis: Container;
  readonly legend: Container;
  readonly caption: Text;
  private yLabels: Text[] = [];
  private xLabels: Text[] = [];
  private legendItems: { root: Container; dot: Container; label: Text }[] = [];
  constructor(private readonly theme: XRTheme, readonly plot: Plot, opts: { yAxisWidth?: number } = {}) {
    this.object = new Container({ flexDirection: "column", gap: 6, width: "100%" });
    this.readout = new Text({ ...textStyle(theme, "small"), text: " ", color: theme.color.muted });
    this.plotRow = new Container({ flexDirection: "row", width: "100%", gap: 8 });
    this.yAxis = new Container({ flexDirection: "column", justifyContent: "space-between", alignItems: "flex-end", width: opts.yAxisWidth ?? 44, flexShrink: 0 });
    this.plotRow.add(this.yAxis, plot.content);
    this.xAxis = new Container({ flexDirection: "row", width: "100%", paddingLeft: (opts.yAxisWidth ?? 44) + 8 });
    this.caption = new Text({ ...textStyle(theme, "small"), text: "", textAlign: "center", width: "100%" });
    this.legend = new Container({ flexDirection: "row", flexWrap: "wrap", gap: 14, justifyContent: "center", width: "100%" });
    this.object.add(this.readout, this.plotRow, this.xAxis, this.caption, this.legend);
  }
  setY(labels: string[]) {
    labels.forEach((l, i) => {
      if (!this.yLabels[i]) this.yAxis.add((this.yLabels[i] = new Text({ fontSize: 11, color: this.theme.color.muted, text: "" })));
      this.yLabels[i].setProperties({ text: l });
    });
    for (const t of this.yLabels.splice(labels.length)) t.removeFromParent();
  }
  setX(labels: string[], align: "center" | "spread" = "center") {
    const every = Math.ceil(labels.length / 12);
    labels.forEach((l, i) => {
      if (!this.xLabels[i]) this.xAxis.add((this.xLabels[i] = new Text({ fontSize: 11, color: this.theme.color.muted, text: "", flexGrow: 1, flexBasis: 0, minWidth: 0, wordBreak: "break-word" })));
      this.xLabels[i].setProperties({ text: i % every === 0 ? l : "", textAlign: align === "spread" ? (i === 0 ? "left" : i === labels.length - 1 ? "right" : "center") : "center" });
    });
    for (const t of this.xLabels.splice(labels.length)) t.removeFromParent();
  }
  setLegend(items: { label: string; color: string }[]) {
    items.forEach((item, i) => {
      let it = this.legendItems[i];
      if (!it) {
        const root = new Container({ flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 0 });
        const dot = new Container({ width: 10, height: 10, borderRadius: 3 });
        const label = new Text({ fontSize: 12, color: this.theme.color.text, text: "", wordBreak: "keep-all", flexShrink: 0 });
        root.add(dot, label);
        this.legend.add(root);
        this.legendItems[i] = it = { root, dot, label };
      }
      it.dot.setProperties({ backgroundColor: item.color });
      it.label.setProperties({ text: item.label });
    });
    for (const it of this.legendItems.splice(items.length)) it.root.removeFromParent();
    this.legend.setProperties({ display: items.length ? "flex" : "none" });
  }
  setCaption(text: string) {
    this.caption.setProperties({ text, display: text ? "flex" : "none" });
  }
  say(text: string) {
    this.readout.setProperties({ text: text || " " });
  }
}

/** A box mesh eased towards a target rectangle (plot units; depth in meters). */
export class Bar {
  readonly mesh: Mesh<BufferGeometry, MeshStandardMaterial>;
  cur = { x: 0, y: 0, w: 0, h: 0, z: 0 };
  to = { x: 0, y: 0, w: 0, h: 0, z: 0 };
  depth = BAR_DEPTH;
  constructor(color: string, opacity = 1) {
    this.mesh = solid(BOX, color, opacity);
  }
  /** Place it at once (new bars start from the baseline, not from the corner). */
  start(x: number, y: number, w: number, h: number, horizontal = false) {
    this.cur = horizontal ? { x, y, w: 0, h, z: 0 } : { x, y, w, h: 0, z: 0 };
    this.apply();
  }
  step(dt: number) {
    for (const k of ["x", "y", "w", "h", "z"] as const) this.cur[k] = ease(this.cur[k], this.to[k], dt);
    this.apply();
  }
  private apply() {
    this.mesh.position.set(this.cur.x, this.cur.y, this.cur.z);
    this.mesh.scale.set(Math.max(1e-4, this.cur.w), Math.max(1e-4, this.cur.h), this.depth);
  }
}

export function gridLines(plot: Plot, theme: XRTheme, count: number, store: Mesh[]) {
  while (store.length < count) {
    const m = solid(BOX, theme.color.border);
    m.raycast = () => {};
    store.push(m);
    plot.add(m);
  }
  store.forEach((m, i) => {
    m.visible = i < count;
    const y = count > 1 ? i / (count - 1) : 0;
    m.position.set(0, y - 0.002, 0);
    m.scale.set(plot.aspect, 0.004, 0.001);
  });
}

/** Watch the plot's laid-out shape and redraw when it changes, so circles stay round. */
export function trackAspect(ctx: XRContext, plot: Plot, redraw: () => void, extra?: (dt: number) => void) {
  ctx.onFrame((dt) => {
    const m = plot.measured();
    if (m && Math.abs(m - plot.aspect) / plot.aspect > 0.03) {
      plot.setAspect(m);
      redraw();
    }
    extra?.(dt);
  });
}

export function curveOf(points: Vector3[], variant: string | undefined): Curve<Vector3> {
  if (points.length < 2) return new LineCurve3(points[0] ?? new Vector3(), (points[0] ?? new Vector3()).clone().add(new Vector3(1e-3, 0, 0)));
  if (variant === "natural") return new CatmullRomCurve3(points, false, "centripetal");
  const path = new CurvePath<Vector3>();
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (variant === "step") {
      const mid = new Vector3(b.x, a.y, a.z);
      path.add(new LineCurve3(a, mid));
      path.add(new LineCurve3(mid, b));
    } else path.add(new LineCurve3(a, b));
  }
  return path;
}

// ─── Bar, line and area charts ───────────────────────────────────────────────

export type XYProps = { labels?: unknown; series?: unknown; variant?: string; xLabel?: string; yLabel?: string; height?: number };

export function domainOf(series: SeriesData[], n: number, stacked: boolean) {
  let lo = 0;
  let hi = 0;
  for (let i = 0; i < n; i++) {
    let pos = 0;
    let neg = 0;
    for (const s of series) {
      const v = s.values[i];
      if (v == null) continue;
      if (stacked) v >= 0 ? (pos += v) : (neg += v);
      else {
        hi = Math.max(hi, v);
        lo = Math.min(lo, v);
      }
    }
    if (stacked) {
      hi = Math.max(hi, pos);
      lo = Math.min(lo, neg);
    }
  }
  const { min, max } = fourSteps(lo, hi || 1);
  return { min, max, y: (v: number) => (v - min) / (max - min) };
}

export function axisLabels(min: number, max: number, steps = 4) {
  const out: string[] = [];
  for (let i = steps; i >= 0; i--) out.push(fmtNum(min + ((max - min) * i) / steps));
  return out;
}
