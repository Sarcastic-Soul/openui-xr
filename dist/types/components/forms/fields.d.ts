import { type ParsedRule } from "@openuidev/lang-core";
import { Container } from "@pmndrs/uikit";
import { type XRContext } from "../../types";
/** Registers a field's rules with the enclosing form while not streaming (react-ui's effect). */
export declare class FieldRules {
    private readonly ctx;
    rules: ParsedRule[];
    private key;
    private registered;
    constructor(ctx: XRContext);
    sync(name: string, rawRules: unknown, getValue: () => unknown): void;
    get has(): boolean;
    validate(name: string, value: unknown): void;
    clear(name: string): void;
    release(): void;
}
/** The field name an input element writes to (a plain name or a $binding's name). */
export declare function fieldNameOf(input: unknown): string | undefined;
export declare const hasDom: () => boolean;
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
export declare const Form: import("../..").XRComponent<{
    name: string;
    buttons?: unknown;
    fields?: unknown;
}>;
export declare const FormControl: import("../..").XRComponent<{
    label: string;
    input?: unknown;
    hint?: string;
}>;
export declare function textField(multiline: boolean): import("../..").XRComponent<{
    name: string;
    placeholder?: string;
    type?: string;
    rows?: number;
    rules?: unknown;
    value?: unknown;
}>;
export declare const Input: import("../..").XRComponent<{
    name: string;
    placeholder?: string;
    type?: string;
    rows?: number;
    rules?: unknown;
    value?: unknown;
}>;
export declare const TextArea: import("../..").XRComponent<{
    name: string;
    placeholder?: string;
    type?: string;
    rows?: number;
    rules?: unknown;
    value?: unknown;
}>;
