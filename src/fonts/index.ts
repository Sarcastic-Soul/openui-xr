import type { ContainerProperties } from "@pmndrs/uikit";

// uikit's FontInfo type is not exported from the package root; take it from fontFamilies.
type Families = Extract<NonNullable<ContainerProperties["fontFamilies"]>, Record<string, object>>;
type WeightMap = Families[string];
type Source = NonNullable<WeightMap["medium"]>;
type FontInfo = Exclude<Awaited<ReturnType<Extract<Source, () => unknown>>>, string>;

// The atlases (about 1 MB) load on first use, in their own chunk.
let module: Promise<Record<string, FontInfo>> | undefined;
const weight = (name: string) => () =>
  (module ??= import("./inter").then((m) => m.interFull as unknown as Record<string, FontInfo>)).then((m) => m[name]);

/** Inter with Latin-1, Latin Extended-A and common punctuation, for uikit's `fontFamilies`. */
export const interFull: WeightMap = {
  medium: weight("medium"),
  "semi-bold": weight("semi-bold"),
  bold: weight("bold"),
};
