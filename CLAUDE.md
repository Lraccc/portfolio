# Portfolio

Next.js 15 personal portfolio. No backend/API routes. Certificates live in `public/Certificates/`
and are listed in the `certificates` array in `app/components/PortfolioGrid.tsx`.

## Crew Folders
- architect: .claude/crew/spec.md, .claude/crew/api-contract.md, .claude/crew/decisions.md
- ui-ux-dev: app/, components/, hooks/, lib/, styles/
- backend-dev: public/ (no server code exists; owns asset files)
- qa-tester: tests/ (Node's built-in test runner, nothing to install)
- reviewer: .claude/crew/review.md only (does not change code)
- video-maker: nothing in this repo; works in C:\Projects\video-studio. backend-dev copies its finished MP4s into public/ProjVideos/
- Team Lead: CLAUDE.md, .claude/crew/status.md
