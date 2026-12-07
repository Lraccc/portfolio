# review: Add 3 carl-workshop projects (ids 7-9) + GIF shrink

Scope: `git diff` (PortfolioGrid.tsx, CLAUDE.md, .claude/crew/*, 4 GIFs), untracked `public/ProjVideos/{mark-robert-donabelle,maribels-50th}.mp4`,
`public/ProjImages/{mark-robert-donabelle,maribels-50th}.webp`, `public/ProjImages/surplus-fund.svg`, `tests/projects.test.mjs`.

## Verified OK
- Entries 7, 8, 9 (PortfolioGrid.tsx:117-124, 151-168) match spec.md character for character: titles, descriptions, imageUrl, videoUrl, category, key order. Id 9 has no `videoUrl`. Array order is 6,1,2,9,3,4,5,7,8. No other line of the file changed.
- Every claim in the 3 descriptions traces to carl-workshop `src/data/projects.ts` (deliverables, features, result, caseStudy). Nothing invented.
- The 2 mp4s and 2 webp files are byte-identical to `carl-workshop/public/media/projects/` (cmp). Every imageUrl/videoUrl in `projects` resolves to a file whose name matches case exactly.
- surplus-fund.svg matches the spec byte for byte. It parses as XML, contains no script, href, url(), event handler or foreignObject, and renders to 1600x1000 (sharp). Title fits with margin; the card's `object-cover` only trims the sides.
- GIFs vs `git show HEAD` (ffprobe -count_frames): frame count, fps and duration are unchanged, and each still has the NETSCAPE2.0 loop block with count 0 (infinite).
  portfolio 131 fr / 8.74 s, 1759x922 -> 800x419; koda 303 / 20.2 s, 1912x956 -> 800x400; surplus-vision 187 / 12.47 s, 1358x644 -> 800x379; lola 332 / 33.2 s, 426x240 unchanged (recompressed only). Aspect ratios are kept. Mid-animation frames look the same side by side at 800px.
- Tests: no always-true asserts. The test's own parser reads all 9 entries with every field, so AC8 really checks all 18 URLs. AC6 `deepEqual` fails on a missing or extra `videoUrl`. `node --test` passes 21/21.

## Findings

### blocker
None.

### should-fix
1. **Untracked files**: the 5 media files and `tests/projects.test.mjs` are untracked (`??`). If the commit includes only PortfolioGrid.tsx, cards 7-9 show broken images and Watch Video returns 404 on the deployed site.
   Fix: `git add public/ProjVideos public/ProjImages tests/projects.test.mjs` in the same commit. Owner: Team Lead.

### nit
2. **tests/projects.test.mjs:87-89**: the "entry 9 has no videoUrl" test repeats what AC6 `deepEqual` (expected id 9 has no videoUrl) and AC7 already check. Because of `byId(9)?.`, it also passes if entry 9 is missing.
   Fix: delete it. Owner: qa-tester.
3. **spec.md:113 (F1)**: the step "update the expected imageUrl for entry 9" is incomplete. At F1, AC6 also fails unless the expected entry 9 gets `videoUrl: "/ProjVideos/surplus-fund.mp4"`, and test 87-89 fails unless it is deleted.
   Fix: say "update imageUrl and add videoUrl to expected entry 9". Owner: architect.
4. **tests/projects.test.mjs:98**: AC8 skips any URL the parser did not read (`u && ...`). An entry written with single quotes or a template string would pass without being checked. All 9 parse today.
   Fix: add `for (const p of projects) assert.ok(p.imageUrl, \`no imageUrl: ${p.id}\`)`. Owner: qa-tester.
5. **spec.md:54, decisions.md:20**: the spec and decisions say the posters are cropped "like Lola's portrait entry", but `lola.gif` is 426x240 landscape. The new 608x1080 posters are the first portrait card images. In a 256px-high card, only the middle third shows: Maribel's frames well, but the top of "Mark Robert" is cut off. Fixing that needs `object-position`, which is out of scope. Check it in the manual dev step (AC12).
   Fix: correct the wording. Owner: architect.
6. **public/ProjImages/maribels-50th.webp**: the poster shows a private party's venue address (subdivision, barangay, city) and date. carl-workshop already publishes it and the event is past, so the risk is low.
   Fix: none needed unless the user wants it blurred. Owner: user's call.
7. **decisions.md**: the GIF shrink (user-approved, not in the spec) appears only in status.md.
   Fix: add one line to decisions.md: "Shrink GIFs over 2 MB to max 800px wide, same frames and timing." Owner: architect.
