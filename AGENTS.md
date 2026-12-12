# OpenUI XR: notes for agents

A renderer that draws streamed OpenUI Lang as uikit (Three.js) objects. Entry for the Renderer
track of the "Burn The Chat" OpenUI buildathon. Read README.md first.

## Commands

- `npm test`: vitest in Node, no browser. Must stay green.
- `npm run typecheck`, `npm run build` (library into `dist/`), `npm run build:demo` (Vite demo).
- `npm run dev`: demo on port 5301 (strict; `PORT` changes it). Live mode needs the key, see below.
- `npm run check:vr` (dev server running): starts the IWER session, pulls the emulated right
  controller's trigger on a panel button and fails if the action does not arrive. Run it after
  changes to `demo/src/xr.ts` or pointer handling.
- `node scripts/shot.mjs <url|/path> <out.png> [waitMs] [js]`: screenshot with Playwright's
  Chromium (`CHROME_PATH` for an installed Chrome). Look at screenshots after visual changes;
  tests do not see layout.

## Rules

- `dist/` is committed: apps install from GitHub's source tarball, which runs no build. After a
  change in `src/`, run `npm run build` and commit `dist/` with it (`npm run check:dist` fails
  when it is stale). `.gitattributes` keeps everything but `dist/`, the licenses, README and
  package.json out of that tarball.

- The OpenUI prompt must stay identical to react-ui's. Never edit `src/library/generated/` by
  hand: change `scripts/vendor-library.ts` and run `npm run vendor` (its argument is an openui clone at the
  `@openuidev/react-ui@0.20.3` tag). `test/library-spec.test.ts` checks the equality.
- `THESYS_API_KEY` comes from the environment or a gitignored `.env.local`/`.env` in this folder,
  and lives only in the dev server process (`vite.config.ts` route `/api/generate`).
  Never print, log, commit or send it to the browser. Real model calls are rationed (a shared
  free allowance): build and test with `fixtures/*.oui` and the Replay button.
- Icons are Phosphor only. No Lucide at runtime: `scripts/build-icons.ts` only reads Lucide's
  icon names from lucide-react, which comes in through the `@openuidev/react-ui` dev dependency.
  No blue/purple gradients.
- Plain English in docs and commit messages. No AI co-author lines.

## How the code fits together

- `src/renderer.ts`: `createXRRenderer`. Owns the lang-core runtime (render, then mount on the
  first pass and commit after) and a permanent subscription that re-renders. The panel is a
  uikit Container at the origin of `object` (a Group). Keep it there: uikit computes scroll
  clipping for 3D content in the parent's space.
- `src/reconcile.ts`: `ChildSlot` keys children by statement name (else lang-core's
  componentId, else type), plus an occurrence count, and reuses them across chunks and edits:
  inserting, deleting or moving a sibling keeps the others' objects (`test/render.test.ts`); `ElementHost` skips an update when `rendersSame`, the scope, the store epoch and the
  streaming flag are unchanged, and catches errors per element (last good props stay on screen).
  `ctx.invalidate()` runs that one element again (a pass from the root would stop at the first
  unchanged parent).
- `src/components/`: one file (or folder: `charts/`, `forms/`) per group. `kit.ts` has shared styles. `index.ts` maps all 82
  names; `dataOnly` marks types the parent draws.
- Charts (`charts/`) put Three.js meshes in a uikit `Content`. Content copies the inherited
  `color` into child materials, so meshes restore their color in `onBeforeRender`. Content
  measures its child box only on add/remove, so call `debounceNotifyAncestorsChanged()` after
  changing nested meshes.

## uikit gotchas found here

- `hover: undefined` or `active: undefined` throws; pass `{}`.
- Column children shrink by default; give them `flexShrink: 0` when they must keep their size.
- Text measures are rounded to 0.01 px and stored as float32, which can wrap short labels; the
  panel sets a tiny `letterSpacing` to avoid it.
- The default font has 104 glyphs; the panel uses the bundled Inter (`src/fonts`).
- `Input`/`Textarea` need a DOM; in Node the form fields fall back to plain text.
- Headless tests click through `component.handlers.peek().onClick(...)`.
