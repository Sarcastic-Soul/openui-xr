export interface XRTheme {
    color: {
        /** The page behind everything (the root panel). */
        page: string;
        /** Cards and other raised surfaces. */
        surface: string;
        /** Recessed surfaces ("sunk" cards, inputs, table headers). */
        sunk: string;
        text: string;
        muted: string;
        border: string;
        /** Primary buttons, active controls, chart series 1. */
        accent: string;
        accentText: string;
        info: string;
        success: string;
        warning: string;
        danger: string;
        neutral: string;
    };
    /** Chart series colors, in order. */
    series: string[];
    space: Record<"none" | "xs" | "s" | "m" | "l" | "xl" | "2xl", number>;
    radius: {
        s: number;
        m: number;
        l: number;
        full: number;
    };
    font: {
        xs: number;
        s: number;
        m: number;
        l: number;
        xl: number;
        xxl: number;
    };
    /** How far raised surfaces stand off their parent, in uikit pixels (real depth in XR). */
    lift: {
        card: number;
        control: number;
        popover: number;
    };
}
export declare const defaultTheme: XRTheme;
export type Gap = keyof XRTheme["space"];
export declare const gapOf: (theme: XRTheme, gap: unknown, fallback?: Gap) => number;
/** The flex props shared by Stack and Card (FlexPropsSchema) as uikit properties. */
export declare function flexProps(theme: XRTheme, props: {
    direction?: unknown;
    gap?: unknown;
    align?: unknown;
    justify?: unknown;
    wrap?: unknown;
}, defaults?: {
    direction?: "row" | "column";
    align?: string;
}): {
    flexDirection: "row" | "column";
    flexWrap: "wrap" | "no-wrap";
    gapRow: number;
    gapColumn: number;
    alignItems: "baseline" | "center" | "flex-end" | "flex-start" | "stretch";
    justifyContent: "center" | "flex-end" | "flex-start" | "space-around" | "space-between" | "space-evenly";
};
