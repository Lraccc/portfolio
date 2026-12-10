// Static acceptance criteria from .claude/crew/spec.md (AC1-AC17). Run with bare `node --test`.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const rel = (p) => path.join(root, p);
const read = (p) => fs.readFileSync(rel(p), "utf8").replace(/\r\n/g, "\n");
const count = (s, re) => (s.match(re) ?? []).length;

const TECH = "app/components/TechStack.tsx";
const ICONS = "lib/techIcons.tsx";

const techSrc = () => read(TECH);
const iconsSrc = () => read(ICONS);

// Index of the "}" closing the "{" at openIdx.
function closeOf(s, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < s.length; i++) {
    if (s[i] === "{") depth++;
    else if (s[i] === "}" && --depth === 0) return i;
  }
  throw new Error("unbalanced braces");
}
// Body of the `techStack` array (from "const techStack = [" to its closing "]").
function techArrayBody(text) {
  const start = text.indexOf("const techStack = [");
  assert.ok(start >= 0, "const techStack = [ not found");
  const end = text.indexOf("\n]\n", start);
  assert.ok(end > start, "techStack array not terminated");
  return text.slice(start, end);
}
// Body of the `iconMap` object (from "const iconMap: IconMap = {" to its closing "}").
function iconMapBody(text) {
  const start = text.indexOf("const iconMap: IconMap = {");
  assert.ok(start >= 0, "const iconMap: IconMap = { not found");
  const open = text.indexOf("{", start);
  return text.slice(open, closeOf(text, open) + 1);
}
// The four per-category object chunks of the techStack array, in order.
// Each chunk is one top-level `{ ... }` object, so an assertion inside a chunk
// can never reach into the next category's fields.
function categoryChunks(text) {
  const body = techArrayBody(text);
  const open = body.indexOf("[");
  assert.ok(open >= 0, "techStack array not found");
  const chunks = [];
  for (let i = open + 1; i < body.length; i++) {
    if (body[i] !== "{") continue;
    const end = closeOf(body, i);
    chunks.push(body.slice(i, end + 1));
    i = end;
  }
  return chunks;
}
// Category names, in order, from the techStack array.
const categories = (text) => [...techArrayBody(text).matchAll(/category:\s*"([^"]*)"/g)].map((m) => m[1]);
// The four `items: [...]` arrays, in order.
const itemArrays = (text) =>
  [...techArrayBody(text).matchAll(/items:\s*\[([^\]]*)\]/g)].map((m) => [...m[1].matchAll(/"([^"]*)"/g)].map((s) => s[1]));
// iconMap keys -> their entry block.
function iconEntries(text) {
  const body = iconMapBody(text);
  const map = new Map();
  for (const m of body.matchAll(/(['"])([^'"]+)\1\s*:\s*\{/g)) {
    const open = body.indexOf("{", m.index);
    map.set(m[2], body.slice(open, closeOf(body, open) + 1));
  }
  return map;
}
// Every `import ... from "specifier"` source in a file.
const importSources = (text) =>
  [...text.matchAll(/^\s*import\s+[\s\S]*?from\s+["']([^"']+)["']/gm)].map((m) => m[1]);
// git helper: returns null when git is unavailable.
function git(args) {
  try {
    return execSync(`git ${args}`, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    return null;
  }
}

// ---------- AC1 ----------
test("AC1: techStack has exactly 4 categories in order Frontend, Backend, Database, Tooling & Delivery", () => {
  const src = techSrc();
  assert.ok(src.includes("const techStack = ["), "const techStack = [ not found");
  assert.equal(count(techArrayBody(src), /category:/g), 4, "expected exactly 4 `category:` occurrences");
  assert.deepEqual(categories(src), ["Frontend", "Backend", "Database", "Tooling & Delivery"]);
});

// ---------- AC2 ----------
const EXPECTED_ITEMS = [
  ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "3js", "React Native"],
  ["Node.js", "NestJS", "Express", "Spring Boot"],
  ["Supabase", "PostgreSQL"],
  ["Git", "GitHub", "Jest", "Vercel", "Render", "Vite"],
];

test("AC2: the four items arrays match the binding table exactly, each literal appearing once", () => {
  const src = techSrc();
  for (const items of EXPECTED_ITEMS) {
    const literal = `[${items.map((s) => `"${s}"`).join(", ")}]`;
    assert.equal(src.split(literal).length - 1, 1, `literal must appear exactly once: ${literal}`);
  }
  assert.deepEqual(itemArrays(src), EXPECTED_ITEMS);
});

// ---------- AC3 ----------
test("AC3: the total number of item strings is 19", () => {
  const perCategory = itemArrays(techSrc());
  const items = perCategory.flat();
  assert.equal(items.length, 19, `got ${items.length} items: ${items.join(", ")}`);
  assert.deepEqual(perCategory.map((a) => a.length), [7, 4, 2, 6]);
});

// ---------- AC4 ----------
const REMOVED_STRINGS = [
  "React + Vite", "State Management", "Component Design", "JWT", "OAuth", "Sessions / Cookies",
  "Role-Based Access (RBAC)", "Unit Testing", "Integration Testing", "API Testing",
  "End-to-End Testing", "MySQL", "MongoDB", "Hibernate", "Axios", "Docker",
  "Google Cloud Platform", "Microsoft Azure", "Figma", "Canva", "VS Code",
];

test("AC4: TechStack.tsx contains none of the removed strings", () => {
  const src = techSrc();
  for (const s of REMOVED_STRINGS) assert.ok(!src.includes(s), `removed string still present: ${s}`);
});

// ---------- AC5 ----------
const FORBIDDEN_CATEGORIES = ["Testing", "Cloud & DevOps", "Deployment & Hosting", "Design & IDE Tools", "Frameworks / Libraries", "Mobile"];

test("AC5: category names are exactly Frontend, Backend, Database, Tooling & Delivery", () => {
  const src = techSrc();
  assert.deepEqual(categories(src), ["Frontend", "Backend", "Database", "Tooling & Delivery"]);
  for (const c of FORBIDDEN_CATEGORIES) assert.ok(!src.includes(c), `forbidden category name present: ${c}`);
});

// ---------- AC6 ----------
const HEROICONS = ["CodeBracketIcon", "ServerIcon", "CircleStackIcon", "WrenchScrewdriverIcon"];
const OLD_HEROICONS = ["BeakerIcon", "CpuChipIcon", "CloudIcon", "PencilSquareIcon"];

test("AC6: the heroicons import line imports exactly the four new icons and none of the old ones", () => {
  const src = techSrc();
  const m = /import\s*\{([^}]*)\}\s*from\s*["']@heroicons\/react\/24\/outline["']/.exec(src);
  assert.ok(m, "no @heroicons/react/24/outline import found");
  const names = m[1].split(",").map((s) => s.trim()).filter(Boolean);
  assert.deepEqual([...names].sort(), [...HEROICONS].sort());
  for (const old of OLD_HEROICONS) assert.ok(!src.includes(old), `removed heroicon still referenced: ${old}`);
});

// ---------- AC7 ----------
const CATEGORY_ICONS = [
  ["Frontend", "CodeBracketIcon"],
  ["Backend", "ServerIcon"],
  ["Database", "CircleStackIcon"],
  ["Tooling & Delivery", "WrenchScrewdriverIcon"],
];

test("AC7: each category's icon: uses the heroicon from the spec table", () => {
  const chunks = categoryChunks(techSrc());
  assert.equal(chunks.length, 4, `expected 4 category objects, got ${chunks.length}`);
  for (const [category, icon] of CATEGORY_ICONS) {
    const chunk = chunks.find((c) => new RegExp(`category:\\s*"${category}"`).test(c));
    assert.ok(chunk, `no category object for ${category}`);
    const icons = [...chunk.matchAll(/icon:\s*<([A-Za-z0-9_]+)/g)].map((m) => m[1]);
    assert.equal(icons.length, 1, `${category} must have exactly one icon:, got ${icons.length}`);
    assert.equal(icons[0], icon, `${category} must use ${icon}`);
  }
});

// ---------- AC8 ----------
test("AC8: every one of the 19 item strings is a key in iconMap", () => {
  const items = itemArrays(techSrc()).flat();
  const keys = new Set(iconEntries(iconsSrc()).keys());
  const missing = items.filter((i) => !keys.has(i));
  assert.deepEqual(missing, [], `item strings with no iconMap entry (would fall back to plain text): ${missing.join(", ")}`);
});

// ---------- AC9 ----------
const NEW_KEYS = ["React", "TypeScript", "Framer Motion", "React Native", "Express", "PostgreSQL", "Jest"];

// Raw occurrences of a quoted key followed by ": {" in the iconMap body.
// Counts duplicates, which a Map-based parse would silently collapse.
function rawKeyCount(body, key) {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return count(body, new RegExp(`(['"\`])${escaped}\\1\\s*:\\s*\\{`, "g"));
}

test("AC9: each of the 7 new keys appears exactly once as an iconMap key", () => {
  const body = iconMapBody(iconsSrc());
  for (const k of NEW_KEYS) {
    assert.equal(rawKeyCount(body, k), 1, `new key must appear exactly once: ${k}`);
  }
});

// ---------- AC10 ----------
const NEW_ENTRIES = [
  ["React", "SiReact", "text-cyan-500", "https://react.dev/"],
  ["TypeScript", "SiTypescript", "text-blue-600", "https://www.typescriptlang.org/"],
  ["Framer Motion", "SiFramer", "text-blue-500", "https://www.framer.com/motion/"],
  ["React Native", "SiReact", "text-cyan-500", "https://reactnative.dev/"],
  ["Express", "SiExpress", "text-black dark:text-white", "https://expressjs.com/"],
  ["PostgreSQL", "SiPostgresql", "text-sky-600", "https://www.postgresql.org/"],
  ["Jest", "SiJest", "text-pink-600", "https://jestjs.io/"],
];

test("AC10: each new entry uses the exact icon component, color class and URL from the spec table", () => {
  const entries = iconEntries(iconsSrc());
  for (const [key, icon, color, url] of NEW_ENTRIES) {
    const block = entries.get(key);
    assert.ok(block, `missing iconMap entry: ${key}`);
    assert.match(block, new RegExp(`icon:\\s*${icon}\\b`), `${key}: icon must be ${icon}`);
    assert.match(block, new RegExp(`color:\\s*['"\`]${color.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}['"\`]`), `${key}: color must be ${color}`);
    assert.match(block, new RegExp(`url:\\s*['"\`]${url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}['"\`]`), `${key}: url must be ${url}`);
  }
});

// ---------- AC11 ----------
const NEW_COMPONENTS = ["SiReact", "SiTypescript", "SiFramer", "SiExpress", "SiPostgresql", "SiJest"];

test("AC11: each new icon component is imported from react-icons/si", () => {
  const src = iconsSrc();
  const m = /import\s*\{([\s\S]*?)\}\s*from\s*["']react-icons\/si["']/.exec(src);
  assert.ok(m, "no react-icons/si import block found");
  const names = m[1].split(",").map((s) => s.trim()).filter(Boolean);
  for (const c of NEW_COMPONENTS) assert.ok(names.includes(c), `not imported from react-icons/si: ${c}`);
});

// ---------- AC12 ----------
const SI_TYPINGS = "node_modules/react-icons/si/index.d.ts";

test("AC12: every new icon component exists in react-icons 5.5.0 and SiReactnative is never referenced", () => {
  const typingsPath = rel(SI_TYPINGS);
  if (!fs.existsSync(typingsPath)) {
    console.log(`SKIPPED AC12: ${SI_TYPINGS} not found (node_modules missing)`);
    return;
  }
  const dts = fs.readFileSync(typingsPath, "utf8").replace(/\r\n/g, "\n");
  for (const c of NEW_COMPONENTS) {
    assert.ok(dts.includes(`declare const ${c}`), `react-icons/si has no ${c}`);
  }
  // SiReactnative must not be referenced anywhere in the repo source (this test file excluded).
  const forbidden = "SiReact" + "native";
  const self = path.resolve(rel("tests/techstack.test.mjs"));
  const offenders = [];
  const walk = (dir) => {
    const abs = rel(dir);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.name === "node_modules" || e.name === ".git" || e.name === ".next") continue;
      const absPath = path.join(abs, e.name);
      if (e.isDirectory()) walk(path.join(dir, e.name));
      else if (absPath !== self && /\.(ts|tsx|js|jsx|mjs|cjs)$/.test(e.name) && fs.readFileSync(absPath, "utf8").includes(forbidden)) {
        offenders.push(path.join(dir, e.name));
      }
    }
  };
  walk(".");
  assert.deepEqual(offenders, [], `${forbidden} must not be referenced`);
});

// ---------- AC13 ----------
const ALLOWED_IMPORTS = ["react-icons", "react-icons/si", "react-icons/fa6", "@/lib/techIcons", "framer-motion", "@heroicons/react/24/outline"];

test("AC13: no new dependency and no new import from an unexpected package", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.dependencies["react-icons"], "^5.5.0", "react-icons version changed");
  const head = git("show HEAD:package.json");
  if (head === null) {
    console.log("SKIPPED AC13 dependency-set comparison: git unavailable");
  } else {
    const before = JSON.parse(head).dependencies;
    const added = Object.keys(pkg.dependencies).filter((d) => !(d in before));
    assert.deepEqual(added, [], `new dependencies added: ${added.join(", ")}`);
    for (const d of Object.keys(before)) {
      assert.ok(d in pkg.dependencies, `dependency removed: ${d}`);
    }
  }
  for (const file of [TECH, ICONS]) {
    const current = new Set(importSources(read(file)));
    const headFile = head === null ? null : git(`show HEAD:${file}`);
    if (headFile === null) {
      console.log(`SKIPPED AC13 before/after import comparison for ${file}: git unavailable`);
      // No baseline to diff against, so fall back to the allow-list alone: a
      // genuinely new import from an unexpected package still fails.
      for (const source of current) {
        assert.ok(ALLOWED_IMPORTS.includes(source), `import source not allowed in ${file}: ${source}`);
      }
      continue;
    }
    const before = new Set(importSources(headFile));
    for (const source of current) {
      if (before.has(source)) continue;
      assert.ok(ALLOWED_IMPORTS.includes(source), `unexpected new import source in ${file}: ${source}`);
    }
  }
});

// ---------- AC14 ----------
const UNCHANGED_DESIGN = [
  '<section id="skills" className="scroll-mt-24 py-20">',
  'className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"',
  'className="group glow-card glass-card rounded-2xl p-6"',
  'className="p-2.5 bg-gradient-to-br from-primary/20 to-blue-500/10 rounded-xl text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"',
  'className="text-base font-extrabold uppercase tracking-wide text-gradient"',
  '<ol className="space-y-3">',
  '<span className="w-5 shrink-0 text-sm font-bold text-primary tabular-nums">{i + 1}.</span>',
  '<TechIcon tech={item} className="h-5 w-5 flex-shrink-0" />',
  "transition={{ duration: 0.5, delay: index * 0.1 }}",
  "transition={{ duration: 0.5 }}",
  'className="text-center mb-16"',
  ">Skills</span>",
  ">Tech Stack</span>",
  "Technologies and tools I use to bring ideas to life",
];

test("AC14: TechStack.tsx keeps every unchanged design literal", () => {
  const src = techSrc();
  for (const s of UNCHANGED_DESIGN) assert.ok(src.includes(s), `design literal missing: ${s}`);
});

// ---------- AC15 ----------
const PREEXISTING_KEYS = [
  "React + Vite", "Next.js", "Node.js", "Spring Boot", "NestJS", "MySQL", "MongoDB", "Supabase",
  "GitHub", "Microsoft Azure", "Google Cloud Platform", "Docker", "Vite", "Tailwind CSS", "shadcn/ui",
  "3js", "Axios", "Hibernate", "Git", "Vercel", "Render", "Figma", "Canva", "VS Code", "VS Code + Claude Code",
];

test("AC15: techIcons.tsx keeps the TechIcon export, the types, the fallback and all 25 pre-existing keys", () => {
  const src = iconsSrc();
  assert.ok(src.includes("export const TechIcon"), "TechIcon export missing");
  assert.ok(src.includes("const iconMap: IconMap = {"), "iconMap declaration missing");
  assert.ok(src.includes("type TechInfo = {"), "TechInfo type missing");
  assert.ok(src.includes("if (!iconInfo)"), "plain-text fallback missing");
  const keys = new Set(iconEntries(src).keys());
  for (const k of PREEXISTING_KEYS) assert.ok(keys.has(k), `pre-existing iconMap key missing: ${k}`);
  const present = PREEXISTING_KEYS.filter((k) => keys.has(k));
  assert.equal(present.length, 25, `expected 25 pre-existing keys in the source, got ${present.length}`);
});

// ---------- AC16 ----------
const ALLOWED_STATUS_PATHS = (p) =>
  p === TECH || p === ICONS || p === "tailwind.config.js" || p === "tests/techstack.test.mjs" || p.startsWith(".claude/crew/");

test("AC16: no file other than the two source files (plus tailwind.config.js, crew docs and this test) is modified", () => {
  const out = git("status --porcelain");
  if (out === null) {
    console.log("SKIPPED AC16: git unavailable");
    return;
  }
  const paths = out
    .split("\n")
    .filter(Boolean)
    .map((line) => line.slice(3).trim().replace(/^"(.*)"$/, "$1"))
    .map((p) => (p.includes(" -> ") ? p.split(" -> ")[1] : p))
    // Ignore local config backups (*.bak): the user's backup-before-editing rule
    // creates them, they are never committed.
    .filter((p) => !/\.bak$/.test(p));
  const unexpected = paths.filter((p) => !ALLOWED_STATUS_PATHS(p));
  assert.deepEqual(unexpected, [], `unexpected modified files: ${unexpected.join(", ")}`);

  // A *.bak file is allowed on disk but must never appear in the committed diff.
  const committed = [git("diff --name-only HEAD"), git("diff --cached --name-only")]
    .filter((d) => d !== null)
    .flatMap((d) => d.split("\n"))
    .filter(Boolean);
  const committedBackups = committed.filter((p) => /\.bak$/.test(p));
  assert.deepEqual(committedBackups, [], `*.bak file must never be committed: ${committedBackups.join(", ")}`);
  // ...and none may be tracked in HEAD (catches one that was already committed).
  const tracked = (git("ls-tree -r --name-only HEAD") ?? "").split("\n").filter((p) => /\.bak$/.test(p));
  assert.deepEqual(tracked, [], `*.bak file must never be tracked in HEAD: ${tracked.join(", ")}`);
});

// ---------- AC17 ----------
// The real `npm run build` is verified by the Team Lead (it needs the capitalized
// C:\Projects\portfolio path). This test asserts the source-level preconditions
// that would break the build: unused/missing heroicons imports and unimported
// react-icons components.
test("AC17 (build preconditions): heroicons and react-icons imports are all defined and used", () => {
  const tech = techSrc();
  const techImport = /import\s*\{([^}]*)\}\s*from\s*["']@heroicons\/react\/24\/outline["']/.exec(tech);
  assert.ok(techImport, "no @heroicons/react/24/outline import found");
  const heroNames = techImport[1].split(",").map((s) => s.trim()).filter(Boolean);
  assert.ok(heroNames.length > 0, "heroicons import is empty");
  const techBody = tech.replace(/import\s*\{[^}]*\}\s*from\s*["'][^"']+["'];?/g, "");
  for (const n of heroNames) {
    assert.ok(new RegExp(`<${n}\\b`).test(techBody), `imported heroicon is never used: ${n}`);
  }
  for (const source of importSources(tech)) {
    assert.ok(
      ["@heroicons/react/24/outline", "@/lib/techIcons", "framer-motion"].includes(source),
      `unexpected import in ${TECH}: ${source}`,
    );
  }

  const icons = iconsSrc();
  const imported = new Set();
  for (const m of icons.matchAll(/import\s*\{([\s\S]*?)\}\s*from\s*["'][^"']+["']/g)) {
    for (const n of m[1].split(",")) {
      const name = n.trim();
      if (name) imported.add(name);
    }
  }
  const iconsBody = icons.replace(/import\s*\{[\s\S]*?\}\s*from\s*["'][^"']+["'];?/g, "");
  const referenced = new Set([...iconsBody.matchAll(/\b(?:Si|Fa)[A-Za-z0-9_]+\b/g)].map((m) => m[0]));
  for (const r of referenced) {
    assert.ok(imported.has(r), `react-icons component used but not imported in ${ICONS}: ${r}`);
  }
  assert.ok(referenced.size > 0, "no react-icons components referenced");
});
