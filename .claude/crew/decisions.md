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
