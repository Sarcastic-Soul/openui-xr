import type { ContainerProperties } from "@pmndrs/uikit";
type Families = Extract<NonNullable<ContainerProperties["fontFamilies"]>, Record<string, object>>;
type WeightMap = Families[string];
/** Inter with Latin-1, Latin Extended-A and common punctuation, for uikit's `fontFamilies`. */
export declare const interFull: WeightMap;
export {};
