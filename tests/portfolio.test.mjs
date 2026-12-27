import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import {
  accuracy,
  coverage,
  projects,
  compose,
  atRisk,
  report,
  resume,
  email,
} from '../src/model.mjs'

test('Research percentages and compression stages remain distinct', () => {
  assert.deepEqual(
    accuracy.map((stage) => stage[1]),
    [93.75, 96.25, 97.5, 98.75],
  )
  assert.match(accuracy[3][2], /27.88 MB to 7.34 MB/)
})
test('Reported median simulation cycles yield the five ratios', () => {
  assert.deepEqual(
    coverage.map(([, base, ml]) => (base / ml).toFixed(2)),
    ['1.23', '1.40', '1.31', '1.28', '2.02'],
  )
})
test('Annual revenue shortfall is nonnegative', () => {
  assert.equal(atRisk(1000, 8400), 3600)
  assert.equal(atRisk(1000, 12050), 0)
})
test('Email composer encodes line breaks, punctuation and query markers', () => {
  const link = new URL(compose('A & B', 'a+b@example.org', 'Project?\n&bcc=sample'))
  assert.equal(link.pathname, email)
  assert.equal(link.searchParams.get('subject'), 'Portfolio inquiry from A & B')
  assert.equal(link.searchParams.has('bcc'), false)
  assert.ok(link.searchParams.get('body').includes('a+b@example.org'))
})
test('Both original PDFs and the user portrait are bundled', () => {
  for (const path of [resume, report])
    assert.equal(
      readFileSync('public/' + path)
        .subarray(0, 5)
        .toString(),
      '%PDF-',
    )
  assert.equal(readFileSync('public/dristi.webp').subarray(8, 12).toString(), 'WEBP')
})
test(
  'Built page contains navigation targets, essential copy and matching assets',
  { skip: !existsSync('dist/index.html') },
  () => {
    const page = readFileSync('dist/index.html', 'utf8')
    assert.doesNotMatch(page, /(?:src|href)="\/(?!\/)/)
    for (const path of [resume, report, './dristi.webp', './mark.svg']) {
      assert.ok(page.includes(path))
      assert.ok(existsSync('dist/' + path))
    }
    for (const project of projects) assert.ok(page.includes(project.name))
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g))
      assert.ok(page.includes('id="' + id + '"'))
    for (const [, asset] of page.matchAll(/(?:src|href)="(\.\/[^"]+)"/g))
      assert.ok(existsSync('dist/' + asset), asset)
    assert.equal(page.match(/<h1>/g)?.length, 1)
  },
)

test('Skill filters only list visible, documented skills', async () => {
  const { appliedSkills, skills } = await import('../src/model.mjs')
  const options = skills.flatMap(([, names]) => names)
  for (const selection of Object.values(appliedSkills)) {
    if (selection) assert.ok(selection.every((tag) => options.includes(tag)))
  }
})

test('All five gravity missions have multiple solutions within the control limits', async () => {
  const { levels, probe, tick } = await import('../src/physics.mjs')
  assert.equal(levels.length, 5)
  for (const level of levels) {
    const results = { hit: 0, impact: 0, miss: 0 }
    for (let angle = -45; angle <= 45; angle++)
      for (let power = 5; power <= 10; power++) {
        const p = probe(angle, power)
        for (let i = 0; i <= 420; i++) {
          const event = tick(p, level)
          assert.ok(Number.isFinite(p.x + p.y))
          if (event) {
            results[event]++
            break
          }
        }
      }
    assert.ok(results.hit >= 2 && results.impact > 0 && results.miss > 0)
  }
})
test('Rotor displays zero to four broken bars with two colored ends per break', async () => {
  const { createRotor } = await import('../src/rotorScene.js')
  const draw = createRotor()
  for (let n = 0; n <= 4; n++) {
    const frame = draw(0, n)
    assert.equal(frame.filter((p) => p.fill === '#ff4e1b').length, 2 * n)
    assert.ok(frame.every((p) => !p.path.includes('NaN')))
    assert.notDeepEqual(frame, draw(0.4, n))
  }
})
