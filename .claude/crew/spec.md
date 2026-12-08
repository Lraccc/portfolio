# spec: Smooth scrolling, and no laptop dragging on touch screens

## Goal
The user's request: "make my portfolio smooth not laggy ... also i want the 3d laptop are not touchable when the screen
is for mobile phone ... because when they do scroll down it only rotates the 3d laptop instead of actual scroll down."

1. On touch screens (phones and tablets), a swipe that starts on the 3D laptop scrolls the page. The laptop still turns
   as the page scrolls. On desktop, dragging the laptop with the mouse still rotates it.
2. Scrolling is smooth on phones and desktops. This means removing the blur filters that redraw every frame, the React
   re-render on every scroll event, and the JS and repaint animations that run every frame. It also means shrinking the one
   oversized texture. The page must look essentially the same; each task says where it can change.

No new dependencies. `next.config.mjs`, `tailwind.config.js` and `package.json` are not touched. Nothing here costs money.

## User stories
- As a visitor on a phone or tablet, when I swipe up over the laptop, the page scrolls.
- As a desktop visitor, I can still drag the laptop with the mouse, and the mouse wheel over it scrolls the page.
- As any visitor, scrolling from top to bottom feels smooth and the page looks like it did before.

## User decisions (2026-12-09)
- **A1 (look): approved.** T2, T3 and the row-2 bullet of T5 change how a few things are drawn. They should look the same or
  almost the same, and each task says exactly what can differ.
- **A2 (scope): approved.** T1 covers every device whose main pointer is a finger, so phones and tablets.
- **O2 (seamless marquee loop): approved.** It is now part of T5.
- **O1 (compress the model geometry): declined for now.** See the end of this file.
- **T7 (cursor trail): approved**, in its revised form (remove the tab-switch handler).
- **Hero intro text:** the paragraph at `Hero.tsx:201` was replaced with text the user chose. This is a content change
  only, with no task and no test.

## Tasks (most impact first)

### T1. Laptop: no OrbitControls on touch screens (ui-ux-dev). This is the user's bug.
Root cause: `app/components/Laptop3D.tsx:102-108` mounts drei's `<OrbitControls>`. drei 10.6.1 uses three-stdlib's
OrbitControls. Its `connect()` sets `touch-action: none` on the canvas wrapper
(`node_modules/three-stdlib/controls/OrbitControls.js:300`), and one-finger drags become rotation. So the browser never
scrolls a swipe that starts on the laptop. `enableRotate={false}` would not help, because `connect()` sets
`touch-action: none` anyway.

Change: in `Laptop3D()`, render OrbitControls only when the main pointer is a mouse or trackpad. It is the same media query as
`CursorTrail.tsx:12`. Reading `window` during render is safe, because Laptop3D is loaded with `dynamic(..., { ssr: false })`
(`Hero.tsx:14`) and never renders on the server.
```tsx
// Touch screens get no OrbitControls: it sets touch-action: none, so a swipe on the laptop could not scroll the page.
const hasMouse = window.matchMedia("(pointer: fine)").matches
...
{hasMouse && (
  <OrbitControls ...same props as now... />
)}
```
Use exactly the name `hasMouse` and the query `(pointer: fine)`, because the tests look for them. Keep the OrbitControls props
unchanged. Do not add `pointerEvents: 'none'` to the Canvas. It is not needed: R3F's own listeners are passive and set no
touch-action. On desktop it would also stop dragging, because OrbitControls listens on that same wrapper div.

Look: on touch screens the camera stays at the Canvas default `[0, 3, 5]`, looking at the center. OrbitControls used to
clamp the camera to its 60° `minPolarAngle`, about 1° lower. Nobody should notice the difference.

Acceptance criteria:
1. (static) `Laptop3D.tsx` contains `matchMedia("(pointer: fine)")`, with either quote style.
2. (static) `Laptop3D.tsx` has at least one `<OrbitControls`, and every one of them is directly preceded by `hasMouse &&`
   (an optional `(` may come in between).
3. (static) The OrbitControls props still include `enableZoom={false}` and `enablePan={false}`.
4. (browser) In Chrome device mode (for example Pixel 7, touch) after a reload, a swipe that starts on the laptop scrolls the page.
   The laptop still turns while the page scrolls and keeps its gentle sway. The computed `touch-action` of the canvas's
   parent div is `auto`.
5. (browser) On desktop (no device mode), a mouse drag on the laptop still rotates it, and the mouse wheel over it scrolls the page.

### T2. Cards: drop the frosted-glass blur (ui-ux-dev). Needs A1.
`app/globals.css:138` `.glass-card { @apply bg-card/70 backdrop-blur-xl; }` is on 37 cards (Tech Stack 8, Featured
Projects 9, Certificates 11, Design Process 3, Timeline 6). Each visible card re-blurs whatever is behind it on every
frame while the page scrolls, and also while the background glows drift.
- `app/globals.css:138`: change to `@apply bg-card/70;`. Keep the 70% background and the border line.
- `app/components/PortfolioGrid.tsx:244`: remove `backdrop-blur` from the category pill.
- `app/components/PortfolioGrid.tsx:248`: remove `backdrop-blur-sm` from the hover overlay. Both sit over animated GIFs, so
  they re-blur on every GIF frame.
- Keep the Header's blur (`Header.tsx:24`). It is one small element.

Look: behind the cards there is only the page background (soft glows at 10% and a grid at 12% opacity). The blur has
almost nothing to blur, so the cards should look the same. On hover, the project image under the 75% black overlay is no
longer blurred.

Acceptance criteria:
1. (static) The `.glass-card { ... }` rule in `app/globals.css` contains no `backdrop-blur` and still contains `bg-card/70`.
2. (static) `app/components/PortfolioGrid.tsx` contains no `backdrop-blur`.
3. (static) Of all `.tsx` and `.css` files under `app/`, only `app/components/Header.tsx` contains `backdrop-blur`.
4. (browser) Compare before and after screenshots in the dark and the light theme for Tech Stack, Featured Projects, Certificates, Design Process
   and Timeline. The cards look the same.

### T3. Background glows: gradients instead of blur filters (ui-ux-dev). Needs A1.
`app/components/SiteBackground.tsx:25-37` has 4 blobs of 28-34rem with `blur-3xl` (`filter: blur(64px)`) and the
infinite `animate-blob` drift. The GPU re-applies a 64px blur to each visible blob on every frame in every section, and on
phones it works at 2-3x pixel density.

Change: on each blob, replace `rounded-full bg-<color>/10 blur-3xl` with a radial gradient of the same color and opacity:
`bg-[radial-gradient(closest-side,var(--tw-gradient-stops))] from-<color>/10 from-50%`
The colors stay as now: `primary`, `blue-500`, `violet-500`, `cyan-500`. The generated CSS was checked with the installed Tailwind
3.4.17. Keep the position, the size, `animate-blob` and the `animationDelay` values. The drift is a transform, which the
compositor runs almost for free once there is no filter. Add a one-line comment saying why.

Look: the colors, positions and drift stay the same. Each glow is solid out to half its radius and fades out by its edge,
so it ends a little closer to its center than the blurred one did. At 10% opacity this is hard to see.

Acceptance criteria:
1. (static) No `className` in `SiteBackground.tsx` contains a `blur-` class. Comments do not count.
2. (static) `SiteBackground.tsx` contains `radial-gradient` exactly 4 times and `animate-blob` exactly 4 times.
3. (static) It contains `from-primary/10`, `from-blue-500/10`, `from-violet-500/10` and `from-cyan-500/10`.
4. (browser) In the same screenshots as T2, the 4 glows are in the same places with the same colors.

### T4. Laptop: keep the scroll rotation in a ref (ui-ux-dev)
At `Laptop3D.tsx:43` and `:56`, `setScrollRotation` runs on every scroll event anywhere on the page. Each call re-renders
Laptop3D and the whole R3F scene, even when the laptop is off-screen.

Change: use `const scrollRotation = useRef(0)`. The existing scroll handler does
`scrollRotation.current += scrollDelta / 500`. Pass the ref to `LaptopModel` (prop type `RefObject<number>`, line 9),
which reads `scrollRotation.current` inside `useFrame` (line 21). The behavior is the same. Laptop3D then re-renders only
when `isVisible` changes.

Acceptance criteria:
1. (static) `Laptop3D.tsx` contains no `setScrollRotation` and contains `scrollRotation.current +=`.
2. (static) `Laptop3D.tsx` has exactly one `useState(`, the one for `isVisible`.
3. (static) The off-screen pause is still there: `frameloop={isVisible ? "always" : "never"}` and `dpr={[1, 1.5]}`.
4. (browser) Scrolling turns the laptop in the same direction and by the same amount as before.

### T5. Marquee: CSS animation instead of JS, and a seamless loop (ui-ux-dev). A1 and O2 approved.
At `app/components/Marquee.tsx:12-16` and `:32-36`, two Framer Motion `x` animations run in JavaScript on every frame,
forever, even off-screen. Row 2 (`:39`) uses `text-gradient-animated`, which repaints 4 copies of `text-9xl` text on every frame.
Each row is also only as wide as the screen, so `-50%` is half a screen and the row jumps back once per loop.
- `app/globals.css`: add this after `.animate-float-drift` (line 237), the same pattern as that block:
  ```css
  /* Marquee rows: a compositor-run transform instead of Framer Motion's per-frame JS */
  @keyframes marquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  .animate-marquee { animation: marquee 130s linear infinite; }
  .animate-marquee-reverse { animation: marquee 155s linear infinite reverse; }
  ```
  Also add `.animate-marquee` and `.animate-marquee-reverse` to the `prefers-reduced-motion` list (lines 240-247), like
  every other animation in the file.
- `Marquee.tsx`: the rows become plain `div`s with exactly these classes. Row 1 gets
  `className="flex w-max whitespace-nowrap animate-marquee"`, and row 2 gets
  `className="flex w-max whitespace-nowrap animate-marquee-reverse"`. `w-max` makes each row as wide as its 4 identical
  copies, so `-50%` is exactly 2 copies and the loop has no jump. Remove the framer-motion import and `"use client"`, since
  nothing client-only is left. The directions stay as now: row 1 moves left and row 2 moves right.
- Row 2 (A1): the span uses `text-gradient` instead of `text-gradient-animated`. Keep the class in globals.css, because
  `Hero.tsx:39` still uses it.

Speeds: one loop is now 2 copies. At desktop size (`md:text-9xl`) that is 4920 px for row 1 and 4584 px for row 2,
measured by the Team Lead in Chrome. 130 s and 155 s give about 38 and 30 px/s. That is the middle of today's desktop speeds
(33-43 and 26-34 px/s at 1440-1912 px wide), and it keeps today's row-2/row-1 speed ratio. On phones (`text-7xl`) the rows
move about 2.4x faster than today, because today's distance there is half of a narrow screen.

Look: row 2's colors stop shifting and use the site's heading gradient (primary → blue-600), as on "Featured
Projects". The violet tint goes away. With reduced motion turned on, both rows stand still; today they move anyway.

Acceptance criteria:
1. (static) `Marquee.tsx` does not match `from "framer-motion"` and contains no `<motion.`.
2. (static) `Marquee.tsx` contains `className="flex w-max whitespace-nowrap animate-marquee"` exactly once and
   `className="flex w-max whitespace-nowrap animate-marquee-reverse"` exactly once.
3. (static) `Marquee.tsx` contains `text-gradient` and does not contain `text-gradient-animated`.
4. (static) `app/globals.css` has `@keyframes marquee` with `translateX(-50%)`. Its `.animate-marquee` rule contains
   `marquee 130s linear infinite`, and its `.animate-marquee-reverse` rule contains `marquee 155s linear infinite reverse`.
5. (static) Both class names are inside the `@media (prefers-reduced-motion: reduce)` block.
6. (browser) The rows move in the same directions as before, at about today's desktop speed. They never jump when a loop
   restarts (scrub to a loop's end in DevTools → Animations). With DevTools Rendering → Paint flashing on, the marquee does
   not flash on every frame.

### T6. Laptop texture: 4096 → 2048 (backend-dev)
`public/3dImages/laptop/textures/Material.006_baseColor.jpeg` is 4096x4096 (2,537,813 bytes), which takes about 89 MB of GPU memory
with mipmaps. It is texture 1 in scene.gltf, used by 2 materials as both their color map and their emissive map. Uploading it causes
a hitch when the laptop first appears, and it puts memory pressure on phones. The other textures are 1024 or smaller.

Change: Python PIL is already installed, so nothing needs installing. Resize the file in place with the same name and format, so
`scene.gltf` stays unchanged:
```py
from PIL import Image
p = "C:/Projects/portfolio/public/3dImages/laptop/textures/Material.006_baseColor.jpeg"
Image.open(p).resize((2048, 2048), Image.LANCZOS).save(p, quality=90, subsampling=0)
```
`subsampling=0` keeps the original's full color resolution (4:4:4). A trial run on a copy gave 735,627 bytes and about 22 MB of GPU
memory. Change no other file in `public/`.

Acceptance criteria:
1. (static) The file starts with `FF D8` (JPEG), its SOF marker says 2048x2048, and it is at most 1,000,000 bytes.
2. (static) `scene.gltf` `images[].uri` is exactly `textures/Material_baseColor.png`, `textures/Material.006_baseColor.jpeg`,
   `textures/Display_baseColor.png`, `textures/Display_normal.png`, and each of those files exists.
3. (static) `scene.gltf` `buffers[0].byteLength` equals the size of `scene.bin` (6,132,912), so the model was not re-exported.
4. (browser) At its normal size, the laptop looks as sharp as before (compare before and after Hero screenshots).

### T7. Cursor trail: remove the tab-switch handler (ui-ux-dev)
It fixes two old bugs. hooks/useCanvasCursor.ts:168-177 `handleVisibilityChange`:
(1) throws "Cannot read properties of undefined (reading 'update')" when the tab is hidden and shown again before the first mouse move;
(2) adds one more render loop on every hide and show after the trail has started, because the frame queued before hiding still runs when the tab is shown. The Team Lead measured 39 trail redraws per second after the first mouse move, and 132 per second after 3 tab switches.
Browsers already pause requestAnimationFrame in hidden tabs, so the handler is not needed.

Change: delete the `handleVisibilityChange` function and its comment, the `document.addEventListener('visibilitychange', handleVisibilityChange)` line in the effect, and the matching `removeEventListener` line in the cleanup. Nothing else changes. The cleanup still sets `ctx.running = false` and removes the other listeners.

Rejected: the one-line `if (lines.length) render()` guard. It fixes (1) but not (2), and it keeps code that browsers make unnecessary.

Acceptance criteria:
1. (static) hooks/useCanvasCursor.ts contains no `visibilitychange` and no `handleVisibilityChange`, with comments not counted. The useEffect cleanup still contains `ctx.running = false`.
2. (browser, Team Lead) Hide and show the tab before the first mouse move: no console exception. After the first mouse move, the trail draws. After 3 more tab switches, the trail's redraw rate stays the same as after the first move (one loop).

## qa-tester
Write one new file, `tests/smoothness.test.mjs`, with every (static) criterion above. Use only `node:test`, `node:assert/strict` and
`node:fs`. Normalize CRLF to LF first. Leave the two existing test files as they are. Run everything with bare `node --test`
(`node --test tests/` fails on Node 24).
- For JPEG size, walk the segments from byte 2. Each segment is `FF`, a marker byte, then a 2-byte big-endian length. Stop
  at the first marker from `C0` to `C2`, where the height is at +5 and the width at +7 (big-endian, 2 bytes each).
- For "a rule contains", slice from the selector to its closing `}`. For the reduced-motion block, slice from
  `@media (prefers-reduced-motion: reduce)` to the end of that block.

## Team Lead
0. Before any change lands, build for production (`npm run build && npm start`) and open it in Chrome. Take the "before" screenshots
   (T2, T3 and the T6 Hero) and the "before" numbers below.
1. After the changes: `node --test` passes, `npm run build` passes, there are no console errors, and the (browser) criteria above hold.
2. Measure with the same settings before and after: Chrome device mode (Pixel 7), CPU 4x slowdown, the page fully loaded and
   the laptop visible. Run this once to warm up, then 3 times, and report the median.
   ```js
   (async () => {
     const gaps = []; let last = performance.now(), on = true
     const tick = (t) => { gaps.push(t - last); last = t; if (on) requestAnimationFrame(tick) }
     requestAnimationFrame(tick)
     for (let y = 0; y < document.documentElement.scrollHeight; y += 40) {
       scrollTo({ top: y, behavior: "instant" })
       await new Promise((r) => requestAnimationFrame(r))
     }
     on = false; gaps.sort((a, b) => a - b)
     console.log({ frames: gaps.length, over25ms: gaps.filter((g) => g > 25).length, p95ms: +gaps[Math.floor(gaps.length * 0.95)].toFixed(1) })
   })()
   ```
   Expected result: fewer frames over 25 ms and a lower p95 after the changes.

## Out of scope
- Making the cursor trail stop when the mouse is idle (`hooks/useCanvasCursor.ts`). It runs on desktop only and draws 12 thin lines,
  so it is too small a gain. T7's bug fix is the only change to that file.
- GIFs: the user chose to keep them, and next/image lazy-loads them.
- `next.config.mjs` image optimization: it is a config file, and Vercel image optimization can cost money.
- `textures/Display_baseColor1.png` (923 KB): scene.gltf does not reference it, so it is never downloaded. Deleting it gains
  no speed.
- The Hero's rotating role text keeps `text-gradient-animated`. It is one short line.
- These are already done and stay as they are: the off-screen render pause, dpr [1, 1.5], no shadows, CursorTrail off on touch and
  reduced motion, the Hero shapes in CSS, and Laptop3D in its own client-only chunk.

## Declined for now
- **O1:** Compress the laptop's geometry (`scene.bin`, 6.1 MB, 177k triangles) with a one-off tool run,
  `npx @gltf-transform/cli`. The user declined it on 2026-12-09. It would make the first load on mobile data faster, but it would not
  change scrolling.
