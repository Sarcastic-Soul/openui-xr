export declare const Select: import("../..").XRComponent<{
    name: string;
    items?: unknown[];
    placeholder?: string;
    rules?: unknown;
    value?: unknown;
    size?: string;
}>;
export declare const isoDay: (d: Date) => string;
export declare const toDate: (v: unknown) => Date | undefined;
export declare const DatePicker: import("../..").XRComponent<{
    name: string;
    mode?: "single" | "range";
    rules?: unknown;
    value?: unknown;
}>;
export declare const Slider: import("../..").XRComponent<{
    name: string;
    variant?: "continuous" | "discrete";
    min: number;
    max: number;
    step?: number;
    defaultValue?: number[];
    label?: string;
    rules?: unknown;
    value?: unknown;
}>;
