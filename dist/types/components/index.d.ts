import type { XRComponent } from "../types";
/**
 * The 3D versions of the standard components, by library name. Item types that only carry data
 * for their parent (TabItem, Series, Slice, SelectItem, ...) are drawn by that parent, as in
 * react-ui; on their own they draw nothing.
 */
export declare const standardComponents: Record<string, XRComponent>;
/** Item types drawn by their parent component. */
export declare const parentDrawn: Set<string>;
