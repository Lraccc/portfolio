import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs"

const SOURCE = "app/components/PortfolioGrid.tsx"
const VIDEOS = "public/ProjVideos"
const IMAGES = "public/ProjImages"

// Slice the `projects` array, split it into entries, read `id` and each `key: "..."` (value may be on the next line).
function parseProjects(text) {
  text = text.replaceAll("\r\n", "\n")
  const start = text.indexOf("const projects = [")
  const body = text.slice(start, text.indexOf("\n]\n", start))
  return body.split(/\n  \{\n/).slice(1).map((chunk) => {
    const entry = { id: +chunk.match(/id:\s*(\d+)/)[1] }
    for (const key of ["title", "description", "imageUrl", "videoUrl", "category"]) {
      const m = chunk.match(new RegExp(`\\b${key}:\\s*"((?:[^"\\\\]|\\\\.)*)"`))
      if (m) entry[key] = m[1]
    }
    return entry
  })
}

const projects = parseProjects(readFileSync(SOURCE, "utf8"))
const byId = (id) => projects.find((p) => p.id === id)
const videos = readdirSync(VIDEOS)
const images = readdirSync(IMAGES)

const expected = [
  {
    id: 7,
    title: "Mark Robert & Donabelle — Wedding Invitation Website",
    description:
      "Wedding invitation website that opens from a wax-sealed envelope to the couple's song, with a live countdown, venue directions, gallery, attire guide, FAQs, RSVPs, and guest video greetings that only the couple can view.",
    imageUrl: "/ProjImages/mark-robert-donabelle.webp",
    videoUrl: "/ProjVideos/mark-robert-donabelle.mp4",
    category: "Web Development",
  },
  {
    id: 8,
    title: "Maribel's 50th Birthday — Surprise Party Invitation Website",
    description:
      "Private invitation site for a surprise 50th birthday that asks guests to keep the secret, with the venue and one-tap directions, RSVPs with a message for the celebrant, a guest list, and greetings from guests who cannot attend.",
    imageUrl: "/ProjImages/maribels-50th.webp",
    videoUrl: "/ProjVideos/maribels-50th.mp4",
    category: "Web Development",
  },
  {
    id: 9,
    title: "Surplus Fund Management System — Backend API & Analytics Engine",
    description:
      "NestJS backend that collects foreclosure and surplus-property leads from multiple sources, hands qualified ones to the sales CRM, and powers the analytics dashboard, with close to twenty rounds of tests and load-tested uploads.",
    imageUrl: "/ProjImages/surplus-fund.png",
    videoUrl: "/ProjVideos/surplus-fund.mp4",
    category: "Backend Development",
  },
]

test("AC1: public/ProjVideos contains the 2 new videos", () => {
  for (const f of ["mark-robert-donabelle.mp4", "maribels-50th.mp4"]) assert.ok(videos.includes(f), `missing: ${f}`)
})

test("AC2: public/ProjImages contains the 3 posters and no svg placeholder", () => {
  assert.ok(!images.includes("surplus-fund.svg"), "surplus-fund.svg should be deleted")
  for (const f of ["mark-robert-donabelle.webp", "maribels-50th.webp", "surplus-fund.png"]) assert.ok(images.includes(f), `missing: ${f}`)
})

test("AC3: every .mp4 in public/ProjVideos is 1,000,000-6,000,000 bytes", () => {
  for (const f of videos.filter((f) => f.endsWith(".mp4"))) {
    const size = statSync(`${VIDEOS}/${f}`).size
    assert.ok(size >= 1_000_000 && size <= 6_000_000, `${f} is ${size} bytes`)
  }
})

test("AC4: every file name in public/ProjVideos is lowercase-hyphenated .mp4", () => {
  for (const f of videos) assert.match(f, /^[a-z0-9]+(-[a-z0-9]+)*\.mp4$/)
})

test("AC5: projects has 9 unique ids in order 6,1,2,9,3,4,5,7,8", () => {
  assert.deepEqual(projects.map((p) => p.id), [6, 1, 2, 9, 3, 4, 5, 7, 8])
})

for (const want of expected) {
  test(`AC6: entry ${want.id} matches the spec`, () => {
    assert.deepEqual(byId(want.id), want)
  })
}

for (const [id, file] of [[9, "surplus-fund.mp4"], [1, "portfolio-website.mp4"]]) {
  test(`AC7: entry ${id} has a videoUrl iff ${file} exists`, () => {
    assert.equal(Boolean(byId(id)?.videoUrl), existsSync(`${VIDEOS}/${file}`))
  })
}

test("AC8: every entry has an imageUrl, and every imageUrl and videoUrl points to an existing file under public/", () => {
  assert.deepEqual(projects.filter((p) => !p.imageUrl).map((p) => p.id), [])
  const missing = projects.flatMap((p) => [p.imageUrl, p.videoUrl]).filter((u) => u && !existsSync(`public${u}`))
  assert.deepEqual(missing, [])
})

test("AC9: distinct categories in array order", () => {
  assert.deepEqual([...new Set(projects.map((p) => p.category))], ["Web Development", "Backend Development", "Mobile App"])
})
