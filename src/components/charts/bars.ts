// BarChart and HorizontalBarChart: grouped or stacked boxes that grow.
import { Mesh } from "three";
import { defineXRComponent, type XRContext } from "../../types";
import { fmtNum, strings, seriesOf, on, Plot, ChartFrame, Bar, gridLines, trackAspect, type XYProps, domainOf, axisLabels } from "./plot";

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
