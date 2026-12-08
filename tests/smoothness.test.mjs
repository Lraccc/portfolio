// Static acceptance criteria from .claude/crew/spec.md (T1-T6). Run with bare `node --test`.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const rel = (p) => path.join(root, p);
const read = (p) => fs.readFileSync(rel(p), "utf8").replace(/\r\n/g, "\n");
const count = (s, re) => (s.match(re) ?? []).length;

// Index of the "}" closing the "{" at openIdx.
function closeOf(s, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < s.length; i++) {
    if (s[i] === "{") depth++;
    else if (s[i] === "}" && --depth === 0) return i;
  }
  throw new Error("unbalanced braces");
}
// Text of the first block whose header matches re (header + body up to its closing brace).
function block(s, re) {
  const m = re.exec(s);
  assert.ok(m, `no block matching ${re}`);
  return s.slice(m.index, closeOf(s, s.indexOf("{", m.index)) + 1);
}
// All blocks whose header matches the global re.
function blocks(s, re) {
  return [...s.matchAll(re)].map((m) => s.slice(m.index, closeOf(s, s.indexOf("{", m.index)) + 1));
}
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");

const laptop = () => read("app/components/Laptop3D.tsx");
const laptopCode = () => stripComments(laptop());

// ---------- T1 ----------
test("T1.1 Laptop3D checks matchMedia((pointer: fine))", () => {
  assert.match(laptopCode(), /matchMedia\(\s*(["'])\(pointer: fine\)\1\s*\)/);
});

test("T1.2 every <OrbitControls is gated by hasMouse", () => {
  const src = laptopCode();
  const idxs = [...src.matchAll(/<OrbitControls\b/g)].map((m) => m.index);
  assert.ok(idxs.length >= 1, "no <OrbitControls found");
  for (const i of idxs) {
    assert.match(src.slice(0, i), /hasMouse\s*&&\s*\(?\s*$/, "<OrbitControls not directly preceded by hasMouse &&");
  }
});

test("T1.3 OrbitControls keeps enableZoom={false} and enablePan={false}", () => {
  const src = laptopCode();
  const m = /<OrbitControls\b[\s\S]*?\/>/.exec(src);
  assert.ok(m, "no self-closed <OrbitControls ... />");
  assert.match(m[0], /enableZoom=\{false\}/);
  assert.match(m[0], /enablePan=\{false\}/);
});

// ---------- T2 ----------
test("T2.1 .glass-card has no backdrop-blur and keeps bg-card/70", () => {
  const rule = block(read("app/globals.css"), /\.glass-card\s*\{/);
  assert.ok(!rule.includes("backdrop-blur"), rule);
  assert.ok(rule.includes("bg-card/70"), rule);
});

test("T2.2 PortfolioGrid.tsx has no backdrop-blur", () => {
  assert.ok(!read("app/components/PortfolioGrid.tsx").includes("backdrop-blur"));
});

test("T2.3 only Header.tsx under app/ contains backdrop-blur", () => {
  const found = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(rel(dir), { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (/\.(tsx|css)$/.test(e.name) && read(p).includes("backdrop-blur")) found.push(p);
    }
  };
  walk("app");
  assert.deepEqual(found, ["app/components/Header.tsx"]);
});

// ---------- T3 ----------
test("T3.1 no className in SiteBackground.tsx contains a blur- class", () => {
  const src = stripComments(read("app/components/SiteBackground.tsx"));
  const classNames = [...src.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\}|\{"([^"]*)"\}|'([^']*)')/g)];
  assert.ok(classNames.length > 0, "no className found");
  for (const m of classNames) assert.ok(!/blur-/.test(m[0]), `blur- in ${m[0]}`);
  assert.ok(!/blur-/.test(src), "blur- outside comments");
});

test("T3.2 SiteBackground.tsx has radial-gradient x4 and animate-blob x4", () => {
  const src = stripComments(read("app/components/SiteBackground.tsx"));
  assert.equal(count(src, /radial-gradient/g), 4);
  assert.equal(count(src, /animate-blob/g), 4);
});

test("T3.3 SiteBackground.tsx has the four from-<color>/10 classes", () => {
  const src = read("app/components/SiteBackground.tsx");
  for (const c of ["from-primary/10", "from-blue-500/10", "from-violet-500/10", "from-cyan-500/10"]) {
    assert.ok(src.includes(c), `missing ${c}`);
  }
});

// ---------- T4 ----------
test("T4.1 Laptop3D has no setScrollRotation and uses scrollRotation.current +=", () => {
  const src = laptopCode();
  assert.ok(!src.includes("setScrollRotation"));
  assert.ok(src.includes("scrollRotation.current +="));
});

test("T4.2 Laptop3D has exactly one useState( and it is isVisible", () => {
  const src = laptopCode();
  assert.equal(count(src, /\buseState\s*(<[^>]*>)?\s*\(/g), 1);
  assert.match(src, /\[\s*isVisible\s*,\s*setIsVisible\s*\]\s*=\s*useState/);
});

test("T4.3 Laptop3D keeps the off-screen pause and dpr", () => {
  const src = laptopCode();
  assert.ok(src.includes('frameloop={isVisible ? "always" : "never"}'));
  assert.ok(src.includes("dpr={[1, 1.5]}"));
});

// ---------- T5 ----------
test("T5.1 Marquee.tsx has no framer-motion import and no <motion.", () => {
  const src = read("app/components/Marquee.tsx");
  assert.doesNotMatch(src, /from\s+["']framer-motion["']/);
  assert.ok(!src.includes("<motion."));
});

test("T5.2 Marquee.tsx has the two exact row classNames once each", () => {
  const src = read("app/components/Marquee.tsx");
  const a = 'className="flex w-max whitespace-nowrap animate-marquee"';
  const b = 'className="flex w-max whitespace-nowrap animate-marquee-reverse"';
  assert.equal(src.split(a).length - 1, 1);
  assert.equal(src.split(b).length - 1, 1);
});

test("T5.3 Marquee.tsx uses text-gradient, not text-gradient-animated", () => {
  const src = read("app/components/Marquee.tsx");
  assert.ok(src.includes("text-gradient"));
  assert.ok(!src.includes("text-gradient-animated"));
});

test("T5.4 globals.css has @keyframes marquee and both animate-marquee rules", () => {
  const css = read("app/globals.css");
  assert.ok(block(css, /@keyframes\s+marquee\s*\{/).includes("translateX(-50%)"));
  assert.ok(block(css, /\.animate-marquee\s*\{/).includes("marquee 130s linear infinite"));
  assert.ok(block(css, /\.animate-marquee-reverse\s*\{/).includes("marquee 155s linear infinite reverse"));
});

test("T5.5 both marquee classes are inside the prefers-reduced-motion block", () => {
  const css = read("app/globals.css");
  const reduced = blocks(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{/g).join("\n");
  assert.ok(reduced, "no reduced-motion block");
  assert.match(reduced, /\.animate-marquee(?![\w-])/);
  assert.match(reduced, /\.animate-marquee-reverse(?![\w-])/);
});

// ---------- T6 ----------
const texDir = "public/3dImages/laptop";
const jpegPath = `${texDir}/textures/Material.006_baseColor.jpeg`;

// Walk segments from byte 2 to the first SOF0-SOF2 marker; return its size.
function jpegSize(buf) {
  assert.equal(buf[0], 0xff);
  assert.equal(buf[1], 0xd8, "not a JPEG");
  let i = 2;
  while (i + 4 <= buf.length) {
    assert.equal(buf[i], 0xff, `bad marker at ${i}`);
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xc2) return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error("no SOF marker found");
}

test("T6.1 laptop texture is a 2048x2048 JPEG of at most 1,000,000 bytes", () => {
  const buf = fs.readFileSync(rel(jpegPath));
  assert.deepEqual(jpegSize(buf), { height: 2048, width: 2048 });
  assert.ok(buf.length <= 1_000_000, `size ${buf.length}`);
});

test("T6.2 scene.gltf image uris are unchanged and the files exist", () => {
  const gltf = JSON.parse(read(`${texDir}/scene.gltf`));
  assert.deepEqual(gltf.images.map((x) => x.uri), [
    "textures/Material_baseColor.png",
    "textures/Material.006_baseColor.jpeg",
    "textures/Display_baseColor.png",
    "textures/Display_normal.png",
  ]);
  for (const x of gltf.images) assert.ok(fs.existsSync(rel(`${texDir}/${x.uri}`)), `missing ${x.uri}`);
});

test("T6.3 scene.gltf buffer length equals scene.bin size (6,132,912)", () => {
  const gltf = JSON.parse(read(`${texDir}/scene.gltf`));
  const size = fs.statSync(rel(`${texDir}/scene.bin`)).size;
  assert.equal(gltf.buffers[0].byteLength, size);
  assert.equal(size, 6132912);
});

// ---------- T7 ----------
test("T7.1 useCanvasCursor has no visibilitychange handler and cleanup keeps ctx.running = false", () => {
  const src = stripComments(read("hooks/useCanvasCursor.ts"));
  assert.ok(!src.includes("visibilitychange"));
  assert.ok(!src.includes("handleVisibilityChange"));
  assert.ok(block(src, /return\s*\(\s*\)\s*=>\s*\{/).includes("ctx.running = false"), "cleanup lost ctx.running = false");
});
