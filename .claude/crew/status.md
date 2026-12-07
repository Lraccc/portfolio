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
- [ ] video-maker (C:\Projects\video-studio): portfolio-website.mp4, surplus-fund.mp4; music file pending from user
- [x] reviewer: 0 blockers, 1 should-fix (commit untracked files), 6 nits; fixes sent to qa-tester, architect
- [x] Team Lead: 21/21 tests, build passes, browser: 7 videos play, filters OK; found clipped title in surplus-fund.svg → backend-dev
- [x] Fixes: surplus-fund.svg title on 2 lines (browser-checked), test nits fixed, 20/20 pass
- [x] architect doc nits fixed; committed + pushed (user approved)
- [ ] Follow-ups F1 (surplus-fund video + poster), F2 (portfolio-website video) once videos land
