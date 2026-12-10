# spec: Curated tech stack (fewer, real tools — data-only change)

## Goal
The portfolio's Tech Stack section shows 8 categories and about 30 entries, which feels like too much. The user wants
carl-workshop's density (4 groups, ~17 concrete named tools) but keeps the portfolio's own card design.

The user's requests, verbatim:

1. "hey i want you to check which one is better to display the teck stack on my portfolio from carl-workshop teck i use, i was wandering which one is a good display, because i thought tech stack displayed on my portfolio is too much, while on the carl-workshop its minimalist or direct."
2. "ok apply the samething to portfolio"
3. "retain the design from portfolio, just the data that you need to modified.. use the 5 agents models"

Outcome: the section still looks exactly like it does today (same cards, same grid, same animation), but lists 4 categories
and 19 named tools that Carl actually ships, with no concept-only filler.

**Only the data changes.** The card design, the grid, the section id and the animation are not touched.

No backend, no API routes, no new dependencies. `package.json` and `next.config.mjs` are not touched. The only config
change is the one approved Tailwind `content` glob addition (`"./lib/**/*.{ts,tsx}"`), approved by the user on
2026-12-10 after the review found the icon brand colours were never generated.
Nothing here costs money.

## api-contract

**No change.** This project has no backend and no HTTP endpoints. `.claude/crew/api-contract.md` documents the 3D model's
asset contract from the previous feature (smooth scrolling); none of it applies to the tech stack, so that file is left
unchanged. The only data contract for this feature is the binding item table below, which lives in this spec.

**Post-review config change (user-approved 2026-12-10).** The user approved one Tailwind config line after the review:
adding `"./lib/**/*.{ts,tsx}"` to the `content` globs in `tailwind.config.js`. Why: the glob never scanned `./lib/`, so
the icon brand colours in `lib/techIcons.tsx` were dead data and every tech icon rendered monochrome. The
`api-contract.md` file is still unchanged — there is no backend contract to change.

## User stories
- As a visitor, the tech stack reads in one glance: 4 groups, ~19 tools, no filler, no vague concepts.
- As a visitor, every row shows a real brand icon and links to that tool's official site.
- As Carl, every tool listed is one he actually uses in the portfolio or in carl-workshop projects.
- As Carl, the section keeps the portfolio's existing look — same cards, same grid, same reveal animation.
- As a recruiter, the stack shows breadth across frontend, backend, data and delivery, including the mobile app and the
  NestJS backend that the Featured Projects section already advertises.

## Ground truth used
- carl-workshop `src/data/projects.ts` per-project `stack` arrays (the source of truth for what Carl ships).
- carl-workshop `src/data/tech.ts` `techGroups` (the density reference: 4 groups / 17 items).
- Portfolio `app/components/PortfolioGrid.tsx`: real "Mobile App" (CampusEats) and "Backend Development" (Surplus Fund)
  projects, so backend and mobile tools are justified.
- This portfolio's own `package.json` and code: Next.js 15, React 19, TypeScript, Tailwind CSS, framer-motion, three.js.

## The binding table (copy the strings character for character)

| # | Category | Items, in this exact order |
|---|----------|--------------------------|
| 1 | `Frontend` | `React`, `Next.js`, `TypeScript`, `Tailwind CSS`, `Framer Motion`, `3js`, `React Native` |
| 2 | `Backend` | `Node.js`, `NestJS`, `Express`, `Spring Boot` |
| 3 | `Database` | `Supabase`, `PostgreSQL` |
| 4 | `Tooling & Delivery` | `Git`, `GitHub`, `Jest`, `Vercel`, `Render`, `Vite` |

Total: 4 categories, 19 items. The category names are rendered uppercase by the existing `h3`
(`text-base font-extrabold uppercase tracking-wide text-gradient`), so `Tooling & Delivery` displays as
"TOOLING & DELIVERY". The `&` must be written as `&` in JSX.

The exact `techStack` array to write into `app/components/TechStack.tsx`:

```tsx
const techStack = [
  {
    category: "Frontend",
    icon: <CodeBracketIcon className="h-6 w-6" />,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "3js", "React Native"]
  },
  {
    category: "Backend",
    icon: <ServerIcon className="h-6 w-6" />,
    items: ["Node.js", "NestJS", "Express", "Spring Boot"]
  },
  {
    category: "Database",
    icon: <CircleStackIcon className="h-6 w-6" />,
    items: ["Supabase", "PostgreSQL"]
  },
  {
    category: "Tooling & Delivery",
    icon: <WrenchScrewdriverIcon className="h-6 w-6" />,
    items: ["Git", "GitHub", "Jest", "Vercel", "Render", "Vite"]
  }
]
```

Category icons are part of the data (the `icon:` field), so they change with the data. Use the four heroicons that are
already imported from `@heroicons/react/24/outline`:

| Category | heroicon |
|----------|----------|
| Frontend | `CodeBracketIcon` |
| Backend | `ServerIcon` |
| Database | `CircleStackIcon` |
| Tooling & Delivery | `WrenchScrewdriverIcon` |

The import line becomes exactly:

```tsx
import { CodeBracketIcon, ServerIcon, CircleStackIcon, WrenchScrewdriverIcon } from "@heroicons/react/24/outline"
```

`BeakerIcon`, `CpuChipIcon`, `CloudIcon` and `PencilSquareIcon` are no longer used and must be removed from that import
(they are not used anywhere else in the file).

## New `iconMap` entries (lib/techIcons.tsx)

Only these 7 entries are new. The other 12 strings in the table are already keys in `iconMap` and must be reused as they
are: `Next.js`, `Tailwind CSS`, `3js`, `Node.js`, `NestJS`, `Spring Boot`, `Supabase`, `Git`, `GitHub`, `Vercel`,
`Render`, `Vite`.

Every new icon component is imported from `react-icons/si` (already the import source in this file). All 7 exist in the
installed react-icons 5.5.0.

| New key (exact) | react-icons import | icon | Tailwind color class | URL |
|---|---|---|---|---|
| `React` | `SiReact` | `SiReact` | `text-cyan-500` | `https://react.dev/` |
| `TypeScript` | `SiTypescript` | `SiTypescript` | `text-blue-600` | `https://www.typescriptlang.org/` |
| `Framer Motion` | `SiFramer` | `SiFramer` | `text-blue-500` | `https://www.framer.com/motion/` |
| `React Native` | `SiReact` | `SiReact` | `text-cyan-500` | `https://reactnative.dev/` |
| `Express` | `SiExpress` | `SiExpress` | `text-black dark:text-white` | `https://expressjs.com/` |
| `PostgreSQL` | `SiPostgresql` | `SiPostgresql` | `text-sky-600` | `https://www.postgresql.org/` |
| `Jest` | `SiJest` | `SiJest` | `text-pink-600` | `https://jestjs.io/` |

Notes for the implementer:
- `React Native` uses the React mark (`SiReact`) because react-icons 5.5.0 has no `SiReactnative`. This matches
  carl-workshop, which also uses the React logo for React Native.
- `Express` and `Next.js` are monochrome marks, so they use the `text-black dark:text-white` pair that `Next.js` already
  uses in this file.
- `SiReact` and `SiFramer` are not currently imported in `lib/techIcons.tsx`; `SiTypescript`, `SiExpress`,
  `SiPostgresql` and `SiJest` are not either. Add all 6 new import names to the existing `from 'react-icons/si'` import
  block (`SiReact` is used twice: `React` and `React Native`).
- Do **not** remove the existing `iconMap` entries that this feature no longer uses (`React + Vite`, `MySQL`, `MongoDB`,
  `Microsoft Azure`, `Google Cloud Platform`, `Docker`, `shadcn/ui`, `Axios`, `Hibernate`, `VS Code`,
  `VS Code + Claude Code`). `TechIcon` is an exported component; deleting entries is a separate cleanup.
- The `TechIcon` component itself, including the fallback that renders plain text for an unknown key, does not change.

## Must NOT change (unchanged-design list)

Everything below stays byte-for-byte as it is today in `app/components/TechStack.tsx`:

- The wrapper: `<section id="skills" className="scroll-mt-24 py-20">` (`Header.tsx` links to `#skills`).
- The heading block: eyebrow `Skills`, `<h2>` with `<span className="text-gradient">Tech Stack</span>`, and the paragraph
  `Technologies and tools I use to bring ideas to life`.
- The heading `motion.div`: `initial={{ opacity: 0, y: 20 }}`, `whileInView={{ opacity: 1, y: 0 }}`,
  `viewport={{ once: true }}`, `transition={{ duration: 0.5 }}`, `className="text-center mb-16"`.
- The grid: `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"`.
- The card: `motion.div` with `key={category.category}`, the same `initial` / `whileInView` / `viewport` props, and
  `transition={{ duration: 0.5, delay: index * 0.1 }}`, and
  `className="group glow-card glass-card rounded-2xl p-6"`.
- The card header row: `className="mb-5 flex items-center gap-3 border-b border-border/60 pb-4"`.
- The icon box: `className="p-2.5 bg-gradient-to-br from-primary/20 to-blue-500/10 rounded-xl text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"`.
- The `h3`: `className="text-base font-extrabold uppercase tracking-wide text-gradient"`.
- The list: `<ol className="space-y-3">`, each `<li className="flex items-center gap-3">`, the number
  `<span className="w-5 shrink-0 text-sm font-bold text-primary tabular-nums">{i + 1}.</span>`, and
  `<TechIcon tech={item} className="h-5 w-5 flex-shrink-0" />`.
- The `"use client"` directive, the `motion` import from `framer-motion`, and the `TechIcon` import from `@/lib/techIcons`.
- `lib/techIcons.tsx`: the `TechInfo` / `IconMap` types, the `TechIcon` component, the `iconMap` shape, and all 25 existing
  entries. Only the 7 new entries above are added.
- No new file, no new dependency, no change to `package.json` or `next.config.mjs`, and no change to any component
  other than `app/components/TechStack.tsx` and `lib/techIcons.tsx`. The one exception is `tailwind.config.js`, where
  the user approved a single `content` glob addition (`"./lib/**/*.{ts,tsx}"`) on 2026-12-10 — nothing else in that
  file changes.

## Acceptance criteria

Every (static) criterion is a string-literal assertion that qa-tester can make with `node:test` + `node:assert/strict` +
`node:fs`, reading the two source files as text (the existing `tests/*.test.mjs` files do exactly this). Normalize
CRLF to LF before matching.

### Data

1. (static) `app/components/TechStack.tsx` contains `const techStack = [` and the array has exactly 4 entries: the file
   contains exactly 4 occurrences of `category:` inside the array, and they are, in order, `Frontend`, `Backend`,
   `Database`, `Tooling & Delivery`.
2. (static) The four `items:` arrays match the binding table exactly, in order:
   `["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "3js", "React Native"]`,
   `["Node.js", "NestJS", "Express", "Spring Boot"]`,
   `["Supabase", "PostgreSQL"]`,
   `["Git", "GitHub", "Jest", "Vercel", "Render", "Vite"]`.
   (Assert each literal appears once in the file.)
3. (static) The total number of item strings is 19 (7 + 4 + 2 + 6).
4. (static) The file contains none of these removed strings: `React + Vite`, `State Management`, `Component Design`,
   `JWT`, `OAuth`, `Sessions / Cookies`, `Role-Based Access (RBAC)`, `Unit Testing`, `Integration Testing`,
   `API Testing`, `End-to-End Testing`, `MySQL`, `MongoDB`, `Hibernate`, `Axios`, `Docker`, `Google Cloud Platform`,
   `Microsoft Azure`, `Figma`, `Canva`, `VS Code`.
5. (static) The four category names are exactly `Frontend`, `Backend`, `Database`, `Tooling & Delivery` — in
   particular no category is named `Testing`, `Cloud & DevOps`, `Deployment & Hosting`, `Design & IDE Tools`,
   `Frameworks / Libraries` or `Mobile`.
6. (static) The heroicons import line in `TechStack.tsx` imports exactly `CodeBracketIcon`, `ServerIcon`,
   `CircleStackIcon` and `WrenchScrewdriverIcon`, and contains no `BeakerIcon`, `CpuChipIcon`, `CloudIcon` or
   `PencilSquareIcon`.
7. (static) Each category's `icon:` uses the heroicon named in the table above: `CodeBracketIcon` for Frontend,
   `ServerIcon` for Backend, `CircleStackIcon` for Database, `WrenchScrewdriverIcon` for Tooling & Delivery.

### Icons

8. (static) Every one of the 19 item strings in `TechStack.tsx` is a key in the `iconMap` object in
   `lib/techIcons.tsx`. (Parse the keys and assert the set of item strings is a subset of the key set. This is the test
   that catches an item that would silently fall back to plain text.)
9. (static) `lib/techIcons.tsx` contains each of these 7 new keys exactly once as an `iconMap` key: `React`,
   `TypeScript`, `Framer Motion`, `React Native`, `Express`, `PostgreSQL`, `Jest`.
10. (static) Each new entry uses the exact icon component, color class and URL from the table above. Concretely, the file
    contains `icon: SiTypescript`, `color: 'text-blue-600'`, `url: 'https://www.typescriptlang.org/'`,
    `icon: SiFramer`, `color: 'text-blue-500'`, `url: 'https://www.framer.com/motion/'`,
    `icon: SiExpress`, `color: 'text-black dark:text-white'`, `url: 'https://expressjs.com/'`,
    `icon: SiPostgresql`, `color: 'text-sky-600'`, `url: 'https://www.postgresql.org/'`,
    `icon: SiJest`, `color: 'text-pink-600'`, `url: 'https://jestjs.io/'`, and for `React` and `React Native`
    `icon: SiReact` with `color: 'text-cyan-500'` and urls `https://react.dev/` and `https://reactnative.dev/`.
11. (static) Each new key's `icon:` component is imported in `lib/techIcons.tsx` from `react-icons/si`
    (`SiReact`, `SiTypescript`, `SiFramer`, `SiExpress`, `SiPostgresql`, `SiJest` all appear in the `from 'react-icons/si'`
    import block).
12. (static) Every new icon component exists in the installed react-icons 5.5.0: for each of
    `SiReact`, `SiTypescript`, `SiFramer`, `SiExpress`, `SiPostgresql`, `SiJest`, the file
    `node_modules/react-icons/si/index.d.ts` contains `declare const <name>`. (`SiReactnative` must NOT be referenced
    anywhere in the repo.)
13. (static) No new dependency: `package.json` still lists `"react-icons": "^5.5.0"` and contains no dependency that was
    not there before. No import from a package other than `react-icons`, `react-icons/si`, `@/lib/techIcons`,
    `framer-motion` or `@heroicons/react/24/outline` was added to either file.

### Unchanged design

14. (static) `app/components/TechStack.tsx` still contains, unchanged:
    `<section id="skills" className="scroll-mt-24 py-20">`,
    `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"`,
    `className="group glow-card glass-card rounded-2xl p-6"`,
    `className="p-2.5 bg-gradient-to-br from-primary/20 to-blue-500/10 rounded-xl text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"`,
    `className="text-base font-extrabold uppercase tracking-wide text-gradient"`,
    `<ol className="space-y-3">`,
    `<span className="w-5 shrink-0 text-sm font-bold text-primary tabular-nums">{i + 1}.</span>`,
    `<TechIcon tech={item} className="h-5 w-5 flex-shrink-0" />`,
    `transition={{ duration: 0.5, delay: index * 0.1 }}`,
    `transition={{ duration: 0.5 }}`,
    `className="text-center mb-16"`,
    `>Skills</span>`, `>Tech Stack</span>`,
    `Technologies and tools I use to bring ideas to life`.
15. (static) `lib/techIcons.tsx` still contains the `TechIcon` export, the `iconMap: IconMap` declaration, the
    `TechInfo` type and the plain-text fallback (`if (!iconInfo)`), and all 25 pre-existing `iconMap` keys
    (`React + Vite`, `Next.js`, `Node.js`, `Spring Boot`, `NestJS`, `MySQL`, `MongoDB`, `Supabase`, `GitHub`,
    `Microsoft Azure`, `Google Cloud Platform`, `Docker`, `Vite`, `Tailwind CSS`, `shadcn/ui`, `3js`, `Axios`,
    `Hibernate`, `Git`, `Vercel`, `Render`, `Figma`, `Canva`, `VS Code`, `VS Code + Claude Code`).
16. (static) This feature may modify only: `app/components/TechStack.tsx`, `lib/techIcons.tsx`, `tailwind.config.js`
    (one line: adding `"./lib/**/*.{ts,tsx}"` to the Tailwind `content` globs, approved by the user on 2026-12-10), the
    crew docs under `.claude/crew/`, and `tests/techstack.test.mjs`. Local `*.bak` backup files (for example
    `tailwind.config.js.bak`) are explicitly NOT part of the feature and are never committed.
    (Assertion: every path in the feature's diff is in that set. A local untracked `*.bak` file is allowed by the
    user's backup-before-editing rule, but it must never be staged or committed — so a `*.bak` path must not appear in
    the committed diff.)
17. (static) `npm run build` passes (no unused-import or type error from the removed heroicons).

### Browser

18. (browser) At 1440 px wide, the section shows exactly 4 cards in one row, in this order: FRONTEND, BACKEND, DATABASE,
    TOOLING & DELIVERY. There is no empty fifth cell and no second row.
19. (browser) Every one of the 19 rows shows a brand icon to the left of its label (no row falls back to the plain-text
    span). Each label links to its tool's official site and opens in a new tab.
20. (browser) In both the dark and the light theme, every icon is visible against the card background, and the monochrome
    icons (`Next.js`, `Express`) are visible in both themes.
21. (browser) The section looks like the current design: same card shape, same gradient icon box, same uppercase gradient
    headings, same numbered list, same fade-up reveal on scroll. The reveal still staggers by `index * 0.1`.
22. (browser) The Header's "Skills" link still scrolls to the section (`#skills`), and the section is still reachable and
    identical in the light and dark themes.
23. (browser) No console errors in the browser console after loading the page.

## Out of scope
- Changing the card design. The user explicitly rejected carl-workshop's chip/pill display in favour of the portfolio's
  cards (request 3).
- Any change to the header text, the paragraph, the grid, the card markup, the numbering or the animation.
- Adding a filter, a tab, a "see all" toggle, a carousel or any other interaction to the section.
- Deleting the now-unused `iconMap` entries (`MySQL`, `MongoDB`, `Docker`, `Figma`, `Canva`, `VS Code`,
  `VS Code + Claude Code`, `shadcn/ui`, `Axios`, `Hibernate`, `Microsoft Azure`, `Google Cloud Platform`,
  `React + Vite`). `TechIcon` is exported; cleanup is a separate change.
- Re-adding cloud providers (GCP, Azure), design tools (Figma, Canva), the IDE (VS Code / Claude Code) or the old Java
  stack (Hibernate, MySQL, MongoDB). Carl's real projects use Supabase and PostgreSQL, and none of the carl-workshop
  project stacks mention the others.
- Adding a "Learning" or "Currently learning" category for AWS (he holds AWS Academy certificates, but that is training,
  not a tool he ships with).
- Adding a per-category subtitle, a tooltip, a "learn more" link or a count badge.
- The 3D laptop, the marquee, the certificates and every other section of the site.
- `package.json`, `next.config.mjs` and `api-contract.md` are not touched. The single Tailwind `content` glob addition
  is in scope (approved by the user on 2026-12-10, after the reviewer found the icon brand colours were never generated).

## Notes for qa-tester
- Put the new static tests in `tests/techstack.test.mjs`. Use only `node:test`, `node:assert/strict` and `node:fs`.
- Read the two source files as text, normalize CRLF to LF, then assert on the literals above.
- To get the item strings for criterion 8, slice the `techStack` array out of `TechStack.tsx` (from `const techStack = [`
  to the closing `]`) and collect the quoted strings inside each `items: [...]`. To get the `iconMap` keys, slice from
  `const iconMap: IconMap = {` to its closing `}` and collect the quoted keys that are followed by `: {`.
- Criterion 12 reads `node_modules/react-icons/si/index.d.ts`. If `node_modules` is missing, skip that one test with a
  message rather than failing the file.
- Run everything with bare `node --test` (`node --test tests/` fails on Node 24).
