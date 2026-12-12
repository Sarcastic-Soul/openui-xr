// ScatterChart: points with z as depth, on stems.
import { Mesh, Vector3 } from "three";
import { defineXRComponent } from "../../types";
import { fourSteps, fmtNum, num, BOX, SPHERE, solid, on, ease, Plot, ChartFrame, gridLines, trackAspect, axisLabels } from "./plot";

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
