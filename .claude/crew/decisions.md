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
