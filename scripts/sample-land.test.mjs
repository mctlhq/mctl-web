import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sampleLand } from './sample-land.mjs'

function square(west, east) {
  return [[west, -2], [east, -2], [east, 2], [west, 2], [west, -2]]
}

test('single and multipart land preserve islands and holes on the same parallel', () => {
  const continent = [square(-35, -10), square(-25, -19)]
  const islands = [[square(4, 9)], [square(11, 20)]]
  const rows = sampleLand({ features: [
    { geometry: { type: 'Polygon', coordinates: continent } },
    { geometry: { type: 'MultiPolygon', coordinates: islands } },
  ] })
  assert.equal(rows.length, 120)
  assert.deepEqual(rows[60], [-35, -25, -19, -10, 4, 9, 11, 20])
  assert.deepEqual(rows[61], [])
})

test('unexpected geometry cannot silently erase the map', () => {
  assert.throws(() => sampleLand({ features: [{ geometry: { type: 'Point', coordinates: [0, 0] } }] }), /polygons/)
})

test('overlapping land masses form a union, including land inside another polygon’s lake', () => {
  const features = [
    [square(-30, -10), square(-25, -15)],
    [square(-20, 0)],
    [square(-10, -1)],
  ].map(coordinates => ({ geometry: { type: 'Polygon', coordinates } }))
  assert.deepEqual(sampleLand({ features })[60], [-30, -25, -20, 0])
})

test('a good feature cannot mask invalid coordinates or an open ring', () => {
  const good = square(-15, 0)
  for (const bad of [good.map(([x]) => [x]), good.slice(1), square(12, 181), []]) {
    const features = [good, bad].map(ring => ({ geometry: { type: 'Polygon', coordinates: [ring] } }))
    assert.throws(() => sampleLand({ features }), /latitude|ring/)
  }
})
