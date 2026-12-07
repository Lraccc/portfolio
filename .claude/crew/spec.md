# spec: Add 3 carl-workshop projects to Featured Projects

## Goal
Add 3 projects from `C:\Projects\carl-workshop` to the Featured Projects grid (`projects` array in
`app/components/PortfolioGrid.tsx`). Same entry shape, same card UI, no new components, fields or
dependencies. Facts come only from `C:\Projects\carl-workshop\src\data\projects.ts`.

The data shape does not change, so `api-contract.md` is unchanged; this spec is the source of truth
for the exact entries and file names.

## User stories
- As a visitor, I see the wedding and 50th-birthday invitation sites as cards, and "Watch Video" plays
  their walkthrough in the existing video dialog.
- As a visitor, I see the Surplus Fund backend as a card now, with a "Backend Development" filter,
  even though its video is not ready yet (no "Watch Video" button until it is).

## Entries (ids 7-9, entry shape unchanged)
Strings are double-quoted in the code (like Lola's entry); `—` is U+2014 like the existing titles.
None of the strings contain a double quote.

| id | title | category | imageUrl | videoUrl |
|----|-------|----------|----------|----------|
| 7 | `Mark Robert & Donabelle — Wedding Invitation Website` | `Web Development` | `/ProjImages/mark-robert-donabelle.webp` | `/ProjVideos/mark-robert-donabelle.mp4` |
| 8 | `Maribel's 50th Birthday — Surprise Party Invitation Website` | `Web Development` | `/ProjImages/maribels-50th.webp` | `/ProjVideos/maribels-50th.mp4` |
| 9 | `Surplus Fund Management System — Backend API & Analytics Engine` | `Backend Development` | `/ProjImages/surplus-fund.svg` (placeholder) | none (no `videoUrl` key at all) |

Descriptions, exactly:
- 7: `Wedding invitation website that opens from a wax-sealed envelope to the couple's song, with a live countdown, venue directions, gallery, attire guide, FAQs, RSVPs, and guest video greetings that only the couple can view.`
- 8: `Private invitation site for a surprise 50th birthday that asks guests to keep the secret, with the venue and one-tap directions, RSVPs with a message for the celebrant, a guest list, and greetings from guests who cannot attend.`
- 9: `NestJS backend that collects foreclosure and surplus-property leads from multiple sources, hands qualified ones to the sales CRM, and powers the analytics dashboard, with close to twenty rounds of tests and load-tested uploads.`

### Grid order (array order, by id)
`6, 1, 2, 9, 3, 4, 5, 7, 8`. In words: Koda, Portfolio Website, Surplus Vision, **Surplus Fund**, Kul Joniel,
CampusEats, Lola's 80th, **Mark Robert & Donabelle**, **Maribel's 50th**. This follows carl-workshop's
own order: Surplus Fund comes right after Surplus Vision, and the two invitation sites come after Lola's 80th.
Nine cards make three full rows in the 3-column grid.

Filter buttons are derived from the categories, so they become: `All, Web Development, Backend Development, Mobile App`.

## Scope

### backend-dev (owns `public/`)
Copy these files as they are (no re-encoding), from `C:\Projects\carl-workshop\public\media\projects\`:

| source | destination | bytes |
|--------|-------------|-------|
| `mark-robert-donabelle.mp4` | `public/ProjVideos/mark-robert-donabelle.mp4` | 5,095,693 |
| `maribels-50th.mp4` | `public/ProjVideos/maribels-50th.mp4` | 3,743,357 |
| `mark-robert-donabelle.webp` | `public/ProjImages/mark-robert-donabelle.webp` | 24,996 |
| `maribels-50th.webp` | `public/ProjImages/maribels-50th.webp` | 33,990 |

Size check: the existing `public/ProjVideos/*.mp4` files are 3.2-5.4 MB, and they are byte-identical copies of the
carl-workshop files. The two new videos (5.1 MB and 3.7 MB) are in the same range. The posters are 608x1080
portrait. They are the first portrait card images, since `lola.gif` is landscape. The card's `object-cover` shows their
middle part. The browser check found them fine: the top of the "Mark Robert" title sits slightly under the category
pill, and no change is needed.

Create `public/ProjImages/surplus-fund.svg` starting from this content. It is a temporary placeholder in the
site's dark-theme colors. `images.unoptimized: true` in `next.config.mjs` means `next/image` needs no extra config.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <rect width="1600" height="1000" fill="#020817"/>
  <text x="800" y="480" text-anchor="middle" font-family="system-ui, sans-serif" font-size="72" font-weight="700" fill="#f8fafc">Surplus Fund Management System</text>
  <text x="800" y="570" text-anchor="middle" font-family="system-ui, sans-serif" font-size="44" fill="#3b82f6">Backend API &amp; Analytics Engine</text>
</svg>
```
(`&amp;` is required: a bare `&` makes the SVG invalid XML.)
In the built version, the title wraps onto two lines because one line clipped in the 256px-high card. The file in
`public/ProjImages/` is the source of truth.

### ui-ux-dev (owns `app/`)
In `app/components/PortfolioGrid.tsx`, add the 3 entries above to the `projects` array in the grid order
above. Use the same key order as the existing entries: `id, title, description, imageUrl, videoUrl?, category`.
Make no other change: existing entries, the card markup and the dialog stay as they are.

### qa-tester (owns `tests/`)
Add `tests/projects.test.mjs`, run with plain `node --test`. Keep `tests/certificates.test.mjs` as it is;
it reads the certificates array, which comes first in the file, so these changes do not affect it.
To parse the array, slice from `const projects = [` to the first `\n]\n` after it. Normalize CRLF first,
as the existing test does. Split the slice into entries and read `id: (\d+)` and each `key: "..."`.
`description:` may put its value on the next line.

## Acceptance criteria
1. `public/ProjVideos/` contains `mark-robert-donabelle.mp4` and `maribels-50th.mp4`.
2. `public/ProjImages/` contains `mark-robert-donabelle.webp`, `maribels-50th.webp` and `surplus-fund.svg`.
3. Every `.mp4` in `public/ProjVideos/` is between 1,000,000 and 6,000,000 bytes. The existing videos are
   3.2-5.4 MB. This catches a truncated copy or a raw, unencoded video.
4. Every file name in `public/ProjVideos/` is lowercase-hyphenated: `/^[a-z0-9]+(-[a-z0-9]+)*\.mp4$/`.
5. The `projects` array has 9 entries with unique ids, in exactly this order: `6, 1, 2, 9, 3, 4, 5, 7, 8`.
6. Entries 7, 8 and 9 match this spec exactly: title, description, imageUrl, category, and videoUrl for 7 and 8.
7. Entry 9 has a `videoUrl` if and only if `public/ProjVideos/surplus-fund.mp4` exists. Entry 1 has a
   `videoUrl` if and only if `public/ProjVideos/portfolio-website.mp4` exists. Right now neither file
   exists, so neither entry has a `videoUrl`. This test stays valid through follow-ups F1 and F2.
8. Every `imageUrl` and `videoUrl` in `projects` points to an existing file under `public/`.
9. The distinct categories, in array order, are exactly `Web Development, Backend Development, Mobile App`.
10. `node --test` passes, for both test files.
11. `npm run build` passes.
12. Manual check in `npm run dev`:
    - Cards 7 and 8 show their poster, and "Watch Video" opens the dialog and plays the portrait video.
    - Card 9 shows the placeholder title card and no "Watch Video" button.
    - The "Backend Development" filter shows only card 9.

Out of scope: new fields (for example `orientation`) or components, live links, re-encoding videos, moving the
new cards to the top, and fixing the `|| "/placeholder.svg"` fallback (that file does not exist, but every
entry has an `imageUrl`).

## Later follow-ups (not part of this build; each happens once its file exists)
The video-maker exports a video and a poster still. Its source folder is `C:\Projects\video-studio\out\`,
which does not exist yet.

**F1: Surplus Fund video** (when `surplus-fund.mp4` and its poster arrive)
- backend-dev:
  - Copy `surplus-fund.mp4` to `public/ProjVideos/surplus-fund.mp4`. It must meet AC3.
  - Copy the poster (`surplus-fund.webp`, or `.png` if there is no webp) to `public/ProjImages/surplus-fund.webp` (or `.png`).
  - Delete `public/ProjImages/surplus-fund.svg`.
- ui-ux-dev: on entry 9, add `videoUrl: "/ProjVideos/surplus-fund.mp4"` and change `imageUrl` to the poster path.
- qa-tester: in AC6's expected entry 9, change `imageUrl` to the poster path and add
  `videoUrl: "/ProjVideos/surplus-fund.mp4"`. AC7 and AC8 then cover the rest.

**F2: Portfolio Website video** (when `portfolio-website.mp4` arrives)
- backend-dev: copy it to `public/ProjVideos/portfolio-website.mp4`. It must meet AC3.
- ui-ux-dev: on entry 1, add `videoUrl: "/ProjVideos/portfolio-website.mp4"`. Its image stays `portfolio.gif`.
  The user chose to keep the GIFs, and this one was shrunk to 2.8 MB, so the poster is not used.
- qa-tester: no test change. AC7 and AC8 already cover it.
