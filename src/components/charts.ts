// The charts, drawn as real 3D geometry inside a uikit Content box:
//   BarChart, HorizontalBarChart, LineChart, AreaChart, RadarChart (+ Series)
//   PieChart, RadialChart, SingleStackedBarChart (+ Slice)
//   ScatterChart (+ ScatterSeries, Point)
// Bars grow, lines draw along their path, areas rise, slices sweep open, points pop in; meshes
// are kept per data point, so a streaming answer animates from the last values to the new ones.
// Axes, labels and legends are ordinary uikit text around the plot.
import { Content, Container, Text } from "@pmndrs/uikit";
import {
  BoxGeometry,
  CatmullRomCurve3,
  Color,
  CurvePath,
  ExtrudeGeometry,
  Group,
  LineCurve3,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Shape,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  type BufferGeometry,
  type Curve,
} from "three";
import type { XRTheme } from "../theme";
import { defineXRComponent, type XRContext } from "../types";
import { Label, textStyle } from "./kit";

// ─── Numbers ─────────────────────────────────────────────────────────────────

export function niceCeil(v: number): number {
  if (!(v > 0)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v - 1e-9) return m * p;
  return 10 * p;
}

const STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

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

const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() && !isNaN(Number(v)) ? Number(v) : null);
const strings = (v: unknown): string[] => (Array.isArray(v) ? v.map((x) => (x == null ? "" : String(x))) : []);

type SeriesData = { name: string; values: (number | null)[] };
function seriesOf(v: unknown): SeriesData[] {
  return (Array.isArray(v) ? v : [])
    .map((s) => (s as { props?: { category?: unknown; values?: unknown } })?.props)
    .filter((p): p is { category?: unknown; values?: unknown } => !!p)
    .map((p) => ({ name: String(p.category ?? ""), values: (Array.isArray(p.values) ? p.values : []).map(num) }));
}

// ─── 3D plumbing ─────────────────────────────────────────────────────────────

const BOX = new BoxGeometry(1, 1, 1).translate(0.5, 0.5, 0.5);
const SPHERE = new SphereGeometry(1, 20, 14);
const SEP = " - ";
const FRAME_Z = 0.09; // meters of depth the plot reserves (bars stand 3 cm proud, hover lifts more)
const BAR_DEPTH = 0.03;

/** A lit, slightly self-lit material whose color survives uikit's inherited `color`. */
function solid(geometry: BufferGeometry, color: string, opacity = 1, depthWrite = true): Mesh<BufferGeometry, MeshStandardMaterial> {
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

function on(object: object, type: string, fn: () => void) {
  (object as { addEventListener(t: string, f: () => void): void }).addEventListener(type, fn);
}

const ease = (cur: number, to: number, dt: number, ms = 140) => {
  const next = cur + (to - cur) * (1 - Math.exp(-dt / ms));
  return Math.abs(to - next) < 1e-4 ? to : next;
};

/**
 * The plot box: a uikit Content holding a Group in plot units, x in [0, aspect] and y in [0, 1];
 * z is in meters. An invisible frame mesh fixes the bounds, so growing geometry never rescales it.
 */
class Plot {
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
class ChartFrame {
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
class Bar {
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

function gridLines(plot: Plot, theme: XRTheme, count: number, store: Mesh[]) {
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
function trackAspect(ctx: XRContext, plot: Plot, redraw: () => void, extra?: (dt: number) => void) {
  ctx.onFrame((dt) => {
    const m = plot.measured();
    if (m && Math.abs(m - plot.aspect) / plot.aspect > 0.03) {
      plot.setAspect(m);
      redraw();
    }
    extra?.(dt);
  });
}

// ─── Bar, line and area charts ───────────────────────────────────────────────

type XYProps = { labels?: unknown; series?: unknown; variant?: string; xLabel?: string; yLabel?: string; height?: number };

function domainOf(series: SeriesData[], n: number, stacked: boolean) {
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

function axisLabels(min: number, max: number, steps = 4) {
  const out: string[] = [];
  for (let i = steps; i >= 0; i--) out.push(fmtNum(min + ((max - min) * i) / steps));
  return out;
}

export const BarChart = defineXRComponent<XYProps>((ctx) => barChart(ctx, false));
export const HorizontalBarChart = defineXRComponent<XYProps>((ctx) => barChart(ctx, true));

function barChart(ctx: XRContext, horizontal: boolean) {
  const t = ctx.theme;
  const plot = new Plot(2.4, { flexGrow: 1, flexShrink: 1, minWidth: 0, height: 240 });
  const frame = new ChartFrame(t, plot, { yAxisWidth: horizontal ? 96 : 44 });
  const bars = new Map<string, Bar>();
  const grid: Mesh[] = [];
  let props: XYProps = {};
  const draw = () => {
    const labels = strings(props.labels);
    const series = seriesOf(props.series);
    const n = Math.max(labels.length, ...series.map((s) => s.values.length), 0);
    const stacked = props.variant === "stacked";
    const d = domainOf(series, n, stacked);
    if (horizontal) {
      plot.content.setProperties({ height: Math.max(120, Math.min(440, n * (stacked ? 30 : 18 + 12 * series.length))) });
      frame.setY(labels.slice(0, n));
      frame.yAxis.setProperties({ justifyContent: "space-around" });
      frame.setX(axisLabels(d.min, d.max).reverse(), "spread");
    } else {
      plot.content.setProperties({ height: props.height && props.height > 80 ? Math.min(props.height, 520) : 240 });
      frame.setY(axisLabels(d.min, d.max));
      frame.setX(labels.slice(0, n));
    }
    // Grid lines along the value axis (horizontal charts draw them as columns).
    if (!horizontal) gridLines(plot, t, 5, grid);
    else grid.forEach((g) => (g.visible = false));
    const A = plot.aspect;
    const span = horizontal ? 1 : A; // the category axis length
    const valueLen = horizontal ? A : 1;
    const slot = n ? span / n : span;
    const seen = new Set<string>();
    const base = d.y(0);
    for (let i = 0; i < n; i++) {
      let pos = 0;
      let neg = 0;
      series.forEach((s, si) => {
        const v = s.values[i];
        if (v == null) return;
        const key = `${si}:${i}`;
        seen.add(key);
        let bar = bars.get(key);
        const color = t.series[si % t.series.length];
        let from: number;
        let to: number;
        if (stacked) {
          from = v >= 0 ? pos : neg;
          to = from + v;
          v >= 0 ? (pos = to) : (neg = to);
        } else {
          from = 0;
          to = v;
        }
        const a = d.y(Math.min(from, to)) * valueLen;
        const len = Math.abs(d.y(to) - d.y(from)) * valueLen;
        const inner = stacked ? slot * 0.56 : slot * 0.76;
        const w = stacked ? inner : inner / Math.max(1, series.length);
        const off = slot * (stacked ? 0.22 : 0.12) + (stacked ? 0 : si * w);
        // Horizontal: categories run top to bottom.
        const c = horizontal ? 1 - (i + 1) * slot + off : i * slot + off;
        if (!bar) {
          bar = new Bar(color);
          bars.set(key, bar);
          plot.add(bar.mesh);
          if (horizontal) bar.start(base * valueLen, c, 0, w * 0.92, true);
          else bar.start(c, base * valueLen, w * 0.92, 0);
          const label = labels[i] ?? `#${i + 1}`;
          on(bar.mesh, "pointerenter", () => {
            const b = bars.get(key);
            if (b) b.to.z = 0.02;
            const cur = seriesOf(props.series)[si]?.values[i];
            frame.say(`${strings(props.labels)[i] ?? label} · ${s.name || "Value"}: ${cur == null ? "" : fmtNum(cur)}`);
          });
          on(bar.mesh, "pointerleave", () => {
            const b = bars.get(key);
            if (b) b.to.z = 0;
            frame.say("");
          });
        }
        bar.mesh.userData.setColor(color);
        if (horizontal) bar.to = { x: a, y: c, w: len, h: w * 0.92, z: bar.to.z };
        else bar.to = { x: c, y: a, w: w * 0.92, h: len, z: bar.to.z };
      });
    }
    for (const [key, bar] of bars) {
      if (!seen.has(key)) {
        plot.remove(bar.mesh);
        bars.delete(key);
      }
    }
    frame.setLegend(series.length > 1 || series[0]?.name ? series.map((s, i) => ({ label: s.name, color: t.series[i % t.series.length] })) : []);
    frame.setCaption([props.xLabel, props.yLabel].filter(Boolean).join(" / "));
  };
  trackAspect(ctx, plot, draw, (dt) => {
    for (const bar of bars.values()) bar.step(dt);
  });
  return {
    object: frame.object,
    update(p: XYProps) {
      props = p;
      draw();
    },
  };
}

/** Points of a series in plot units, with the curve style the variant asks for. */
function curveOf(points: Vector3[], variant: string | undefined): Curve<Vector3> {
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

export const LineChart = defineXRComponent<XYProps>((ctx) => lineChart(ctx, false));
export const AreaChart = defineXRComponent<XYProps>((ctx) => lineChart(ctx, true));

function lineChart(ctx: XRContext, area: boolean) {
  const t = ctx.theme;
  const plot = new Plot(2.4, { flexGrow: 1, flexShrink: 1, minWidth: 0, height: 240 });
  const frame = new ChartFrame(t, plot);
  const grid: Mesh[] = [];
  type Line = { key: string; tube?: Mesh; fill?: Mesh; dots: Mesh[]; reveal: number; count: number };
  const lines: Line[] = [];
  let props: XYProps = {};
  const draw = () => {
    const labels = strings(props.labels);
    const series = seriesOf(props.series);
    const n = Math.max(labels.length, ...series.map((s) => s.values.length), 0);
    const d = domainOf(series, n, false);
    plot.content.setProperties({ height: props.height && props.height > 80 ? Math.min(props.height, 520) : 240 });
    frame.setY(axisLabels(d.min, d.max));
    frame.setX(labels.slice(0, n), "spread");
    gridLines(plot, t, 5, grid);
    const A = plot.aspect;
    const x = (i: number) => (n > 1 ? (i / (n - 1)) * A : A / 2);
    series.forEach((s, si) => {
      const color = t.series[si % t.series.length];
      // Areas are layered in depth (first series in front); every line rides in front of them.
      const z = area ? 0.004 + (series.length - 1 - si) * 0.012 : 0.012;
      const lineZ = area ? 0.012 + series.length * 0.012 : z;
      const pts = s.values.map((v, i) => (v == null ? null : new Vector3(x(i), d.y(v), lineZ))).filter((p): p is Vector3 => !!p);
      const key = JSON.stringify([pts.map((p) => [p.x.toFixed(4), p.y.toFixed(4)]), props.variant, A.toFixed(3)]);
      let line = lines[si];
      if (!line) lines[si] = line = { key: "", dots: [], reveal: 0, count: 0 };
      if (line.key === key) return;
      line.key = key;
      const grew = pts.length > line.count;
      const kept = line.count && pts.length ? Math.min(1, line.count / pts.length) : 0;
      line.count = pts.length;
      if (line.tube) plot.remove(line.tube);
      if (line.fill) plot.remove(line.fill);
      line.tube = line.fill = undefined;
      if (pts.length === 0) return;
      const curve = curveOf(pts, props.variant);
      const segments = Math.max(24, pts.length * (props.variant === "natural" ? 16 : 6));
      line.tube = solid(new TubeGeometry(curve, segments, area ? 0.007 : 0.011, 8, false), color);
      line.tube.raycast = () => {};
      plot.add(line.tube);
      if (area) {
        const base = d.y(Math.max(d.min, 0));
        const outline = curve.getPoints(segments);
        const shape = new Shape([new Vector2(outline[0].x, base), ...outline.map((p) => new Vector2(p.x, p.y)), new Vector2(outline[outline.length - 1].x, base)]);
        const geom = new ExtrudeGeometry(shape, { depth: 0.01, bevelEnabled: false, curveSegments: 1 });
        geom.translate(0, -base, z - 0.005);
        line.fill = solid(geom, color, 0.5, false);
        line.fill.position.y = base;
        line.fill.scale.y = line.reveal ? 1 : 0.001;
        plot.add(line.fill);
      }
      // Reveal the new part of the line (a streaming answer adds points at the end).
      line.reveal = grew ? kept : 1;
      // Dots at the data points.
      pts.forEach((p, i) => {
        let dot = line!.dots[i];
        if (!dot) {
          dot = solid(SPHERE, color);
          dot.scale.setScalar(0.0001);
          line!.dots[i] = dot;
          plot.add(dot);
          const idx = i;
          on(dot, "pointerenter", () => {
            const v = seriesOf(props.series)[si]?.values.filter((x) => x != null)[idx];
            frame.say(`${strings(props.labels)[idx] ?? ""} · ${s.name || "Value"}: ${v == null ? "" : fmtNum(v as number)}`);
          });
          on(dot, "pointerleave", () => frame.say(""));
        }
        dot.position.copy(p);
        dot.userData.setColor(color);
      });
      for (const dot of line.dots.splice(pts.length)) plot.remove(dot);
    });
    for (const line of lines.splice(series.length)) {
      if (line.tube) plot.remove(line.tube);
      if (line.fill) plot.remove(line.fill);
      for (const dot of line.dots) plot.remove(dot);
    }
    frame.setLegend(series.length > 1 || series[0]?.name ? series.map((s, i) => ({ label: s.name, color: t.series[i % t.series.length] })) : []);
    frame.setCaption([props.xLabel, props.yLabel].filter(Boolean).join(" / "));
  };
  trackAspect(ctx, plot, draw, (dt) => {
    for (const line of lines) {
      line.reveal = ease(line.reveal, 1, dt, 260);
      if (line.tube) {
        const total = line.tube.geometry.index?.count ?? 0;
        const visible = Math.floor((total * line.reveal) / 6) * 6;
        line.tube.geometry.setDrawRange(0, visible);
      }
      if (line.fill) line.fill.scale.y = ease(line.fill.scale.y, 1, dt, 220);
      line.dots.forEach((dot, i) => {
        const shown = line.count <= 1 || i / (line.count - 1) <= line.reveal + 1e-3;
        const s = ease(dot.scale.x, shown ? 0.022 : 0.0001, dt, 90);
        dot.scale.set(s, s, s);
      });
    }
  });
  return {
    object: frame.object,
    update(p: XYProps) {
      props = p;
      draw();
    },
  };
}

// ─── Radar ───────────────────────────────────────────────────────────────────

export const RadarChart = defineXRComponent<{ labels?: unknown; series?: unknown }>((ctx) => {
  const t = ctx.theme;
  const size = 320;
  const plot = new Plot(1, { width: size, height: size });
  const object = new Container({ flexDirection: "column", gap: 6, width: "100%", alignItems: "center" });
  const readout = new Text({ ...textStyle(t, "small"), text: " " });
  const stage = new Container({ width: size + 140, height: size, alignItems: "center", justifyContent: "center" });
  stage.add(plot.content);
  const legend = new Container({ flexDirection: "row", flexWrap: "wrap", gap: 14, justifyContent: "center" });
  object.add(readout, stage, legend);
  const web: Mesh[] = [];
  const shapes: { mesh?: Mesh; key: string; grow: number }[] = [];
  const labels: Text[] = [];
  const legendItems: Container[] = [];
  const C = new Vector3(0.5, 0.5, 0);
  const R = 0.42;
  ctx.onFrame((dt) => {
    for (const s of shapes) {
      s.grow = ease(s.grow, 1, dt, 200);
      s.mesh?.scale.setScalar(Math.max(0.001, s.grow));
    }
  });
  const point = (i: number, n: number, r: number) => {
    const a = Math.PI / 2 - (i / n) * Math.PI * 2;
    return new Vector3(C.x + Math.cos(a) * r, C.y + Math.sin(a) * r, 0);
  };
  return {
    object,
    update(p) {
      const names = strings(p.labels);
      const series = seriesOf(p.series);
      const n = Math.max(3, names.length);
      const max = niceCeil(Math.max(1, ...series.flatMap((s) => s.values.map((v) => v ?? 0))));
      // The web: rings and spokes as thin tubes.
      const webKey = `${n}`;
      if (web[0]?.userData.key !== webKey) {
        for (const m of web.splice(0)) plot.remove(m);
        for (let ring = 1; ring <= 4; ring++) {
          const pts = Array.from({ length: n + 1 }, (_, i) => point(i % n, n, (R * ring) / 4));
          const m = solid(new TubeGeometry(curveOf(pts, "linear"), n * 4, 0.0025, 4, true), t.color.border);
          m.raycast = () => {};
          m.userData.key = webKey;
          web.push(m);
          plot.add(m);
        }
        for (let i = 0; i < n; i++) {
          const m = solid(new TubeGeometry(new LineCurve3(C, point(i, n, R)), 2, 0.0022, 4), t.color.border);
          m.raycast = () => {};
          m.userData.key = webKey;
          web.push(m);
          plot.add(m);
        }
      }
      series.forEach((s, si) => {
        const color = t.series[si % t.series.length];
        const pts = Array.from({ length: n }, (_, i) => point(i, n, (R * Math.max(0, s.values[i] ?? 0)) / max).sub(C));
        const key = JSON.stringify(pts.map((q) => [q.x.toFixed(4), q.y.toFixed(4)]));
        let shape = shapes[si];
        if (!shape) shapes[si] = shape = { key: "", grow: 0 };
        if (shape.key === key) return;
        shape.key = key;
        if (shape.mesh) plot.remove(shape.mesh);
        const geom = new ExtrudeGeometry(new Shape(pts.map((q) => new Vector2(q.x, q.y))), { depth: 0.006, bevelEnabled: false });
        shape.mesh = solid(geom, color, 0.45, false);
        shape.mesh.position.set(C.x, C.y, 0.006 + si * 0.01);
        shape.mesh.scale.setScalar(Math.max(0.001, shape.grow));
        on(shape.mesh, "pointerenter", () => readout.setProperties({ text: `${s.name}: ${s.values.map((v, i) => `${names[i] ?? i + 1} ${v ?? "–"}`).join(", ")}` }));
        on(shape.mesh, "pointerleave", () => readout.setProperties({ text: " " }));
        plot.add(shape.mesh);
      });
      for (const s of shapes.splice(series.length)) if (s.mesh) plot.remove(s.mesh);
      // Axis labels around the web.
      names.forEach((name, i) => {
        if (!labels[i]) stage.add((labels[i] = new Text({ fontSize: 12, color: t.color.text, positionType: "absolute", text: "", width: 120, textAlign: "center" })));
        const q = point(i, n, R + 0.08);
        labels[i].setProperties({ text: name, positionLeft: 70 + q.x * size - 60, positionTop: (1 - q.y) * size - 8 });
      });
      for (const l of labels.splice(names.length)) l.removeFromParent();
      series.forEach((s, i) => {
        if (!legendItems[i]) {
          const root = new Container({ flexDirection: "row", alignItems: "center", gap: 6 });
          root.add(new Container({ width: 10, height: 10, borderRadius: 3 }), new Text({ fontSize: 12, color: t.color.text, text: "" }));
          legend.add((legendItems[i] = root));
        }
        const [dot, label] = legendItems[i].children as unknown as [Container, Text];
        dot.setProperties({ backgroundColor: t.series[i % t.series.length] });
        label.setProperties({ text: s.name });
      });
      for (const l of legendItems.splice(series.length)) l.removeFromParent();
    },
  };
});

// ─── Pie, radial and single stacked bar ──────────────────────────────────────

type SliceProps = { labels?: unknown; values?: unknown };

/** Labels and values, taken from the plucked arrays or from Slice elements. */
function slicesOf(p: SliceProps): { label: string; value: number }[] {
  const values = Array.isArray(p.values) ? p.values : [];
  const labels = strings(p.labels);
  if (values.length && values.every((v) => (v as { props?: unknown })?.props)) {
    return values.map((v) => (v as { props: { category?: unknown; value?: unknown } }).props).map((s) => ({ label: String(s.category ?? ""), value: Math.max(0, num(s.value) ?? 0) }));
  }
  return values.map((v, i) => ({ label: labels[i] ?? `#${i + 1}`, value: Math.max(0, num(v) ?? 0) }));
}

function arcShape(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number): Shape {
  const shape = new Shape();
  shape.moveTo(cx + Math.cos(a0) * r1, cy + Math.sin(a0) * r1);
  shape.absarc(cx, cy, r1, a0, a1, false);
  if (r0 > 0) {
    shape.lineTo(cx + Math.cos(a1) * r0, cy + Math.sin(a1) * r0);
    shape.absarc(cx, cy, r0, a1, a0, true);
  } else shape.lineTo(cx, cy);
  shape.closePath();
  return shape;
}

function sliceLegend(t: XRTheme) {
  const object = new Container({ flexDirection: "column", gap: 8, flexGrow: 1, flexShrink: 1, minWidth: 0, justifyContent: "center" });
  const rows: { root: Container; dot: Container; label: Text; value: Text }[] = [];
  return {
    object,
    set(items: { label: string; value: number; color: string }[], total: number) {
      items.forEach((it, i) => {
        let row = rows[i];
        if (!row) {
          const root = new Container({ flexDirection: "row", alignItems: "flex-start", gap: 8 });
          const dot = new Container({ width: 10, height: 10, borderRadius: 3, flexShrink: 0, marginTop: 4 });
          const texts = new Container({ flexDirection: "column", flexShrink: 1, minWidth: 0 });
          const label = new Text({ fontSize: 13, color: t.color.text, text: "", wordBreak: "break-word" });
          const value = new Text({ fontSize: 12, color: t.color.muted, text: "" });
          texts.add(label, value);
          root.add(dot, texts);
          object.add(root);
          rows[i] = row = { root, dot, label, value };
        }
        row.dot.setProperties({ backgroundColor: it.color });
        row.label.setProperties({ text: it.label });
        row.value.setProperties({ text: `${fmtNum(it.value)}${total > 0 ? ` (${Math.round((it.value / total) * 100)}%)` : ""}` });
      });
      for (const r of rows.splice(items.length)) r.root.removeFromParent();
    },
  };
}

export const PieChart = defineXRComponent<SliceProps & { variant?: "pie" | "donut"; appearance?: "circular" | "semiCircular" }>((ctx) => {
  const t = ctx.theme;
  const plot = new Plot(1, { width: 260, height: 260 });
  const readout = new Text({ ...textStyle(t, "small"), text: " " });
  const row = new Container({ flexDirection: "row", gap: 24, alignItems: "center", width: "100%" });
  const legend = sliceLegend(t);
  row.add(plot.content, legend.object);
  const object = new Container({ flexDirection: "column", gap: 6, width: "100%" });
  object.add(readout, row);
  type S = { mesh?: Mesh; a0: number; a1: number; to0: number; to1: number; lift: number; liftTo: number; color: string };
  const slices: S[] = [];
  let shape = { semi: false, donut: false };
  const build = (s: S) => {
    if (s.mesh) {
      s.mesh.geometry.dispose();
    }
    const semi = shape.semi;
    const cx = semi ? 1 : 0.5;
    const cy = semi ? 0.04 : 0.5;
    const r1 = semi ? 0.94 : 0.46;
    const r0 = shape.donut ? r1 * 0.56 : 0;
    const geom = new ExtrudeGeometry(arcShape(0, 0, r0, r1, s.a0, Math.max(s.a0 + 1e-4, s.a1)), { depth: 0.024, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 48 });
    if (!s.mesh) {
      s.mesh = solid(geom, s.color);
      plot.add(s.mesh);
    } else s.mesh.geometry = geom;
    const mid = (s.a0 + s.a1) / 2;
    s.mesh.position.set(cx + Math.cos(mid) * s.lift, cy + Math.sin(mid) * s.lift, s.lift * 0.6);
  };
  ctx.onFrame((dt) => {
    for (const s of slices) {
      const a0 = ease(s.a0, s.to0, dt, 160);
      const a1 = ease(s.a1, s.to1, dt, 160);
      const lift = ease(s.lift, s.liftTo, dt, 90);
      if (a0 !== s.a0 || a1 !== s.a1 || lift !== s.lift || !s.mesh) {
        s.a0 = a0;
        s.a1 = a1;
        s.lift = lift;
        build(s);
      }
    }
  });
  return {
    object,
    update(p) {
      const data = slicesOf(p);
      const total = data.reduce((a, b) => a + b.value, 0);
      const semi = p.appearance === "semiCircular";
      const donut = p.variant === "donut";
      if (semi !== shape.semi || donut !== shape.donut) {
        shape = { semi, donut };
        plot.setAspect(semi ? 2 : 1);
        plot.content.setProperties(semi ? { width: 320, height: 160 } : { width: 260, height: 260 });
        for (const s of slices) build(s);
      }
      const sweep = semi ? Math.PI : Math.PI * 2;
      const start = semi ? Math.PI : Math.PI / 2;
      let acc = 0;
      data.forEach((d, i) => {
        const color = t.series[i % t.series.length];
        const from = start - (total ? (acc / total) * sweep : 0);
        acc += d.value;
        const to = start - (total ? (acc / total) * sweep : 0);
        let s = slices[i];
        if (!s) {
          s = slices[i] = { a0: from, a1: from, to0: from, to1: from, lift: 0, liftTo: 0, color };
          build(s);
          const idx = i;
          on(s.mesh!, "pointerenter", () => {
            slices[idx].liftTo = 0.035;
            const cur = slicesOf(p);
            const tot = cur.reduce((a, b) => a + b.value, 0);
            readout.setProperties({ text: `${cur[idx]?.label}: ${fmtNum(cur[idx]?.value ?? 0)}${tot ? ` (${Math.round(((cur[idx]?.value ?? 0) / tot) * 100)}%)` : ""}` });
          });
          on(s.mesh!, "pointerleave", () => {
            slices[idx].liftTo = 0;
            readout.setProperties({ text: " " });
          });
        }
        // Angles run clockwise: the slice spans [to, from].
        s.to0 = to;
        s.to1 = from;
        s.color = color;
        s.mesh?.userData.setColor(color);
      });
      for (const s of slices.splice(data.length)) if (s.mesh) plot.remove(s.mesh);
      legend.set(
        data.map((d, i) => ({ ...d, color: t.series[i % t.series.length] })),
        total,
      );
    },
  };
});

export const RadialChart = defineXRComponent<SliceProps>((ctx) => {
  const t = ctx.theme;
  const plot = new Plot(1, { width: 260, height: 260 });
  const row = new Container({ flexDirection: "row", gap: 24, alignItems: "center", width: "100%" });
  const legend = sliceLegend(t);
  row.add(plot.content, legend.object);
  type R = { mesh?: Mesh; track?: Mesh; frac: number; to: number; ring: number; rings: number };
  const rings: R[] = [];
  const SWEEP = Math.PI * 1.5;
  const geometryFor = (r: R, frac: number) => {
    const w = Math.min(0.06, 0.34 / Math.max(1, r.rings));
    const r1 = 0.47 - r.ring * (w + 0.012);
    const a0 = Math.PI / 2;
    return new ExtrudeGeometry(arcShape(0.5, 0.5, r1 - w, r1, a0 - Math.max(1e-4, frac) * SWEEP, a0), { depth: 0.022, bevelEnabled: false, curveSegments: 64 });
  };
  ctx.onFrame((dt) => {
    for (const r of rings) {
      const f = ease(r.frac, r.to, dt, 200);
      if (f !== r.frac && r.mesh) {
        r.frac = f;
        r.mesh.geometry.dispose();
        r.mesh.geometry = geometryFor(r, f);
      }
    }
  });
  return {
    object: row,
    update(p) {
      const data = slicesOf(p);
      const max = Math.max(1e-9, ...data.map((d) => d.value));
      data.forEach((d, i) => {
        const color = t.series[i % t.series.length];
        let r = rings[i];
        const layoutChanged = !r || r.rings !== data.length;
        if (!r) r = rings[i] = { frac: 0, to: 0, ring: i, rings: data.length };
        r.ring = i;
        r.rings = data.length;
        r.to = d.value / max;
        if (layoutChanged) {
          if (r.track) plot.remove(r.track);
          r.track = solid(geometryFor(r, 1), t.color.sunk);
          r.track.position.z = -0.012;
          r.track.raycast = () => {};
          plot.add(r.track);
          if (r.mesh) {
            r.mesh.geometry.dispose();
            r.mesh.geometry = geometryFor(r, r.frac);
          }
        }
        if (!r.mesh) {
          r.mesh = solid(geometryFor(r, r.frac), color);
          plot.add(r.mesh);
        }
        r.mesh.userData.setColor(color);
      });
      for (const r of rings.splice(data.length)) {
        if (r.mesh) plot.remove(r.mesh);
        if (r.track) plot.remove(r.track);
      }
      legend.set(
        data.map((d, i) => ({ ...d, color: t.series[i % t.series.length] })),
        data.reduce((a, b) => a + b.value, 0),
      );
    },
  };
});

export const SingleStackedBarChart = defineXRComponent<SliceProps>((ctx) => {
  const t = ctx.theme;
  const plot = new Plot(14, { width: "100%", height: 44 });
  const frame = new ChartFrame(t, plot, { yAxisWidth: 0 });
  frame.yAxis.setProperties({ display: "none" });
  frame.xAxis.setProperties({ display: "none" });
  const bars: Bar[] = [];
  let props: SliceProps = {};
  const draw = () => {
    const data = slicesOf(props);
    const total = data.reduce((a, b) => a + b.value, 0);
    const A = plot.aspect;
    let acc = 0;
    data.forEach((d, i) => {
      const color = t.series[i % t.series.length];
      let bar = bars[i];
      const x = total ? (acc / total) * A : 0;
      const w = total ? (d.value / total) * A : 0;
      acc += d.value;
      if (!bar) {
        bar = bars[i] = new Bar(color);
        bar.depth = 0.024;
        bar.start(x, 0, 0, 1, true);
        plot.add(bar.mesh);
        const idx = i;
        on(bar.mesh, "pointerenter", () => {
          const cur = slicesOf(props);
          const tot = cur.reduce((a, b) => a + b.value, 0);
          frame.say(`${cur[idx]?.label}: ${fmtNum(cur[idx]?.value ?? 0)}${tot ? ` (${Math.round(((cur[idx]?.value ?? 0) / tot) * 100)}%)` : ""}`);
          bars[idx].to.z = 0.015;
        });
        on(bar.mesh, "pointerleave", () => {
          frame.say("");
          bars[idx].to.z = 0;
        });
      }
      bar.mesh.userData.setColor(color);
      bar.to = { x: x + 0.004, y: 0, w: Math.max(0, w - 0.008), h: 1, z: bar.to.z };
    });
    for (const b of bars.splice(data.length)) plot.remove(b.mesh);
    frame.setLegend(data.map((d, i) => ({ label: `${d.label} ${total ? Math.round((d.value / total) * 100) : 0}%`, color: t.series[i % t.series.length] })));
  };
  trackAspect(ctx, plot, draw, (dt) => {
    for (const b of bars) b.step(dt);
  });
  return {
    object: frame.object,
    update(p) {
      props = p;
      draw();
    },
  };
});

// ─── Scatter ─────────────────────────────────────────────────────────────────

export const ScatterChart = defineXRComponent<{ datasets?: unknown; xLabel?: string; yLabel?: string }>((ctx) => {
  const t = ctx.theme;
  const plot = new Plot(2.4, { flexGrow: 1, flexShrink: 1, minWidth: 0, height: 260 });
  const frame = new ChartFrame(t, plot);
  const grid: Mesh[] = [];
  const dots = new Map<string, { mesh: Mesh; stem?: Mesh; to: Vector3; s: number }>();
  let props: { datasets?: unknown; xLabel?: string; yLabel?: string } = {};
  const draw = () => {
    const sets = (Array.isArray(props.datasets) ? props.datasets : [])
      .map((d) => (d as { props?: { name?: unknown; points?: unknown } })?.props)
      .filter((d): d is { name?: unknown; points?: unknown } => !!d)
      .map((d) => ({
        name: String(d.name ?? ""),
        points: (Array.isArray(d.points) ? d.points : [])
          .map((pt) => (pt as { props?: { x?: unknown; y?: unknown; z?: unknown } })?.props)
          .filter(Boolean)
          .map((pt) => ({ x: num(pt!.x), y: num(pt!.y), z: num(pt!.z) }))
          .filter((pt): pt is { x: number; y: number; z: number | null } => pt.x != null && pt.y != null),
      }));
    const all = sets.flatMap((s) => s.points);
    // Fit each axis to the data on round steps (a rating axis should not start at 0).
    const range = (vals: number[]) => (vals.length ? fourSteps(Math.min(...vals), Math.max(...vals), false) : { min: 0, max: 1 });
    const xr = range(all.map((p) => p.x));
    const yr = range(all.map((p) => p.y));
    const zs = all.map((p) => p.z).filter((z): z is number => z != null);
    const zMax = zs.length ? Math.max(...zs.map(Math.abs), 1e-9) : 0;
    frame.setY(axisLabels(yr.min, yr.max));
    frame.setX(axisLabels(xr.min, xr.max).reverse(), "spread");
    gridLines(plot, t, 5, grid);
    const A = plot.aspect;
    const seen = new Set<string>();
    sets.forEach((s, si) => {
      const color = t.series[si % t.series.length];
      s.points.forEach((pt, i) => {
        const key = `${si}:${i}`;
        seen.add(key);
        // z (if given) becomes real depth: up to 7 cm in front of the plot.
        const depth = pt.z != null && zMax ? 0.012 + (Math.abs(pt.z) / zMax) * 0.07 : 0.014;
        const to = new Vector3(((pt.x - xr.min) / (xr.max - xr.min)) * A, (pt.y - yr.min) / (yr.max - yr.min), depth);
        let dot = dots.get(key);
        if (!dot) {
          dot = { mesh: solid(SPHERE, color, 0.92), to, s: 0 };
          dot.mesh.scale.setScalar(0.0001);
          dot.mesh.position.copy(to);
          dots.set(key, dot);
          plot.add(dot.mesh);
          on(dot.mesh, "pointerenter", () => frame.say(`${s.name}: x ${fmtNum(pt.x)}, y ${fmtNum(pt.y)}${pt.z != null ? `, z ${fmtNum(pt.z)}` : ""}`));
          on(dot.mesh, "pointerleave", () => frame.say(""));
        }
        dot.to = to;
        dot.mesh.userData.setColor(color);
        if (zs.length) {
          if (!dot.stem) {
            dot.stem = solid(BOX, color, 0.35);
            dot.stem.raycast = () => {};
            plot.add(dot.stem);
          }
        } else if (dot.stem) {
          plot.remove(dot.stem);
          dot.stem = undefined;
        }
      });
    });
    for (const [key, dot] of dots) {
      if (seen.has(key)) continue;
      plot.remove(dot.mesh);
      if (dot.stem) plot.remove(dot.stem);
      dots.delete(key);
    }
    frame.setLegend(sets.length > 1 || sets[0]?.name ? sets.map((s, i) => ({ label: s.name, color: t.series[i % t.series.length] })) : []);
    frame.setCaption([props.xLabel, props.yLabel].filter(Boolean).join(" / "));
  };
  trackAspect(ctx, plot, draw, (dt) => {
    for (const dot of dots.values()) {
      dot.s = ease(dot.s, 0.024, dt, 120);
      dot.mesh.position.lerp(dot.to, 1 - Math.exp(-dt / 140));
      dot.mesh.scale.setScalar(Math.max(0.0001, dot.s));
      if (dot.stem) {
        dot.stem.position.set(dot.mesh.position.x - 0.002, dot.mesh.position.y - 0.002, 0);
        dot.stem.scale.set(0.004, 0.004, Math.max(0.0001, dot.mesh.position.z));
      }
    }
  });
  return {
    object: frame.object,
    update(p) {
      props = p;
      draw();
    },
  };
});
