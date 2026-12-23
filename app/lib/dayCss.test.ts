import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { roomStories, sceneDurationMs } from './day/stories.ts'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')

// The home page sets these in CSS, not in style="", so that its HTML passes
// style-src-attr 'none'. They must follow the stories they describe.
test('the scene time and the number of chapters match the stories', () => {
  const css = read('../assets/day.css')
  assert.equal(css.match(/--scene-time: (\d+)ms;/)?.[1], String(sceneDurationMs))
  assert.equal(css.match(/--chapters: (\d+);/)?.[1], String(roomStories.length))
})

test('every room marker after the first has its place in the cue', () => {
  const rules = [...read('../components/SpatialRoom.vue')
    .matchAll(/\.room-hotspot:nth-child\((\d+)\) \{\s*--order: (\d+);/g)].map(m => [Number(m[1]), Number(m[2])])
  assert.deepEqual(rules, roomStories.slice(1).map((_, i) => [i + 2, i + 1]))
})
