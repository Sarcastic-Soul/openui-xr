// PieChart, RadialChart and SingleStackedBarChart: extruded slices that sweep open.
import { Container, Text } from "@pmndrs/uikit";
import { ExtrudeGeometry, Mesh, Shape } from "three";
import type { XRTheme } from "../../theme";
import { defineXRComponent } from "../../types";
import { textStyle } from "../kit";
import { fmtNum, num, strings, solid, on, ease, Plot, ChartFrame, Bar, trackAspect } from "./plot";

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
