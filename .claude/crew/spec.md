# spec: Add 4 new certificates

## Goal
Show 4 new certificates (Advanced Institute of Technology × StackTrek) in the existing
Certificates grid, with clean file names. No new components, fields or dependencies.

## User stories
- As a visitor, I see the 4 new certificates as cards next to the existing 7.
- As a visitor, I can View (dialog) and Download each new certificate, like the others.

## Scope
- backend-dev: rename the 4 `SAUT-*.pdf` files in `public/Certificates/` (plain `mv`, same folder)
  to the names in api-contract.md.
- ui-ux-dev: add 4 entries (ids 8–11) at the top of the `certificates` array, before id 1, in
  `app/components/PortfolioGrid.tsx`, exactly as in api-contract.md. No other UI change.
- qa-tester: add tests in `tests/` run with `node --test` (nothing to install).

Out of scope: TESDA as issuer, a "type" field (program vs micro-credential), sorting,
certificate ID display, new components.

## Acceptance criteria
1. `public/Certificates/` contains the 4 files with the exact names in api-contract.md.
2. No file in `public/Certificates/` starts with `SAUT-`.
3. The `certificates` array has 11 entries, ids 1–11, unique; entries 1–7 are unchanged.
4. Entries 8–11 match api-contract.md exactly (title, issuer, date, fileName).
5. Every `fileName` in the array exists in `public/Certificates/`.
6. Each new card opens in the View dialog (PDF iframe) and Download serves the file.
7. `node --test` passes (auto-discovers `tests/*.test.mjs`).
8. `npm run build` passes.
