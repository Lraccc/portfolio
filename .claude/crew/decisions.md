# decisions

## 2026-12-07: Add 4 AIT × StackTrek certificates
- Reuse the existing `certificates` array and card UI; append ids 8–11. No new fields (no
  "program vs micro-credential" type, no certificate ID), no new components.
- Issuer is "Advanced Institute of Technology × StackTrek". TESDA's seal is on the certificates
  but TESDA is not the issuer, so it is not listed.
- Rename `SAUT-*` files to user-approved readable names (plain `mv`, same folder).
- Program dates span May 11–15, 2026; use the completion date 2026-05-15.
- Tests use Node's built-in runner (`node --test tests/`); nothing is installed.
- Run tests with plain `node --test`: on Node 24, `node --test tests/` fails ("Cannot find module ...\tests"); bare `node --test` auto-discovers `tests/*.test.mjs`.
- 2026-12-07: User asked for the new certificates to show first; ids 8–11 moved to the top of the array.

## 2026-12-07: Add 3 carl-workshop projects (ids 7–9) to Featured Projects
- The project entry shape is unchanged, so api-contract.md is not touched. spec.md holds the exact
  entries. Descriptions use only facts from carl-workshop `src/data/projects.ts`.
- Media is copied as is, with no re-encoding. The existing `public/ProjVideos/*.mp4` files (3.2–5.4 MB)
  are byte-identical to carl-workshop's. The new ones (5.1 MB and 3.7 MB) fit that range.
- The two invitation cards use carl-workshop's .webp posters (608x1080 portrait). They are the first
  portrait card images, since `lola.gif` is landscape, and `object-cover` shows their middle part.
  Browser check: fine. The top of "Mark Robert" sits slightly under the category pill; no change.
- Surplus Fund image: a tiny SVG title card, `public/ProjImages/surplus-fund.svg`. Rejected options:
  - `surplus-vision.gif`: it would duplicate the card right next to it and show a UI for a backend project.
  - Leaving out `imageUrl`: the `/placeholder.svg` fallback file does not exist, and it would make
    `imageUrl` optional, which changes the shape.
  The video-maker's poster replaces it in follow-up F1, and the SVG is deleted then.
- Surplus Fund category is "Backend Development" because it is accurate. Its filter button is added
  automatically; "Mobile App" already sets the precedent of a single-project category.
- Grid order follows carl-workshop's own order: Surplus Fund after Surplus Vision, and the invitation sites
  after Lola's 80th. Moving them to the top later is only a reorder.
- `videoUrl` is set only when its file exists. A test enforces this both ways for ids 1 and 9, so
  follow-ups F1 (Surplus Fund) and F2 (Portfolio Website) add the file and the field together.
- `surplus-fund.svg`: the title now wraps onto two lines, because one line clipped in the 256px-high card.
- User kept the GIFs but approved shrinking every GIF over 2 MB in place: at most 800px wide, same names,
  same frames and timing. Results: portfolio 9.8→2.8 MB, koda 3.5→1.3 MB, surplus-vision 2.2→1.6 MB,
  lola 3.6→2.3 MB.

## 2026-12-08: Smooth scrolling + no laptop drag on touch screens
- Touch fix: render OrbitControls only when `matchMedia("(pointer: fine)")` matches, the same test as CursorTrail. Root
  cause checked: drei 10.6.1 uses three-stdlib's OrbitControls, not the copy in three/examples, and its `connect()` sets
  `touch-action: none` on the canvas wrapper (three-stdlib/controls/OrbitControls.js:300). Rejected options:
  - `useIsMobile()` (width < 768): it misses tablets, which have the same bug, and turns dragging off in narrow desktop
    windows. It also returns false on its first render, so OrbitControls would mount and then unmount.
  - `enableRotate={false}` on touch: `connect()` still sets `touch-action: none`.
  - `pointerEvents: 'none'` on the Canvas: not needed, because R3F's listeners are passive and set no touch-action. OrbitControls
    listens on that same wrapper, so on desktop it would stop dragging.
  - `(any-pointer: coarse)`: it would also turn off mouse dragging on touchscreen laptops.
  Accepted limit: on a touchscreen laptop whose main pointer is a trackpad, a finger swipe on the laptop still rotates it.
- Scroll rotation: keep the scroll listener and store the total in a ref that `useFrame` reads. Rejected: reading
  `window.scrollY` inside useFrame. It can force a layout every frame and changes the rotation after a mid-page reload.
- Cards: drop `backdrop-blur-xl` from `.glass-card` and keep `bg-card/70`, since what is behind the cards is already soft
  (glows at 10%, grid at 12%). Also drop the 2 blurs that sit over the project GIFs. The Header keeps its one blur. Rejected:
  blur on desktop only (`lg:`), which is more code, and desktops scroll better without it too. Also rejected: a more opaque
  card, since nothing sharp shows through.
- Glows: radial gradients (`closest-side`, `from-<color>/10 from-50%`) instead of `blur-3xl`. The drift animation stays,
  because the compositor runs it cheaply. The classes compile with the installed Tailwind 3.4.17. Rejected: keeping the blur and
  stopping the drift, which loses the drift while the gradient is cheaper to draw anyway. Also rejected: bigger boxes to match the
  blur's reach exactly, which means more edits for a difference that does not show at 10%.
- Marquee: CSS keyframes in globals.css, the same pattern as `.animate-float-drift`, with the same 22s and 28s and the same
  directions. Both classes are added to the reduced-motion list like every other animation. Row 2 uses the existing `text-gradient`.
  Rejected options:
  - Keeping `text-gradient-animated` on row 2: it repaints 4 copies of text-9xl every frame.
  - A new static multi-stop gradient class: more CSS for nearly the same look.
  - Animations in tailwind.config.js: a config file.
- Texture: `Material.006_baseColor.jpeg` goes from 4096 to 2048 with the same name and format, saved as JPEG q90 4:4:4 with the installed PIL. The
  trial went from 2,537,813 to 735,627 bytes, and GPU memory from about 89 MB to about 22 MB. Rejected options:
  - 1024: the keyboard and the edges may look soft.
  - WebP or KTX2: needs a gltf edit or extra tools.
  - Geometry compression: needs an install, and it only speeds up the first load, not scrolling. It is offered to the user as O1.
- Not done:
  - Stopping the cursor trail when idle: desktop only, small cost, and the code is `@ts-nocheck`.
  - GIF conversion: the user kept the GIFs.
  - next.config image optimization: a config file, and it can cost money on Vercel.
  - Deleting the unreferenced `Display_baseColor1.png`: it is never downloaded.
  - The Hero role text keeps its animated gradient: it is one short line.
- Found, not fixed: each marquee row is only as wide as the screen, so `-50%` is half a screen and the row snaps back
  once per loop. The CSS version keeps this exactly. A seamless loop is optional O2 and would change the speed on phones.
- 2026-12-09: User decisions: A1 and A2 approved, O1 declined for now, O2 approved. O2 is now part of T5. Both marquee
  rows get `w-max`, so `-50%` is exactly 2 of the 4 identical copies and the loop no longer jumps. The durations are
  130 s and 155 s. At desktop size (`md:text-9xl`), one loop is 4920 px and 4584 px, measured by the Team Lead in Chrome,
  so the speeds are about 38 and 30 px/s. That is the middle of today's desktop speeds (33-43 and 26-34 px/s at 1440-1912
  px wide). I chose 155 s over the suggested 150 s because it keeps today's row-2/row-1 speed ratio (0.78 against today's
  0.79; 150 s gives 0.81). Phones (`text-7xl`) move about 2.4x faster than today, which matches what the user was told.
  Rejected: `w-max` with the old 22 s and 28 s, which would be 5-7x faster on desktop.
- 2026-12-09: User approved T7: `handleVisibilityChange` in `hooks/useCanvasCursor.ts` calls `render()` only once the trail exists (`if (lines.length)`), because showing the tab again before the first mouse move threw "Cannot read properties of undefined (reading 'update')" (an old bug the Team Lead found in Chrome). The idle-stop optimization stays out of scope.
- 2026-12-09: T7 revised (user approved): delete `handleVisibilityChange` and its `visibilitychange` listener in `hooks/useCanvasCursor.ts`. Browsers already pause requestAnimationFrame in hidden tabs, and the handler caused two old bugs: an exception when the tab was shown before the first mouse move, and one extra render loop per hide and show (Team Lead measured 39 redraws/s after the first move, 132/s after 3 tab switches). Rejected: the first T7's `if (lines.length) render()` guard, which fixes only the exception and keeps code the browser makes unnecessary.
