import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"

const SOURCE = "app/components/PortfolioGrid.tsx"
const DIR = "public/Certificates"
const ISSUER = "Advanced Institute of Technology × StackTrek"

// Pull the entries out of the `certificates` array: one object per `id:` ... `fileName:` block.
function parseCertificates(text) {
  text = text.replaceAll("\r\n", "\n")
  const body = text.slice(text.indexOf("const certificates = ["), text.indexOf("\n]\n"))
  const field = (name) => `${name}:\\s*"((?:[^"\\\\]|\\\\.)*)"`
  const re = new RegExp(`id:\\s*(\\d+),\\s*${field("title")},\\s*${field("issuer")},\\s*${field("date")},\\s*${field("fileName")}`, "g")
  return [...body.matchAll(re)].map((m) => ({ id: +m[1], title: m[2], issuer: m[3], date: m[4], fileName: m[5] }))
}

const certs = parseCertificates(readFileSync(SOURCE, "utf8"))
const files = readdirSync(DIR)

const expectedNew = [
  { id: 8, title: "AI Prompting for Automation Level III", issuer: ISSUER, date: "2026-05-15", fileName: "AI Prompting for Automation Level III - Program Completion.pdf" },
  { id: 9, title: "Ensure Compliance with Data Privacy and Ethics", issuer: ISSUER, date: "2026-05-13", fileName: "Ensure Compliance with Data Privacy and Ethics.pdf" },
  { id: 10, title: "Implement Basic Automation Techniques Using Artificial Intelligence (AI) Tools", issuer: ISSUER, date: "2026-05-15", fileName: "Implement Basic Automation Techniques Using AI Tools.pdf" },
  { id: 11, title: "Utilize Generative AI", issuer: ISSUER, date: "2026-05-13", fileName: "Utilize Generative AI.pdf" },
]

test("AC1: public/Certificates contains the 4 renamed files", () => {
  for (const { fileName } of expectedNew) assert.ok(files.includes(fileName), `missing file: ${fileName}`)
})

test("AC2: no file in public/Certificates starts with SAUT-", () => {
  assert.deepEqual(files.filter((f) => f.startsWith("SAUT-")), [])
})

test("AC3: certificates array has 11 entries with unique ids 1-11", () => {
  assert.deepEqual(certs.map((c) => c.id).sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
})

for (const want of expectedNew) {
  test(`AC4: entry ${want.id} matches api-contract.md`, () => {
    assert.deepEqual(certs.find((c) => c.id === want.id), want)
  })
}

test("AC5: every fileName in the array exists in public/Certificates", () => {
  const missing = certs.map((c) => c.fileName).filter((f) => !files.includes(f))
  assert.deepEqual(missing, [])
})
