// Maps OpenUI's icon names (Lucide, kebab-case) to Phosphor icons and writes the SVG paths.
//
//   npx tsx scripts/build-icons.ts
//
// The model is told "A lucide icon by kebab-case name", so names arrive in Lucide's vocabulary.
// Lucide is read here only, from the lucide-react devDependency; the runtime ships Phosphor
// (MIT, https://phosphoricons.com) regular-weight paths and no Lucide code.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { icons as phosphorIcons } from "@phosphor-icons/core";
import { categoryFallbacks } from "../src/library/generated/_shared/icons/categoryFallbacks";

const modules = resolve("node_modules");
const phosphorDir = join(modules, "@phosphor-icons/core/assets/regular");
const lucideDir = join(modules, "lucide-react/dist/esm/icons");
const phosphorVersion = JSON.parse(readFileSync(join(modules, "@phosphor-icons/core/package.json"), "utf8")).version;
const out = resolve("src/icons");

const phosphor = new Set<string>(phosphorIcons.map((i) => i.name as string));
const byTag = new Map<string, string>();
for (const icon of phosphorIcons) {
  for (const tag of icon.tags) {
    const key = tag.toLowerCase().replace(/\s+/g, "-");
    if (!key.startsWith("*") && !byTag.has(key)) byTag.set(key, icon.name);
  }
}

// Lucide name -> Phosphor name, where the names differ (checked by eye).
const ALIASES: Record<string, string> = {
  mail: "envelope", "mail-open": "envelope-open", inbox: "tray", send: "paper-plane-tilt",
  "message-square": "chat", "message-circle": "chat-circle", "messages-square": "chats",
  smile: "smiley", frown: "smiley-sad", meh: "smiley-meh", laugh: "smiley-wink",
  "dollar-sign": "currency-dollar", "circle-dollar-sign": "currency-circle-dollar", "badge-cent": "currency-cent", "bitcoin": "currency-btc", "euro": "currency-eur", "pound-sterling": "currency-gbp",
  "indian-rupee": "currency-inr", "japanese-yen": "currency-jpy", "badge-dollar-sign": "currency-circle-dollar",
  settings: "gear", "settings-2": "gear-six", cog: "gear", search: "magnifying-glass",
  "alert-triangle": "warning", "triangle-alert": "warning", "alert-circle": "warning-circle",
  "circle-alert": "warning-circle", "octagon-alert": "warning-octagon", "alert-octagon": "warning-octagon",
  "help-circle": "question", "circle-help": "question", "badge-help": "question",
  "check-circle": "check-circle", "circle-check": "check-circle", "circle-check-big": "check-circle",
  "check-circle-2": "check-circle", "badge-check": "seal-check", "x-circle": "x-circle", "circle-x": "x-circle",
  "trending-up": "trend-up", "trending-down": "trend-down", activity: "pulse", "heart-pulse": "heartbeat",
  "bar-chart": "chart-bar", "bar-chart-2": "chart-bar", "bar-chart-3": "chart-bar", "chart-column": "chart-bar",
  "chart-bar": "chart-bar-horizontal", "line-chart": "chart-line", "chart-line": "chart-line",
  "pie-chart": "chart-pie", "chart-pie": "chart-pie", "area-chart": "chart-line-up", "chart-area": "chart-line-up",
  calendar: "calendar-blank", "calendar-days": "calendar", "calendar-check": "calendar-check",
  "chevron-right": "caret-right", "chevron-left": "caret-left", "chevron-down": "caret-down", "chevron-up": "caret-up",
  "chevrons-right": "caret-double-right", "chevrons-left": "caret-double-left",
  "external-link": "arrow-square-out", download: "download-simple", upload: "upload-simple",
  share: "share-network", "share-2": "share-network", edit: "pencil-simple", "edit-2": "pencil-simple",
  "edit-3": "pencil-simple-line", pencil: "pencil-simple", "pen-line": "pencil-line", "square-pen": "note-pencil",
  "trash-2": "trash", "file-text": "file-text", "file-code": "file-code", files: "files", "folder-open": "folder-open",
  video: "video-camera", "video-off": "video-camera-slash", music: "music-note", "music-2": "music-notes",
  "volume-2": "speaker-high", volume: "speaker-low", "volume-x": "speaker-x", mic: "microphone", "mic-off": "microphone-slash",
  wifi: "wifi-high", "wifi-off": "wifi-slash", battery: "battery-full", "battery-charging": "battery-charging",
  server: "hard-drives", "hard-drive": "hard-drive", box: "cube", boxes: "cube", "package-2": "package",
  building: "building", "building-2": "buildings", landmark: "bank", hotel: "building-office", store: "storefront",
  zap: "lightning", flame: "fire", sparkles: "sparkle", "wand-2": "magic-wand", wand: "magic-wand",
  unlock: "lock-open", "lock-open": "lock-open", "lock-keyhole": "lock-key", "shield-check": "shield-check",
  "shield-alert": "shield-warning", "eye-off": "eye-slash", "log-out": "sign-out", "log-in": "sign-in",
  menu: "list", list: "list-bullets", "list-ordered": "list-numbers", "list-checks": "list-checks",
  grid: "grid-four", "layout-grid": "grid-four", layout: "layout", "layout-dashboard": "squares-four",
  "refresh-cw": "arrows-clockwise", "refresh-ccw": "arrows-counter-clockwise", "rotate-cw": "arrow-clockwise",
  "rotate-ccw": "arrow-counter-clockwise", repeat: "repeat", shuffle: "shuffle", filter: "funnel",
  "sliders-horizontal": "sliders-horizontal", sliders: "sliders", "more-horizontal": "dots-three",
  ellipsis: "dots-three", "more-vertical": "dots-three-vertical", "ellipsis-vertical": "dots-three-vertical",
  "tree-pine": "tree-evergreen", trees: "tree", sprout: "plant", flower: "flower", "flower-2": "flower-tulip",
  gamepad: "game-controller", "gamepad-2": "game-controller", "mouse-pointer": "cursor", "mouse-pointer-click": "cursor-click",
  smartphone: "device-mobile", tablet: "device-tablet", tv: "television", "monitor-smartphone": "devices",
  plane: "airplane", "plane-takeoff": "airplane-takeoff", "plane-landing": "airplane-landing", bike: "bicycle",
  ship: "boat", sailboat: "sailboat", "car-front": "car", "bus-front": "bus", "train-front": "train",
  "cooking-pot": "cooking-pot", utensils: "fork-knife", "utensils-crossed": "fork-knife", "chef-hat": "chef-hat",
  "cup-soda": "beer-bottle", wine: "wine", beer: "beer-stein", pizza: "pizza", cake: "cake", "ice-cream": "ice-cream",
  droplet: "drop", droplets: "drop", "cloud-sun": "cloud-sun", "cloud-rain": "cloud-rain", "cloud-snow": "cloud-snow",
  "cloud-lightning": "cloud-lightning", thermometer: "thermometer", wind: "wind", mountain: "mountains",
  "mountain-snow": "mountains", "tent": "tent", compass: "compass", map: "map-trifold", "map-pin": "map-pin",
  navigation: "navigation-arrow", "navigation-2": "navigation-arrow", locate: "crosshair", route: "path",
  "circle-dot": "record", "dot": "dot", circle: "circle", square: "square", triangle: "triangle",
  hexagon: "hexagon", octagon: "octagon", diamond: "diamond", type: "text-t", bold: "text-b", italic: "text-italic",
  "align-left": "text-align-left", "align-center": "text-align-center", "align-right": "text-align-right",
  "share-network": "share-network", "user-plus": "user-plus", "user-check": "user-check", "user-round": "user",
  "circle-user": "user-circle", "user-circle": "user-circle", contact: "address-book", "users-round": "users",
  accessibility: "person-arms-spread", baby: "baby", "person-standing": "person", dumbbell: "barbell",
  "bicycle": "bicycle", trophy: "trophy", medal: "medal", award: "medal-military", crown: "crown", target: "target",
  "graduation-cap": "graduation-cap", "book-open": "book-open", library: "books", notebook: "notebook",
  "clipboard-list": "clipboard-text", clipboard: "clipboard", "clipboard-check": "clipboard-text",
  "credit-card": "credit-card", wallet: "wallet", receipt: "receipt", "piggy-bank": "piggy-bank", coins: "coins",
  banknote: "money", "hand-coins": "hand-coins", "shopping-bag": "shopping-bag", "shopping-cart": "shopping-cart",
  "shopping-basket": "basket", tag: "tag", tags: "tag", ticket: "ticket", percent: "percent", gift: "gift",
  "heart-handshake": "handshake", handshake: "handshake", "thumbs-up": "thumbs-up", "thumbs-down": "thumbs-down",
  stethoscope: "stethoscope", pill: "pill", syringe: "syringe", hospital: "hospital", "first-aid": "first-aid",
  "brain-circuit": "brain", "flask-conical": "flask", "test-tube": "test-tube", atom: "atom", dna: "dna",
  "git-branch": "git-branch", "git-commit": "git-commit", "git-pull-request": "git-pull-request", github: "github-logo",
  terminal: "terminal-window", "square-terminal": "terminal-window", "code-2": "code", "code-xml": "code",
  braces: "brackets-curly", brackets: "brackets-square", bug: "bug", cpu: "cpu", "circuit-board": "circuitry",
  bot: "robot", "message-square-text": "chat-text", "message-square-more": "chat-dots", "phone-call": "phone-call",
  "bell-ring": "bell-ringing", "bell-off": "bell-slash", megaphone: "megaphone", newspaper: "newspaper",
  rss: "rss", "at-sign": "at", hash: "hash", link: "link", "link-2": "link-simple", paperclip: "paperclip",
  "image-plus": "image", images: "images", "gallery-horizontal": "images", aperture: "aperture",
  "sun-moon": "sun-horizon", sunrise: "sun-horizon", sunset: "sun-horizon", "moon-star": "moon-stars",
  "clock-3": "clock", timer: "timer", hourglass: "hourglass", "alarm-clock": "alarm", watch: "watch", history: "clock-counter-clockwise",
  wrench: "wrench", hammer: "hammer", "pocket-knife": "knife", scissors: "scissors", paintbrush: "paint-brush",
  "paint-bucket": "paint-bucket", palette: "palette", ruler: "ruler", calculator: "calculator", sigma: "sigma",
  infinity: "infinity", "plus-circle": "plus-circle", "circle-plus": "plus-circle", "minus-circle": "minus-circle",
  "circle-minus": "minus-circle", "arrow-up-right": "arrow-up-right", "arrow-down-right": "arrow-down-right",
  "move-right": "arrow-right", "corner-down-right": "arrow-elbow-down-right", "undo-2": "arrow-u-up-left",
  "redo-2": "arrow-u-up-right", undo: "arrow-counter-clockwise", redo: "arrow-clockwise", "maximize-2": "arrows-out",
  "minimize-2": "arrows-in", maximize: "corners-out", minimize: "corners-in", expand: "arrows-out-simple",
  "loader": "spinner", "loader-2": "spinner-gap", "loader-circle": "spinner-gap", power: "power", plug: "plug",
  key: "key", "key-round": "key", fingerprint: "fingerprint", "scan-face": "scan", scan: "scan", "qr-code": "qr-code",
  "file-spreadsheet": "file-xls", sheet: "table", table: "table", "table-2": "table", columns: "columns",
  rows: "rows", kanban: "kanban", "layers": "stack", layers3: "stack", "stack": "stack", "app-window": "app-window",
  "panels-top-left": "layout", "sticky-note": "note", "notebook-pen": "notebook", "pen-tool": "pen-nib", feather: "feather",
  leaf: "leaf", recycle: "recycle", "trash": "trash", "archive": "archive", "save": "floppy-disk", "printer": "printer",
  copy: "copy", "clipboard-copy": "clipboard", "scissors-line-dashed": "scissors", "file-plus": "file-plus",
  "folder-plus": "folder-plus", star: "star", "star-half": "star-half", heart: "heart", sparkle: "sparkle",
  lightbulb: "lightbulb", "lightbulb-off": "lightbulb-filament", rocket: "rocket", anchor: "anchor", flag: "flag",
  "flag-triangle-right": "flag-pennant", "badge": "seal", "badge-percent": "seal-percent", "info": "info",
  "circle-slash": "prohibit", ban: "prohibit", "shield-ban": "shield-slash", "cloud-off": "cloud-slash",
  "cloud-upload": "cloud-arrow-up", "cloud-download": "cloud-arrow-down", "globe-2": "globe-hemisphere-west",
  earth: "globe-hemisphere-west", languages: "translate", "headphones": "headphones", "radio": "radio",
  "podcast": "microphone-stage", "film": "film-strip", clapperboard: "film-slate", "tv-2": "television-simple",
  "car-taxi-front": "taxi", fuel: "gas-pump", "parking-circle": "letter-circle-p", "traffic-cone": "traffic-cone",
  footprints: "footprints", "paw-print": "paw-print", dog: "dog", cat: "cat", bird: "bird", fish: "fish",
  rabbit: "rabbit", turtle: "turtle", "bug-off": "bug", "apple": "orange-slice", "carrot": "carrot",
  "egg": "egg", "salad": "bowl-food", "soup": "bowl-steam", "sandwich": "hamburger", "beef": "hamburger",
  "candy": "candy", "cookie": "cookie", "croissant": "bread", "wheat": "grains", "coffee": "coffee", "milk": "pint-glass",
  bed: "bed", bath: "bathtub", sofa: "couch", armchair: "armchair", lamp: "lamp", "door-open": "door-open",
  warehouse: "warehouse", factory: "factory", "church": "church", "school": "student", "home": "house",
  "house-plus": "house-line", tent_: "tent", "tree-palm": "tree-palm", palmtree: "tree-palm", umbrella: "umbrella",
  "life-buoy": "lifebuoy", "shield-plus": "shield-plus", "siren": "siren", "skull": "skull", "ghost": "ghost",
  "puzzle": "puzzle-piece", "dices": "dice-five", "dice-5": "dice-five", "joystick": "joystick", "swords": "sword",
  "goal": "soccer-ball", "volleyball": "volleyball", "trophy-": "trophy",
};

const WORDS: Record<string, string> = {
  chevron: "caret", chevrons: "caret-double", alert: "warning", trending: "trend", mail: "envelope",
  message: "chat", messages: "chats", settings: "gear", search: "magnifying-glass", edit: "pencil",
  smartphone: "device-mobile", zap: "lightning", dollar: "currency-dollar", help: "question",
  plane: "airplane", volume: "speaker", mic: "microphone", trash: "trash", file: "file", folder: "folder",
};

const lucideNames = readdirSync(lucideDir)
  .filter((f) => f.endsWith(".mjs"))
  .map((f) => f.slice(0, -4));

function permutations(tokens: string[]): string[][] {
  if (tokens.length <= 1) return [tokens];
  return tokens.flatMap((t, i) => permutations([...tokens.slice(0, i), ...tokens.slice(i + 1)]).map((p) => [t, ...p]));
}

function lookup(name: string): string | undefined {
  if (ALIASES[name] && phosphor.has(ALIASES[name])) return ALIASES[name];
  if (phosphor.has(name)) return name;
  const tokens = name.split("-");
  const variants = new Set<string[]>([tokens]);
  const trimmed = tokens.filter((t) => !/^\d+$/.test(t) && t !== "round" && t !== "big" && t !== "small");
  variants.add(trimmed);
  variants.add(tokens.map((t) => WORDS[t] ?? t).join("-").split("-"));
  variants.add(trimmed.map((t) => WORDS[t] ?? t).join("-").split("-"));
  for (const v of variants) {
    if (!v.length) continue;
    const joined = v.join("-");
    if (ALIASES[joined] && phosphor.has(ALIASES[joined])) return ALIASES[joined];
    if (phosphor.has(joined)) return joined;
    if (v.length <= 4) for (const p of permutations(v)) if (phosphor.has(p.join("-"))) return p.join("-");
    if (byTag.has(joined)) return byTag.get(joined);
  }
  // A shorter name: drop trailing modifiers ("calendar-x-2" -> "calendar-x" -> "calendar").
  for (let n = trimmed.length - 1; n >= 1; n--) {
    const head = trimmed.slice(0, n).join("-");
    if (ALIASES[head] && phosphor.has(ALIASES[head])) return ALIASES[head];
    if (phosphor.has(head)) return head;
    const mapped = trimmed.slice(0, n).map((t) => WORDS[t] ?? t).join("-");
    if (phosphor.has(mapped)) return mapped;
    if (byTag.has(head)) return byTag.get(head);
  }
  return undefined;
}

const map: Record<string, string> = {};
let missing = 0;
for (const name of lucideNames) {
  const hit = lookup(name);
  if (hit) {
    if (hit !== name) map[name] = hit;
  } else missing++;
}
for (const fallback of [...Object.values(categoryFallbacks), "circle-dot"]) {
  if (!lookup(fallback)) throw new Error(`category fallback "${fallback}" has no Phosphor icon`);
}

const used = new Set<string>([...phosphor]);
const paths: Record<string, string> = {};
for (const name of used) {
  const svg = readFileSync(join(phosphorDir, `${name}.svg`), "utf8");
  const body = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  paths[name] = body;
}

mkdirSync(out, { recursive: true });
const header = (what: string) =>
  `// Generated by scripts/build-icons.ts. Do not edit.\n// ${what}\n`;
writeFileSync(
  join(out, "lucide-to-phosphor.ts"),
  header(`Lucide icon names (as OpenUI's Icon takes them) whose Phosphor icon has another name.`) +
    `export const lucideToPhosphor: Record<string, string> = ${JSON.stringify(map)};\n`,
);
writeFileSync(
  join(out, "phosphor-paths.ts"),
  header(
    `Phosphor Icons ${phosphorVersion} regular weight, MIT License (https://github.com/phosphor-icons/core). SVG bodies, viewBox 0 0 256 256.`,
  ) + `export const phosphorPaths: Record<string, string> = ${JSON.stringify(paths)};\n`,
);
writeFileSync(
  join(out, "phosphor-names.ts"),
  header(`Every Phosphor icon name in phosphor-paths.ts (kept small so name checks need no paths).`) +
    `export const phosphorNames: ReadonlySet<string> = new Set(${JSON.stringify([...used])});\n`,
);
console.log(
  `Lucide names: ${lucideNames.length}, mapped: ${lucideNames.length - missing} (${(((lucideNames.length - missing) / lucideNames.length) * 100).toFixed(1)}%), renamed: ${Object.keys(map).length}; Phosphor icons: ${used.size}`,
);
