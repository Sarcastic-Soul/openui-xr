export declare const CheckBoxGroup: import("../..").XRComponent<{
    name: string;
    items?: unknown[];
    rules?: unknown;
    value?: unknown;
    variant?: "clear" | "card" | "sunk";
}>;
export declare const SwitchGroup: import("../..").XRComponent<{
    name: string;
    items?: unknown[];
    rules?: unknown;
    value?: unknown;
    variant?: "clear" | "card" | "sunk";
}>;
export declare const RadioGroup: import("../..").XRComponent<{
    name: string;
    items?: unknown[];
    defaultValue?: string;
    rules?: unknown;
    value?: unknown;
}>;
type SelectionType = "single" | "multiple";
/** react-ui's normalizeSelection: the stored value (or the default) as a list. */
export declare function normalizeSelection(type: SelectionType, stored: unknown, def: unknown): string[];
type SelectProps = {
    name: string;
    type?: SelectionType;
    items?: unknown[];
    rules?: unknown;
    defaultValue?: string | string[];
};
export declare const Chips: import("../..").XRComponent<SelectProps>;
export declare const OptionCards: import("../..").XRComponent<SelectProps>;
export {};
