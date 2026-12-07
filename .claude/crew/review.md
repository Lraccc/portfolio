# review: Add 4 new certificates

Scope: `git diff app/components/PortfolioGrid.tsx`, 4 renamed PDFs in `public/Certificates/`, new `tests/certificates.test.mjs`.

## Verified OK
- Entries 8–11 (PortfolioGrid.tsx:59–86) match api-contract.md exactly: ids, order, titles, dates, file names. Issuer is U+00D7 in all 4 entries and in the test.
- The 4 file names contain only letters, spaces, `-` and `.`, so `certificateHref` only produces `%20`. That is the same pattern as the existing `CARL JANSSEN TAMPUS-7475.pdf`, so the View iframe and the `<a download>` both resolve. All names are NFC.
- PDF contents match their names. The certificate ID, title and date on each certificate match its entry (pdftotext): HSZAZJQ8C = Ensure/05-13, CHZ5QC5S6 = Implement/05-15, X6YJ2U597 = Utilize/05-13, program = 05-11..15.
- Only additions in the diff, with no extra code, fields or deps.

## Findings

### blocker
1. **tests/certificates.test.mjs:41-42**: The test compares the working tree to `git show HEAD`. Once this change is committed, HEAD has 11 entries, so `assert.equal(head.length, 7)` fails on the next `node --test` run. It would also fail on any later, intended edit of entries 1–7, because "unchanged" is only true for this one change and the diff above already proves it.
   Fix: delete the test (lines 40–44) and the `execSync` import. If AC3 must stay automated for this PR, pin the ref to `24c3839` instead of `HEAD`, and delete the test when old entries are next edited.
   Owner: qa-tester.

### should-fix
2. **public/Certificates/** (4 PDFs) and **tests/**: these are untracked. If a commit includes only `PortfolioGrid.tsx`, the deployed site's View and Download return 404 for ids 8–11.
   Fix: `git add` the 4 PDFs and `tests/` in the same commit.
   Owner: Team Lead.

### nit
3. **tests/certificates.test.mjs:12**: `indexOf("\n]\n")` returns -1 on the CRLF working tree (`core.autocrlf=true`), so `body` runs to the end of the file. It only works because no other object has the id/title/issuer/date/fileName sequence.
   Fix: start `parseCertificates` with `text = text.replaceAll("\r\n", "\n")`.
   Owner: qa-tester.
4. **.claude/crew/api-contract.md**: The contract says "Titles are the full certificate titles". The certificate for id 8 reads "Artificial Intelligence (AI) Prompting for Automation Level III", and id 10 does spell out "Artificial Intelligence (AI)".
   Fix: either expand the id 8 title or change that sentence in the contract. Cosmetic only.
   Owner: architect.
