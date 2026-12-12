import { Content, Container, Text } from "@pmndrs/uikit";
import { BoxGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry, Vector3, type BufferGeometry, type Curve } from "three";
import type { XRTheme } from "../../theme";
import type { XRContext } from "../../types";
export declare function niceCeil(v: number): number;
export declare const STEPS: number[];
/**
 * An axis from `lo` to `hi` cut into four round steps (axis labels and grid lines use four), so
 * ticks read 0, 40, 80, 120, 160 rather than 0, 37.5, 75, 113, 150. `fromZero` keeps 0 as an end
 * when the data does not cross it.
 */
export declare function fourSteps(lo: number, hi: number, fromZero?: boolean): {
    min: number;
    max: number;
};
export declare function fmtNum(v: number): string;
export declare const num: (v: unknown) => number | null;
export declare const strings: (v: unknown) => string[];
export type SeriesData = {
    name: string;
    values: (number | null)[];
};
export declare function seriesOf(v: unknown): SeriesData[];
export declare const BOX: BoxGeometry;
export declare const SPHERE: SphereGeometry;
export declare const FRAME_Z = 0.09;
export declare const BAR_DEPTH = 0.03;
/** A lit, slightly self-lit material whose color survives uikit's inherited `color`. */
export declare function solid(geometry: BufferGeometry, color: string, opacity?: number, depthWrite?: boolean): Mesh<BufferGeometry, MeshStandardMaterial>;
export declare function on(object: object, type: string, fn: () => void): void;
export declare const ease: (cur: number, to: number, dt: number, ms?: number) => number;
/**
 * The plot box: a uikit Content holding a Group in plot units, x in [0, aspect] and y in [0, 1];
 * z is in meters. An invisible frame mesh fixes the bounds, so growing geometry never rescales it.
 */
export declare class Plot {
    readonly content: Content;
    readonly group: Group<import("three").Object3DEventMap>;
    private readonly frame;
    aspect: number;
    constructor(aspect: number, props: ConstructorParameters<typeof Content>[0]);
    /** The laid-out width/height ratio, once uikit has measured the box. */
    measured(): number | undefined;
    setAspect(a: number): void;
    /** Tell uikit the meshes changed (new meshes get clipping and render order; bounds re-measured). */
    refit(): void;
    add(mesh: Mesh): void;
    remove(mesh: Mesh): void;
}
/** Chart scaffolding: hover readout, y axis, plot, x labels, legend. */
export declare class ChartFrame {
    private readonly theme;
    readonly plot: Plot;
    readonly object: Container;
    readonly plotRow: Container;
    readonly readout: Text;
    readonly yAxis: Container;
    readonly xAxis: Container;
    readonly legend: Container;
    readonly caption: Text;
    private yLabels;
    private xLabels;
    private legendItems;
    constructor(theme: XRTheme, plot: Plot, opts?: {
        yAxisWidth?: number;
    });
    setY(labels: string[]): void;
    setX(labels: string[], align?: "center" | "spread"): void;
    setLegend(items: {
        label: string;
        color: string;
    }[]): void;
    setCaption(text: string): void;
    say(text: string): void;
}
/** A box mesh eased towards a target rectangle (plot units; depth in meters). */
export declare class Bar {
    readonly mesh: Mesh<BufferGeometry, MeshStandardMaterial>;
    cur: {
        x: number;
        y: number;
        w: number;
        h: number;
        z: number;
    };
    to: {
        x: number;
        y: number;
        w: number;
        h: number;
        z: number;
    };
    depth: number;
    constructor(color: string, opacity?: number);
    /** Place it at once (new bars start from the baseline, not from the corner). */
    start(x: number, y: number, w: number, h: number, horizontal?: boolean): void;
    step(dt: number): void;
    private apply;
}
export declare function gridLines(plot: Plot, theme: XRTheme, count: number, store: Mesh[]): void;
/** Watch the plot's laid-out shape and redraw when it changes, so circles stay round. */
export declare function trackAspect(ctx: XRContext, plot: Plot, redraw: () => void, extra?: (dt: number) => void): void;
export declare function curveOf(points: Vector3[], variant: string | undefined): Curve<Vector3>;
export type XYProps = {
    labels?: unknown;
    series?: unknown;
    variant?: string;
    xLabel?: string;
    yLabel?: string;
    height?: number;
};
export declare function domainOf(series: SeriesData[], n: number, stacked: boolean): {
    min: number;
    max: number;
    y: (v: number) => number;
};
export declare function axisLabels(min: number, max: number, steps?: number): string[];
