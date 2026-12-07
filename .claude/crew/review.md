# review: Follow-ups F1 + F2 (project videos) and the "CBegan" typo

Scope: uncommitted `git diff` (PortfolioGrid.tsx, Timeline.tsx, tests/projects.test.mjs, status.md, deleted
`public/ProjImages/surplus-fund.svg`) and untracked `public/ProjImages/surplus-fund.png`,
`public/ProjVideos/{surplus-fund,portfolio-website}.mp4`. Previous review (ids 7-9) is in git history.

## Verified OK
- PortfolioGrid.tsx:106 entry 1 gets `videoUrl: "/ProjVideos/portfolio-website.mp4"`; image stays `portfolio.gif` (spec F2).
- PortfolioGrid.tsx:123-124 entry 9: `imageUrl: "/ProjImages/surplus-fund.png"`, `videoUrl: "/ProjVideos/surplus-fund.mp4"` (spec F1). No other line changed.
- Timeline.tsx:17 "CBegan" -> "Began". Only change in the file.
- Both mp4s are byte-identical to `C:\Projects\video-studio\out\*.mp4` (sha256 match).
- Both mp4s: H.264 High, 1920x1080, 30 fps, 60 s, no audio track (user chose silent). Atom order `ftyp, moov, free, mdat`, so faststart: they stream before fully downloaded.
- Sizes 2,420,241 and 5,906,425 bytes: inside AC3's 1-6 MB range (portfolio-website has ~94 KB headroom).
- `surplus-fund.png`: 800x450 PNG, 118 KB, a resize of the video-studio poster. Not a GIF, so Next/Image optimizes it.
- `surplus-fund.svg` deleted; no code or test references it any more.
- tests/projects.test.mjs: AC6 entry 9 expects the new imageUrl + videoUrl; AC2 now asserts the png exists and the svg is gone. AC7/AC8 cover entry 1 unchanged, as the spec said.
- `node --test`: 20/20 pass.
- status.md: only the Team Lead's progress lines.

## Must fix
None.

## Should fix
None.

## Nice to have
1. **spec.md:85, 91-93, 25**: AC2 still lists `surplus-fund.svg`, AC7 says "Right now neither file exists", and the entry 9 table row says svg placeholder + no `videoUrl`. Fix: architect updates those lines to the shipped state (png, both videos present).
2. **public/ProjVideos/{surplus-fund,portfolio-website}.mp4**: pix_fmt is `yuvj420p` (full-range, Remotion default); the other 7 videos are `yuv420p`. All current browsers play it; colors may look very slightly different. Fix: none needed now (re-encoding is out of scope); add `--color-space`/yuv420p to future Remotion renders if it shows.
