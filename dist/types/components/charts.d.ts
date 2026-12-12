export declare function niceCeil(v: number): number;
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
type XYProps = {
    labels?: unknown;
    series?: unknown;
    variant?: string;
    xLabel?: string;
    yLabel?: string;
    height?: number;
};
export declare const BarChart: import("..").XRComponent<XYProps>;
export declare const HorizontalBarChart: import("..").XRComponent<XYProps>;
export declare const LineChart: import("..").XRComponent<XYProps>;
export declare const AreaChart: import("..").XRComponent<XYProps>;
export declare const RadarChart: import("..").XRComponent<{
    labels?: unknown;
    series?: unknown;
}>;
type SliceProps = {
    labels?: unknown;
    values?: unknown;
};
export declare const PieChart: import("..").XRComponent<SliceProps & {
    variant?: "pie" | "donut";
    appearance?: "circular" | "semiCircular";
}>;
export declare const RadialChart: import("..").XRComponent<SliceProps>;
export declare const SingleStackedBarChart: import("..").XRComponent<SliceProps>;
export declare const ScatterChart: import("..").XRComponent<{
    datasets?: unknown;
    xLabel?: string;
    yLabel?: string;
}>;
export {};
