// Colors, sizes and depth for the 3D components. Sizes are in uikit pixels; the root's
// pixelSize turns them into meters (see createXRRenderer).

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
  radius: { s: number; m: number; l: number; full: number };
  font: { xs: number; s: number; m: number; l: number; xl: number; xxl: number };
  /** How far raised surfaces stand off their parent, in uikit pixels (real depth in XR). */
  lift: { card: number; control: number; popover: number };
}

export const defaultTheme: XRTheme = {
  color: {
    page: "#f4f1ea",
    surface: "#fffdf8",
    sunk: "#ebe6db",
    text: "#1d1a1b",
    muted: "#6c6466",
    border: "#d8d1c3",
    accent: "#e4572e",
    accentText: "#fffdf8",
    info: "#2f6f8f",
    success: "#2e7d4f",
    warning: "#b7791f",
    danger: "#c2362b",
    neutral: "#5f5a55",
  },
  series: ["#e4572e", "#2f6f8f", "#e0a82e", "#2e7d4f", "#8c5a9c", "#5f5a55", "#d9667b", "#4fa3a5"],
  space: { none: 0, xs: 4, s: 8, m: 12, l: 16, xl: 24, "2xl": 32 },
  radius: { s: 6, m: 10, l: 16, full: 999 },
  font: { xs: 12, s: 14, m: 16, l: 20, xl: 26, xxl: 34 },
  lift: { card: 6, control: 3, popover: 24 },
};

export type Gap = keyof XRTheme["space"];

export const gapOf = (theme: XRTheme, gap: unknown, fallback: Gap = "m"): number =>
  theme.space[(gap as Gap) ?? fallback] ?? theme.space[fallback];

const ALIGN: Record<string, "flex-start" | "center" | "flex-end" | "stretch" | "baseline"> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
};
const JUSTIFY: Record<string, "flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly"> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
};

/** The flex props shared by Stack and Card (FlexPropsSchema) as uikit properties. */
export function flexProps(
  theme: XRTheme,
  props: { direction?: unknown; gap?: unknown; align?: unknown; justify?: unknown; wrap?: unknown },
  defaults: { direction?: "row" | "column"; align?: string } = {},
) {
  const gap = gapOf(theme, props.gap);
  return {
    flexDirection: ((props.direction as string) || defaults.direction || "column") as "row" | "column",
    flexWrap: (props.wrap ? "wrap" : "no-wrap") as "wrap" | "no-wrap",
    gapRow: gap,
    gapColumn: gap,
    alignItems: ALIGN[(props.align as string) || defaults.align || "stretch"] ?? "stretch",
    justifyContent: JUSTIFY[(props.justify as string) || "start"] ?? "flex-start",
  };
}
