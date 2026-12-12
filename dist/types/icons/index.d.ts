/** The Phosphor icon for an OpenUI icon name, falling back by category like react-ui does. */
export declare function resolveIcon(name: unknown, category?: unknown): string;
/** The SVG for a Phosphor icon (filled paths, viewBox 0 0 256 256). */
export declare function iconSvg(phosphorName: string): Promise<string>;
/** The SVG if it is already loaded (so a re-render does not flash). */
export declare const iconSvgNow: (phosphorName: string) => string | undefined;
