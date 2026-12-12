import { Container } from "@pmndrs/uikit";
import { type XRContext } from "../types";
/** A bordered text box; uses uikit's Input where there is a DOM, plain text otherwise (tests). */
export declare class TextBox {
    readonly object: Container;
    private readonly input;
    private readonly fallback;
    private value;
    onChange: (value: string) => void;
    onFocus: () => void;
    onBlur: (value: string) => void;
    private readonly theme;
    constructor(ctx: XRContext, multiline?: boolean);
    /**
     * Enter text as a user would (focus, change, blur). For hosts that bring their own text entry,
     * such as a VR keyboard, and for tests without a DOM. Found on \`object.userData.textBox\`.
     */
    type(text: string): void;
    private disabled;
    set(value: unknown, opts: {
        placeholder?: string;
        disabled?: boolean;
        type?: string;
        rows?: number;
    }): void;
}
export declare const Form: import("..").XRComponent<{
    name: string;
    buttons?: unknown;
    fields?: unknown;
}>;
export declare const FormControl: import("..").XRComponent<{
    label: string;
    input?: unknown;
    hint?: string;
}>;
export declare const Input: import("..").XRComponent<{
    name: string;
    placeholder?: string;
    type?: string;
    rows?: number;
    rules?: unknown;
    value?: unknown;
}>;
export declare const TextArea: import("..").XRComponent<{
    name: string;
    placeholder?: string;
    type?: string;
    rows?: number;
    rules?: unknown;
    value?: unknown;
}>;
export declare const Select: import("..").XRComponent<{
    name: string;
    items?: unknown[];
    placeholder?: string;
    rules?: unknown;
    value?: unknown;
    size?: string;
}>;
export declare const isoDay: (d: Date) => string;
export declare const toDate: (v: unknown) => Date | undefined;
export declare const DatePicker: import("..").XRComponent<{
    name: string;
    mode?: "single" | "range";
    rules?: unknown;
    value?: unknown;
}>;
export declare const Slider: import("..").XRComponent<{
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
export declare const CheckBoxGroup: import("..").XRComponent<{
    name: string;
    items?: unknown[];
    rules?: unknown;
    value?: unknown;
    variant?: "clear" | "card" | "sunk";
}>;
export declare const SwitchGroup: import("..").XRComponent<{
    name: string;
    items?: unknown[];
    rules?: unknown;
    value?: unknown;
    variant?: "clear" | "card" | "sunk";
}>;
export declare const RadioGroup: import("..").XRComponent<{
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
export declare const Chips: import("..").XRComponent<SelectProps>;
export declare const OptionCards: import("..").XRComponent<SelectProps>;
export {};
