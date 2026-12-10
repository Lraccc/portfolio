# status

## 2026-12-07: Add 4 AIT × StackTrek certificates
- [x] Crew setup approved by user
- [x] architect: spec + api-contract (approved by user)
- [x] backend-dev: rename 4 SAUT files
- [x] ui-ux-dev: append ids 8–11 to certificates array
- [x] qa-tester: tests in tests/certificates.test.mjs, 9/9 pass (`node --test`)
- [x] reviewer: 1 blocker (stale git-HEAD test) fixed by qa-tester; 8/8 pass
- [x] Team Lead: `npm run build` passes

## 2026-12-07: Add 3 carl-workshop projects + promo videos
- [x] architect: spec (approved by user; user keeps portfolio.gif, wants it faster another way)
- [x] backend-dev: copy 2 videos + 2 posters, surplus-fund.svg, shrink GIFs over 2 MB (max 800px wide): portfolio 9.8→2.8 MB, koda 3.5→1.3, surplus-vision 2.2→1.6, lola 3.6→2.3
- [x] ui-ux-dev: add project ids 7, 8, 9 (order 6,1,2,9,3,4,5,7,8)
- [x] qa-tester: tests/projects.test.mjs, 21/21 pass (`node --test`)
- [x] video-maker (C:\Projects\video-studio): out/portfolio-website.mp4 (5.9 MB), out/surplus-fund.mp4 (2.4 MB), PNG posters; silent, music file pending from user. Portfolio video's grid shot shows the old 6 projects
- [x] reviewer: 0 blockers, 1 should-fix (commit untracked files), 6 nits; fixes sent to qa-tester, architect
- [x] Team Lead: 21/21 tests, build passes, browser: 7 videos play, filters OK; found clipped title in surplus-fund.svg → backend-dev
- [x] Fixes: surplus-fund.svg title on 2 lines (browser-checked), test nits fixed, 20/20 pass
- [x] architect doc nits fixed; committed + pushed (user approved)
- [x] Team Lead: fixed "CBegan" typo in app/components/Timeline.tsx (user approved; ships with the video push)
- [x] video-maker: re-filmed Featured Projects (4 filters, new cards), watch-video, timeline (typo gone), mobile shots; portfolio-website.mp4 5.9 MB
- [x] User: no music, ship the videos silent
- [x] F1 + F2 shipped silent (user: no music): 20/20 tests, build OK, files served, reviewer 0 blockers; Chrome click test skipped (extension disconnected). spec.md lines 25, 85, 91-93 still describe the pre-F1 state

## 2026-12-08: Smooth scrolling, no laptop dragging on touch screens
- [x] Team Lead: GBrain recall found nothing related
- [x] architect: spec + api-contract + decisions
- [x] Team Lead baseline (prod build, headless Chrome over CDP, Intel HD GPU; script in the session scratchpad): phone swipe on the laptop scrolls 0 px (control swipe on hero text: 285 px); phone (Pixel 7, 4x CPU): 259/448 frames > 25 ms, p95 40.1 ms; desktop 1440x900: 36/212, p95 27.7 ms
- [x] Team Lead: confirmed O2 in Chrome: each marquee row travels 951 px per loop, one copy is 2,428 px (row 2: 2,292 px), so it jumps back
- [x] User approved (2026-12-09): all 6 fixes incl. look changes (A1), phones and tablets (A2), fix the marquee jump (O2). O1 (compress scene.bin): not now
- [x] architect: folded O2 into T5 (w-max rows, 130 s / 155 s loops)
- [x] backend-dev: T6 texture 4096 -> 2048: 2,537,813 -> 735,627 bytes, 2048x2048 JPEG, scene.gltf/bin unchanged (Team Lead re-checked)
- [x] ui-ux-dev: T1-T5, no deviations; build OK
- [x] qa-tester: tests/smoothness.test.mjs, 20 static tests (T1.1-T6.3); 40/40 pass with bare `node --test`; 16 of 20 fail on HEAD code (the other 4 guard unchanged things: T1.3, T4.3, T6.2, T6.3)
- [x] reviewer: 0 must, 0 should, 3 nice-to-have. Fixed: unused `useLoader` import (ui-ux-dev), T3.2 ignores comments (qa-tester). Kept: `node:path` import in the test (Team Lead allowed it)
- [x] Team Lead after-measurement (same script, same settings): phone swipe on the laptop 0 -> 285 px; phone 4x CPU frames > 25 ms median 259 -> 85 of 448 (runs 212-337 -> 51-208); desktop 36 -> 22 of 212 (runs overlap, so within noise); p95 unchanged (40 / 27 ms)
- [x] Team Lead browser checks: before/after screenshots match in dark + light (mean pixel diff < 1 on card sections; hero shapes are random, marquee moved as planned); desktop drag rotates the laptop, wheel over it scrolls; marquee half-row = exactly 2 copies (seamless); build 198 -> 197 kB first load
- [x] Team Lead found an old console exception (cursor trail: tab hidden + shown before the first mouse move); user approved fixing it (T7, one-line guard)
- [x] reviewer re-review: same handler stacks a render loop per tab switch; Team Lead confirmed with a CDP repro: 39 -> 132 trail redraws/s after 3 switches. User approved deleting the handler (T7 revised, replaces the guard)
- [x] User asked for a more professional hero intro; chose the "Concise and professional" draft; ui-ux-dev updated Hero.tsx:201
- [x] T7 revised: architect spec, ui-ux-dev deleted the handler, qa-tester rewrote T7.1 (fails on HEAD)
- [x] reviewer re-review 2: 0 must, 0 should; loop stacking resolved
- [x] Team Lead final: `node --test` 41/41, build OK (197 kB first load); CDP repro on the final build: no exception on hide/show before the first mouse move, trail 52 -> 57 redraws/s after 3 switches (was 39 -> 132)
- [x] Team Lead interleaved A/B (old build exported with git archive on :3006 vs new on :3005, 6 runs each, alternating, nothing else running): desktop slow frames 31.5 -> 4.5, p95 26.8 -> 13.5 ms, main thread 2.45 -> 1.30 s; phone (Pixel 7, 4x CPU) slow frames 403 -> 291 of ~446, p95 53.4 -> 40.1 ms, main thread 15.5 -> 11.4 s, JS 3.57 -> 1.00 s. Earlier single runs were too noisy to use
- [x] Team Lead experiment: hiding the 7 GIFs barely changes phone cost (297.5 vs 298.5 slow frames), so GIFs are not the next lever; remaining phone cost is the rendering pipeline
- [x] Cleanup: temp folder .ab-before, servers, headless Chrome and the Chrome tab removed; GBrain notes saved (8)
- [x] Committed + pushed to master (user approved 2026-12-09): smoothness commit + intro commit

## 2026-12-10: Curated tech stack
- [x] architect: spec (4 categories / 19 items, binding table, 7 new iconMap entries) + decisions; api-contract unchanged (no backend)
- [x] ui-ux-dev: rewrote the `techStack` array in app/components/TechStack.tsx (data only) + added the 7 `iconMap` entries in lib/techIcons.tsx; the JSX region is byte-identical to HEAD
- [x] backend-dev: no-op confirmed (no backend, no API routes, `public/` untouched)
- [x] qa-tester: tests/techstack.test.mjs, 17 tests (AC1-AC17); suite 58/58; 6 pass / 11 fail against the original HEAD code
- [x] reviewer: 0 must fix, 4 should fix, 6 nice to have. Verified the "Must NOT change" list byte-for-byte (the JSX region diffs clean against HEAD)
- [x] Team Lead: `npm run build` passes from `C:\Projects\portfolio` (capital P); browser check in dark and light: 4 cards in one row, 19/19 linked icons, 0 console errors
- [x] Team Lead: fixed the reviewer's AC16 finding (the test asserted the two source files were still dirty, so it failed after a commit); qa-tester dropped the two positive assertions
- [x] User approved fixing the Tailwind content glob (`./lib/**/*.{ts,tsx}`) after the reviewer found the icon brand colours were never generated — the icons rendered monochrome. Backup at tailwind.config.js.bak. All 19 icons now show their brand colour; the monochrome marks (Next.js, Express, Vercel, 3js, GitHub) flip white in dark and black in light

