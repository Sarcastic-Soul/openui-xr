import { type Library } from "@openuidev/lang-core";
import type { XRComponent } from "../types";
export type XRLibrary = Library<XRComponent>;
/**
 * The OpenUI standard library with 3D components: the same names, props, descriptions and
 * prompt as @openuidev/react-ui's openuiLibrary. Pass `overrides` to swap in your own
 * components by name.
 */
export declare function createXRLibrary(overrides?: Record<string, XRComponent>): XRLibrary;
/** Names of the standard components that have a real 3D version (the rest use the fallback). */
export declare const implementedComponents: () => string[];
