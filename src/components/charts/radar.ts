// RadarChart: a web of tubes with extruded series polygons.
import { Container, Text } from "@pmndrs/uikit";
import { ExtrudeGeometry, LineCurve3, Mesh, Shape, TubeGeometry, Vector2, Vector3 } from "three";
import { defineXRComponent } from "../../types";
import { textStyle } from "../kit";
import { niceCeil, strings, seriesOf, solid, on, ease, Plot, curveOf } from "./plot";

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
