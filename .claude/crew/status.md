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
