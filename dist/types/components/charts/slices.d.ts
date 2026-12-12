type SliceProps = {
    labels?: unknown;
    values?: unknown;
};
export declare const PieChart: import("../..").XRComponent<SliceProps & {
    variant?: "pie" | "donut";
    appearance?: "circular" | "semiCircular";
}>;
export declare const RadialChart: import("../..").XRComponent<SliceProps>;
export declare const SingleStackedBarChart: import("../..").XRComponent<SliceProps>;
export {};
