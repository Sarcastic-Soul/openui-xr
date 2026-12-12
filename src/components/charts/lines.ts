// LineChart and AreaChart: tubes that draw along their path, extruded areas layered in depth.
import { ExtrudeGeometry, Mesh, Shape, TubeGeometry, Vector2, Vector3 } from "three";
import { defineXRComponent, type XRContext } from "../../types";
import { fmtNum, strings, seriesOf, SPHERE, solid, on, ease, Plot, ChartFrame, gridLines, trackAspect, curveOf, type XYProps, domainOf, axisLabels } from "./plot";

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
