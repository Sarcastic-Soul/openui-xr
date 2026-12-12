// Icon names arrive in Lucide's vocabulary (that is what the OpenUI prompt asks for); they are
// drawn with Phosphor icons. The paths load on first use, in their own chunk.
import { categoryFallbacks } from "../library/generated/_shared/icons/categoryFallbacks";
import { lucideToPhosphor } from "./lucide-to-phosphor";
import { phosphorNames } from "./phosphor-names";

const DEFAULT_ICON = "record";

/** Lucide-style names the model may write: "CircleCheck", "circle_check", "circle-check". */
function candidates(name: string): string[] {
  const trimmed = name.trim();
  const kebab = trimmed
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Za-z])(\d)/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
  const plain = trimmed.replace(/[\s_]+/g, "-").toLowerCase();
  return [...new Set([plain, kebab, kebab.replace(/-(\d)/g, "$1")])];
}

function toPhosphor(name: string): string | undefined {
  for (const c of candidates(name)) {
    const mapped = lucideToPhosphor[c] ?? c;
    if (phosphorNames.has(mapped)) return mapped;
  }
  return undefined;
}

/** The Phosphor icon for an OpenUI icon name, falling back by category like react-ui does. */
export function resolveIcon(name: unknown, category?: unknown): string {
  if (typeof name === "string" && name) {
    const hit = toPhosphor(name);
    if (hit) return hit;
  }
  const fallback = categoryFallbacks[String(category ?? "").trim().toLowerCase()];
  return (fallback && toPhosphor(fallback)) || DEFAULT_ICON;
}

let paths: Promise<Record<string, string>> | undefined;
const loaded = new Map<string, string>();

/** The SVG for a Phosphor icon (filled paths, viewBox 0 0 256 256). */
export async function iconSvg(phosphorName: string): Promise<string> {
  const cached = loaded.get(phosphorName);
  if (cached) return cached;
  paths ??= import("./phosphor-paths").then((m) => m.phosphorPaths);
  const body = (await paths)[phosphorName] ?? (await paths)[DEFAULT_ICON];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="#000">${body}</svg>`;
  loaded.set(phosphorName, svg);
  return svg;
}

/** The SVG if it is already loaded (so a re-render does not flash). */
export const iconSvgNow = (phosphorName: string) => loaded.get(phosphorName);
