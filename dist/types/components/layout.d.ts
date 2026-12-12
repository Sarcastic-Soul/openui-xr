import { type ButtonSize, type ButtonVariant } from "./kit";
type Flex = {
    direction?: string;
    gap?: string;
    align?: string;
    justify?: string;
    wrap?: boolean;
};
export declare const Stack: import("..").XRComponent<Flex & {
    children?: unknown;
}>;
export declare const Card: import("..").XRComponent<Flex & {
    children?: unknown;
    variant?: "card" | "sunk" | "clear";
}>;
export declare const CardHeader: import("..").XRComponent<{
    title?: string;
    subtitle?: string;
}>;
export declare const TextContent: import("..").XRComponent<{
    text: string;
    size?: string;
}>;
export declare const Button: import("..").XRComponent<{
    label: string;
    action?: unknown;
    variant?: ButtonVariant;
    type?: "normal" | "destructive";
    size?: ButtonSize;
}>;
export declare const Buttons: import("..").XRComponent<{
    buttons?: unknown;
    direction?: "row" | "column";
}>;
export declare const Separator: import("..").XRComponent<{
    orientation?: "horizontal" | "vertical";
}>;
export {};
