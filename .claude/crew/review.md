# review: Smooth scrolling + no laptop drag on touch screens (T1-T6)

Scope: the uncommitted `git diff` (Laptop3D.tsx, Marquee.tsx, PortfolioGrid.tsx, SiteBackground.tsx, globals.css, the resized
`Material.006_baseColor.jpeg`, the crew docs) and the untracked `tests/smoothness.test.mjs`, checked against spec.md (A1, A2 and O2
approved 2026-12-09) and api-contract.md. The (browser) criteria and the production build are left to the Team Lead's run. The
previous review (F1 + F2) is in git history.

## Verified OK
- **T1** Laptop3D.tsx:44, 104-112: OrbitControls renders only when `matchMedia("(pointer: fine)")` matches, with the same props.
  Reading `window` during render is safe: Hero.tsx:14-15 is the only importer and uses `ssr: false`, so the component never
  renders on the server. The server and the first client render both show the `loading` placeholder, so nothing mismatches on
  hydration. The module's top level does not touch `window`.
- **T1** root cause, checked in node_modules: three-stdlib OrbitControls.js:300 sets `touch-action: none` in `connect()`, and :309
  sets it back to `auto` in `dispose()`. R3F 9.3 sets no touch-action, and its pointer and wheel listeners are passive. Only
  click, contextmenu and dblclick are not passive, and those don't block scrolling. R3F still points the default camera at the
  origin, as the spec says.
- **T1** desktop: the same OrbitControls as before. `onMouseWheel` (OrbitControls.js:725-727) returns before `preventDefault()`
  when `enableZoom` is false, so the wheel over the laptop still scrolls the page.
- **T4** Laptop3D.tsx:21, 45, 58: same sum (`+= scrollDelta / 500`), same direction, same lerp in `useFrame`. Each frame reads the
  ref directly instead of waiting for a re-render, so the value is at most one frame newer. Off-screen scrolling still adds up,
  as the old state did. `RefObject<number>` matches @types/react 19.1.9, where `current` is a plain `number`.
- Imports: none newly unused. Marquee's framer-motion import was removed together with its last use.
- `tsc --noEmit`: no errors in any changed file. The only error is an older one in `components/ui/drawer.tsx`. This check
  matters because `next.config.mjs` has `ignoreBuildErrors: true`, so `npm run build` would not catch type errors.
- **T2** globals.css:138, PortfolioGrid.tsx:244 and 248: the blur is gone, and `bg-card/70` and the border stay. All 4
  `.glass-card` uses also carry `.glow-card` (`position: relative; isolation: isolate`). So dropping `backdrop-filter` changes no
  stacking order, no containing block and no rounded-corner clipping. No card holds a fixed-position or portal child. The pill
  and the hover overlay are positioned without a z-index, so they still paint in DOM order. The Design Process dots show
  through the cards at about 4% alpha, about 1 RGB level, so they can't be seen.
- **T3** SiteBackground.tsx:24-37: the classes compile to valid CSS. Checked in a fresh Tailwind 3.4.17 build in the scratchpad
  and in the `.next` CSS present at review time (`8ee3be406f4fa850.css`):
  `radial-gradient(closest-side, hsl(var(--primary)/0.1) 50%, hsl(var(--primary)/0))`. The `--tw-gradient-*-position` defaults
  are empty in the `*` base block. The gradient is transparent past `closest-side`, so `rounded-full` is no longer needed.
  Positions, sizes, `animate-blob`, the delays and the colors stay. `--primary` still follows light and dark.
- **T5** Marquee.tsx:8, 24: the loop is seamless. `w-max` makes each row 4 x (copy + 32 px of `mx-4`), so `-50%` is exactly 2
  copies including their margins, and copy 3 lands where copy 1 started. 2 copies are wider than any screen (about 2,800 px even
  at `text-7xl`), so the right edge never shows a gap. The directions are unchanged. Row 1 goes from 0 to -50% (left). Row 2,
  with `reverse`, goes from -50% to 0 (right), like the old `x: ["-50%", "0%"]`.
- **T5** It works as a server component: no hooks, no handlers, no client-only imports, and its only importer (page.tsx) is a
  server component. `w-max` is generated. No Tailwind utility or second `@keyframes marquee` collides. No `duration-*` class is on
  the rows (tailwindcss-animate also maps those to `animation-duration`).
- Reduced motion (globals.css:248-257): both marquee classes were added, and the blobs were already in the list.
  `text-gradient-animated` is rightly kept, because Hero.tsx:39 still uses it.
- **T6**: a 2048x2048 baseline RGB JPEG, 4:4:4, 735,627 bytes, in the same format as the HEAD original (4:4:4, no ICC or EXIF).
  It is the only changed file in `public/`. scene.gltf and scene.bin are untouched, as the contract says. package.json,
  next.config.mjs and tailwind.config.js are unchanged.
- tests/smoothness.test.mjs: its 20 tests map 1:1 to the 20 (static) criteria. CRLF is normalized, and the JPEG walk and the
  rule slicing follow the spec's recipe. None is vacuous. Run against HEAD code (exported read-only into the scratchpad), 16 fail.
  The 4 that pass (T1.3, T4.3, T6.2, T6.3) guard things that must stay unchanged. T3.1 is stricter than the spec, because it
  checks the whole comment-stripped file and not only classNames, which is fine. `node --test` gives 40/40 passing.
- Crew docs: spec, api-contract and decisions match the code. In decisions.md, the 2026-12-09 entry replaces the 12-08 marquee
  lines (22 s/28 s, "the loop jump stays").
- Accepted limits, no action needed: on a touchscreen laptop whose main pointer is a trackpad, a finger swipe still rotates the
  laptop (decisions.md). `hasMouse` is read again only when Laptop3D re-renders. So a 2-in-1 that switches mode without a reload
  catches up only after the laptop scrolls out of view and back. When the controls unmount, `dispose()` sets touch-action back to
  `auto`.

## Must fix
None.

## Should fix
None.

## Nice to have
1. **app/components/Laptop3D.tsx:4**: `useLoader` is imported but never used. It was unused before this change too.
   Fix: remove it from the import. Owner: ui-ux-dev.
2. **tests/smoothness.test.mjs:92-94** (T3.2): it counts `radial-gradient` and `animate-blob` in the raw file, comments included,
   so a future comment that names either one breaks an exact count. Fix: count in `stripComments(src)`. Owner: qa-tester.
3. **tests/smoothness.test.mjs:5, 7-8**: it imports `node:path`, but the spec's qa-tester section says to use only `node:test`,
   `node:assert/strict` and `node:fs`, as the two existing tests do. It is harmless, because node:path is built in.
   Fix: ``const rel = (p) => new URL(`../${p}`, import.meta.url)`` (the fs functions accept URLs), then drop the path import and
   `root`. Owner: qa-tester.

## Re-review: T7 + nice-to-haves
Scope: T7 in hooks/useCanvasCursor.ts, the `useLoader` import in Laptop3D.tsx, and the T3.2 and new T7.1 tests, checked against
spec.md T7. No other app file changed since the review above.

### Verified OK
- **T7** hooks/useCanvasCursor.ts:173-177 is correct. When the tab comes back, `ctx.running` is still set to true, and `render()`
  runs only if `lines` exists. I checked this with a simulation in the scratchpad. It runs the hook's real code with a stub DOM and
  an rAF queue that pauses while the tab is hidden. On hide and show before the first mouse move, HEAD throws "Cannot read
  properties of undefined (reading 'update')", and the new code doesn't. The first mouse move then builds the 12 lines and starts
  exactly one loop, because `onMousemove` calls `render()` while `running` is still true. After the trail has started, a tab
  switch restarts it as before.
- Laptop3D.tsx:4: `useLoader` is removed, and that is the only change to the file.
- tests/smoothness.test.mjs:92: T3.2 now counts in comment-stripped code. T7.1 (lines 202-210) checks what spec criterion T7.1
  says: the body has `ctx.running = true` and the guarded call, and every `render()` in it is guarded. It isn't vacuous, because
  HEAD's bare `render();` fails it. `node --test` gives 41/41 passing.
- Nice to have 3 above (the `node:path` import) is still open. It is optional.

### Must fix
None.

### Should fix
1. **hooks/useCanvasCursor.ts:122, 170-178** (an older bug, not caused by T7): after the trail has started, each tab switch most
   likely adds one more render loop. When the tab is hidden, the handler doesn't cancel the rAF callback already in the queue.
   Browsers pause that callback and run it when the tab comes back, while the handler also starts a new loop. In the
   simulation, 3 tab switches left 4 loops running at once. Each loop clears the canvas and updates the 12 trails again, so the
   desktop cost grows with every switch.
   Fix: store the rAF id (`raf = window.requestAnimationFrame(render)`), and call `cancelAnimationFrame(raf)` where the handler
   sets `ctx.running = false`. T7 and T7.1 stay unchanged. A simpler option is to delete the handler, because browsers already
   pause rAF in hidden tabs; then the architect and qa-tester would update T7 and T7.1.
   Confirm in Chrome first: scroll the laptop out of view, then count rAF calls per second before and after 3 tab switches
   (expect about 60 before and about 240 after). This needs the user's OK, because spec.md:234 limits this file to T7.
   Owner: ui-ux-dev.

### Nice to have
No new items.

## Re-review 2: T7 revised + intro text
Scope: the revised T7 in hooks/useCanvasCursor.ts (the handler is deleted), Hero.tsx:201, and the rewritten T7.1 test. This
section replaces the guard notes in "Re-review" above, and it resolves that section's Should fix 1.

### Verified OK
- **T7** hooks/useCanvasCursor.ts: the deletion is complete and matches the revised spec. The function and its comment, the
  `addEventListener('visibilitychange', …)` line and the matching `removeEventListener` line are gone. The diff removes 14 lines,
  adds none and changes nothing else. No file in app/, hooks/, lib/ or components/ mentions `handleVisibilityChange` or
  `visibilitychange`. `render`, `ctx.running` and the other listeners are unchanged.
- I re-ran the scratchpad simulation on the new file (rAF pauses while the tab is hidden). Hiding and showing the tab before the
  first mouse move throws nothing and draws nothing. The first mouse move starts 1 loop, and after 3 tab switches there is still
  only 1 loop. The cleanup's `ctx.running = false` makes the queued frame stop without scheduling another, so 0 loops are left,
  and a mouse move after cleanup draws nothing.
- An older, harmless gap, no action needed: the cleanup has never removed the `mousemove`, `touchmove` and `touchstart` listeners
  that `onMousemove` adds on the first move (`c` and `l`). They only update `pos`, and the cleanup runs only when `enabled`
  changes, because the site has one route.
- **Hero.tsx:201**: only this line changed, and only the paragraph's text node. The `motion.p` props and the JSX around it are
  untouched. The text has no `{ } < >` characters, the line endings are unchanged (LF), and the curly apostrophes and the en dash
  match the old text. One thing to confirm: the paragraph now starts with "I’m …", and the old "Hi!" is gone. Check that this
  matches the wording the user approved.
- **tests/smoothness.test.mjs:202-207** (T7.1) matches the revised spec criterion. In comment-stripped code it checks that there
  is no `visibilitychange` and no `handleVisibilityChange` (two checks, because the case differs). It also checks that the cleanup
  still has `ctx.running = false`. The `return () => {` pattern finds the useEffect cleanup, because the file has no other
  `return () => {`. The test isn't vacuous: HEAD and the guard version both contain `visibilitychange`, so both fail it.
  `node --test` gives 41/41 passing.

### Must fix
None.

### Should fix
None. Should fix 1 from "Re-review" is resolved by the deletion.

### Nice to have
No new items. Nice to have 3 from the first review (the `node:path` import) is still open and optional.
