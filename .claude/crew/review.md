# review: Curated tech stack (fewer, real tools — data-only change)

Scope: the uncommitted `git diff` (`app/components/TechStack.tsx`, `lib/techIcons.tsx`, the crew docs) and the untracked
`tests/techstack.test.mjs`, checked against spec.md ("Curated tech stack", 23 acceptance criteria) and api-contract.md (no
change for this feature). The (browser) criteria 18-23 are left to the Team Lead's run; criterion 17 (`npm run build`) I ran
myself and it passes.

The highest-risk part of this change is the "Must NOT change" list, so I checked it byte-for-byte rather than by eye.

## Verified OK

**The unchanged-design list holds byte-for-byte.** The region of `app/components/TechStack.tsx` from
`export default function TechStack()` to end-of-file is **byte-identical** to HEAD (I diffed the two regions: no output,
exit 0). That region contains every literal on the spec's list — the `<section id="skills" className="scroll-mt-24 py-20">`
wrapper, the eyebrow `Skills`, `<span className="text-gradient">Tech Stack</span>`, the paragraph
`Technologies and tools I use to bring ideas to life`, the heading `motion.div` (`initial`/`whileInView`/`viewport`/
`transition={{ duration: 0.5 }}`/`className="text-center mb-16"`), the grid `grid grid-cols-1 md:grid-cols-2
lg:grid-cols-4 gap-8`, the card `group glow-card glass-card rounded-2xl p-6`, the card header row, the gradient icon box,
the `h3`, the `<ol className="space-y-3">`, the `<li className="flex items-center gap-3">`, the number span
`{i + 1}.`, the `<TechIcon tech={item} className="h-5 w-5 flex-shrink-0" />`, and the card's
`transition={{ duration: 0.5, delay: index * 0.1 }}`. The `"use client"` directive, the `motion` import and the `TechIcon`
import are unchanged. The only edit above the JSX is the heroicons import line, which the spec explicitly requires
(the 4 unused icons removed, the 4 used ones kept).

**`lib/techIcons.tsx` diff is additive only** (40 insertions, 0 deletions). The `TechInfo` / `IconMap` types, the
`TechIcon` component, the `iconMap: IconMap` declaration and the plain-text fallback (`if (!iconInfo)`) are untouched. All
25 pre-existing `iconMap` entries are present with byte-identical values — the diff adds only the import names and the 7 new
entries.

**Data matches the binding table exactly.** 4 categories in order (`Frontend`, `Backend`, `Database`,
`Tooling & Delivery`), 19 item strings in the spec's order, all 4 `items:` literals matching character for character. The
category `icon:` fields use `CodeBracketIcon`, `ServerIcon`, `CircleStackIcon` and `WrenchScrewdriverIcon` as specified, and
the import line is exactly the one the spec gives. No removed string survives in `TechStack.tsx`.

**Correctness.** All 19 item strings resolve to an `iconMap` key — I parsed the object and confirmed 0 missing (this is the
check that catches a silent plain-text fallback). `iconMap` has 32 keys with **no duplicate keys**; `React` and `React
Native` are distinct keys that share the `SiReact` component, so their `aria-label`s differ ("Visit React website" vs
"Visit React Native website") and there is no duplicate-`aria-label` problem. `SiReact` is imported once (line 5) and used
three times (the pre-existing `React + Vite`, plus `React` and `React Native`). Every icon component referenced is
imported: `SiReact`, `SiTypescript`, `SiFramer`, `SiExpress`, `SiPostgresql` and `SiJest` are all in the `react-icons/si`
import block, and all six exist in the installed react-icons 5.5.0 — I confirmed `declare const <name>` in
`node_modules/react-icons/si/index.d.ts` and that they are runtime exports (`typeof === "function"`). `SiReactnative` does
not exist in react-icons 5.5.0 and is referenced nowhere in the repo. The four heroicons all resolve at runtime. The
`iconMap` object literal is valid TypeScript.

**Build.** `npm run build` passes (AC17): compiled successfully, 4/4 static pages generated. `npx tsc --noEmit` reports only
the pre-existing `vaul` error in `components/ui/drawer.tsx`, which is unrelated to this change and masked by
`next.config.mjs`'s `ignoreBuildErrors: true`.

**Security.** No secrets, no `.env` access, no data fetching, no new third-party scripts, no new dependency. `package.json`
is untouched (`react-icons` still `^5.5.0`). The 7 new URLs are plain `https://` links to official project sites, and the
`TechIcon` link wrapper still carries `target="_blank" rel="noopener noreferrer"` plus an `aria-label`.

**Accessibility.** The link wrapper keeps `target="_blank"`, `rel="noopener noreferrer"` and
`aria-label={`Visit ${tech} website`}`. `aria-label` values are unique because the 19 item strings are unique. The icon
sizing classes `h-5 w-5 flex-shrink-0` are present in the built CSS.

**Scope.** `git diff --numstat` shows only `app/components/TechStack.tsx` (7+/27-) and `lib/techIcons.tsx` (40+/0-) as
source changes, plus the three crew docs. `package.json`, `tailwind.config.js`, `next.config.mjs` and `api-contract.md` are
untouched, as the spec requires.

**Test file.** `tests/techstack.test.mjs` maps 1:1 to the 17 static criteria and all of them have a real assertion against
the source. `node --test` gives 58/58 passing across the whole `tests/` directory. The parser helpers are sound: I verified
`techArrayBody` finds the array's real end (no earlier `\n]\n`), `iconEntries` extracts the right key blocks, and
`importSources` correctly returns `["react-icons/si","react-icons","react-icons/fa6"]` for `lib/techIcons.tsx`.

## Must fix
None.

## Should fix

1. **`tailwind.config.js:6-12` — the `content` globs do not include `./lib/`, so none of the 19 icon colour classes is
   ever generated.** The globs are `./pages/**`, `./components/**`, `./app/**`, `./src/**` and root-level `*.{js,ts,jsx,tsx,mdx}`.
   Every colour string in `lib/techIcons.tsx` is therefore invisible to Tailwind's scanner. I verified this three ways:
   (a) a fresh `npm run build` produces a CSS bundle whose only `text-<colour>` utilities are `text-blue-500`,
   `text-green-500`, `text-purple-500`, `text-yellow-500` — exactly the four that also appear in `app/components/Services.tsx`;
   (b) running the Tailwind CLI with the repo's real config gives `text-sky-600` → 0 occurrences while the control
   `text-blue-500` → 1; (c) no file under `app/`, `components/` or `hooks/` contains any of the icon colour strings.
   Consequence: all 19 brand icons render in the inherited foreground colour instead of their brand colour — including the
   7 new entries (`text-cyan-500` ×2, `text-blue-600`, `text-blue-500`, `text-black dark:text-white`, `text-sky-600`,
   `text-pink-600`) and the pre-existing ones. The icons are still *visible* in both themes (body sets
   `@apply text-foreground`, near-black in light and near-white in dark, on a `--card` background of the opposite value), so
   browser criterion 20 still passes, but the "brand colour" intent of the spec's colour column does not.
   **This is pre-existing, not a regression from this diff** — `lib/` was never in the content globs (`git log -p --follow
   tailwind.config.js` shows no `./lib` glob ever added) and HEAD had the same problem for its 8 categories. Flagging it
   because this feature adds 7 new entries whose colour column the spec treats as binding, and because it is the kind of
   defect that is invisible in the code diff but visible on the page.
   **Fix (one line, but it is out of scope for this feature — spec.md:155 and :268 say `tailwind.config.js` must not
   change, so this needs the Team Lead's and the architect's OK):** add `"./lib/**/*.{ts,tsx}"` to the `content` array in
   `tailwind.config.js`, then rebuild. Owner: Team Lead / architect to approve, ui-ux-dev to apply.

2. **`tests/techstack.test.mjs:148` (AC7) — the per-category icon regex can match across category blocks, so a wrong icon
   assignment passes.** The regex is `category:\s*"<cat>"[\s\S]*?icon:\s*<Icon\b`, and `[\s\S]*?` happily crosses the `},`
   that ends one category object and reaches the *next* category's `icon:`. I confirmed this: with `Frontend` wired to
   `ServerIcon` and `Backend` to `CodeBracketIcon`, the AC7 assertion still passes. The same cross-block reach would let the
   `WrenchScrewdriverIcon` check match an earlier category.
   **Fix:** slice the array into the four per-category objects first (e.g. split the body on `\n  {` and match the icon
   inside each chunk), then assert the icon inside each chunk. Owner: qa-tester.

3. **`tests/techstack.test.mjs:51, 164-169` (AC9) — cannot detect a duplicate `iconMap` key.** `iconEntries` collects into
   a `Map`, which silently keeps only the last value for a repeated key. I confirmed that a source with `'React'` written
   twice still yields a parsed key list where `'React'` appears once, so `assert.equal(keys.filter(...).length, 1)` passes.
   AC9 therefore cannot prove the "no duplicate keys" property it is meant to guard, and a duplicated `React` entry would
   also break AC10 (it would then assert against the *last* block only).
   **Fix:** count raw key occurrences in the source (e.g. `body.match(/^\s*'React':\s*\{/gm).length`) instead of counting
   the deduped `Map` keys. Owner: qa-tester.

4. **`tests/techstack.test.mjs:238, 254-261` (AC13) — fails when git is unavailable, because `react-icons/fa6` is missing
   from `ALLOWED_IMPORTS`.** The import-source comparison falls back to `head === null ? [] : ...` when `git show` fails, so
   *every* current import is treated as new. `react-icons/fa6` is a pre-existing, legitimate import in `lib/techIcons.tsx`
   but is not in `ALLOWED_IMPORTS` (`["react-icons", "react-icons/si", "@/lib/techIcons", "framer-motion",
   "@heroicons/react/24/outline"]`), so the assertion `unexpected new import source in lib/techIcons.tsx: react-icons/fa6`
   fires. I confirmed this by simulating the `head === null` branch. Today it passes only because `react-icons/fa6` was
   already in HEAD, so it never shows up in the "new imports" set.
   **Fix:** add `"react-icons/fa6"` to `ALLOWED_IMPORTS`, and/or skip the import-source comparison when `head === null`
   (the way the dependency-set comparison above it already does). Owner: qa-tester.

## Nice to have

1. **`lib/techIcons.tsx:52-176`** — the 13 entries this feature no longer uses (`React + Vite`, `MySQL`, `MongoDB`,
   `Microsoft Azure`, `Google Cloud Platform`, `Docker`, `shadcn/ui`, `Axios`, `Hibernate`, `Figma`, `Canva`, `VS Code`,
   `VS Code + Claude Code`) are still in the map. The spec deliberately keeps them (out of scope, because `TechIcon` is an
   exported component), so this is not a defect — just a cleanup opportunity for a separate change. Fix: delete the 13
   entries once nothing else imports `TechIcon`.

2. **`tests/techstack.test.mjs:99` (AC3) and `:302` (AC15) — two vacuous assertions.** AC3 asserts
   `deepEqual(EXPECTED_ITEMS.map((a) => a.length), [7, 4, 2, 6])` and AC15 asserts `equal(PREEXISTING_KEYS.length, 25)`:
   both compare a test-file literal against another test-file literal, so they can never fail regardless of the source.
   The real coverage in both tests is the assertion next to them. Fix: drop the two self-comparisons, or replace them with
   a check against the parsed source (e.g. `itemArrays(src).map((a) => a.length)`).

3. **`tests/techstack.test.mjs:309-324` (AC16) — the remaining check is still repo-wide dirty-state dependent.** qa-tester
   has fixed the post-commit failure (see "Resolved during review"), but the negative half still fails if *any* unrelated
   file is dirty in the working tree — a developer's scratch edit, a `.claude/settings.local.json` change, a stray editor temp
   file. That is the spec's own criterion 16 wording, so it is not a test bug, but it will make the suite flaky for anyone
   with an unrelated pending change. Fix: restrict the check to the feature's own paths (e.g. compare `git diff --name-only
   HEAD` against the allowed set only when the feature branch is under review), or accept the flakiness as a review-time
   check rather than a committed test.

4. **`tests/techstack.test.mjs:5-6`** — the file imports `node:path` and `node:child_process`, while spec.md:271 says to
   use only `node:test`, `node:assert/strict` and `node:fs`. Both are Node built-ins and the file works, so this is a
   cosmetic deviation from the spec's note. Fix: none needed, or note the deviation in the spec.

5. **`tests/techstack.test.mjs:331-362` (AC17)** — this asserts source-level preconditions rather than running
   `npm run build`, which spec criterion 17 asks for. The comment at lines 327-330 says the real build is the Team Lead's
   step; I ran it and it passes, so the criterion is satisfied in practice. Fix: keep the test as a proxy but state in the
   file that `npm run build` is verified separately (it already does, in the comment).

6. **`lib/techIcons.tsx:217-218`** — the fallback comment still cites `"State Management"`, `"Unit Testing"` and `"JWT"`,
   which are exactly the concept-only items this feature removed from the stack. The spec forbids changing the `TechIcon`
   component, so this must not be edited in this feature. Fix: update the comment's examples in a follow-up.

## Resolved during review

- **AC16's positive git-status assertions — confirmed as a real bug, and FIXED by qa-tester during this review.**
  The original `assert.ok(paths.includes(TECH))` and `assert.ok(paths.includes(ICONS))` asserted that the two source files
  are *currently dirty*, which is only true before the commit. I reproduced the failure in a throwaway clone (`git clone` of
  the repo into a temp directory, copied the three changed files in, committed them, then ran `node --test
  tests/techstack.test.mjs` on a clean tree): it failed with
  `AssertionError: app/components/TechStack.tsx should be modified by this feature`. qa-tester has now dropped the two
  positive assertions and kept only the "no unexpected file is modified" check, which is the formulation I recommended.
  **I re-verified the fix in a fresh clean-checkout clone** (same procedure as above, with the corrected test file):
  `node --test tests/techstack.test.mjs` gives **17/17 passing** on a committed, clean tree, and 58/58 across the whole
  `tests/` directory in the working tree. The residual repo-wide dirty-state sensitivity of the negative check is recorded as
  Nice to have 3 below.

## Accepted limits / no action needed
- The 13 unused `iconMap` entries are spec-sanctioned (see Nice to have 1).
- The `React Native` entry uses the React mark, because react-icons 5.5.0 has no `SiReactnative`. The spec explicitly
  allows this and notes carl-workshop does the same.
- `next.config.mjs` sets `ignoreBuildErrors: true`, so `npm run build` would not catch a type error. I ran `npx tsc
  --noEmit` separately: the only error is the pre-existing missing `vaul` module in `components/ui/drawer.tsx`.
- The `portfolio/` directory in the repo root is a tracked IntelliJ project folder, untouched by this feature.
- The lowercase-vs-capitalized repo path is a known environment artifact and is not reported as a code defect.
