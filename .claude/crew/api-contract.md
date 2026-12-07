# api-contract (data contract)

No HTTP endpoints: the site has no backend. The contract is the certificate entry shape and the
exact file names, shared by backend-dev (files) and ui-ux-dev (array). Only the architect edits this.

## Entry shape (unchanged, in `app/components/PortfolioGrid.tsx`)
```ts
{ id: number, title: string, issuer: string, date: string /* YYYY-MM-DD */, fileName: string }
```
`fileName` is the bare name of a file in `public/Certificates/`; the UI links it as
`/Certificates/${encodeURIComponent(fileName)}` (existing `certificateHref`).

## New entries (at the top of the array, before id 1, in this order)
Issuer for all 4, exactly: `Advanced Institute of Technology × StackTrek` (`×` is U+00D7).

| id | title | date | fileName (renamed from) |
|----|-------|------|-------------------------|
| 8 | AI Prompting for Automation Level III | 2026-05-15 | `AI Prompting for Automation Level III - Program Completion.pdf` (from `SAUT-5UXNP2FS5-Carl-Janssen-S--Tampus.pdf`) |
| 9 | Ensure Compliance with Data Privacy and Ethics | 2026-05-13 | `Ensure Compliance with Data Privacy and Ethics.pdf` (from `SAUT-HSZAZJQ8C-Carl-Janssen-S--Tampus.pdf`) |
| 10 | Implement Basic Automation Techniques Using Artificial Intelligence (AI) Tools | 2026-05-15 | `Implement Basic Automation Techniques Using AI Tools.pdf` (from `SAUT-CHZ5QC5S6-Carl-Janssen-S--Tampus.pdf`) |
| 11 | Utilize Generative AI | 2026-05-13 | `Utilize Generative AI.pdf` (from `SAUT-X6YJ2U597-Carl-Janssen-S--Tampus.pdf`) |

Titles are the full certificate titles; file names may be shorter (id 10).

## Error cases
- A `fileName` with no matching file: View shows a broken iframe and Download 404s. Tests must catch this.
- Any `SAUT-*` file left in `public/Certificates/`: rename incomplete. Tests must catch this.
