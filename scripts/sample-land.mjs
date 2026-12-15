// Regenerate with node scripts/sample-land.mjs ne_110m_land.geojson
// Public domain polygons from Natural Earth, 1:110m.
// https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

function checkPolygon(polygon) {
  if (!Array.isArray(polygon) || !polygon.length) throw new Error('Missing polygon rings')
  for (const ring of polygon) {
    if (!Array.isArray(ring) || ring.length < 4) throw new Error('Invalid polygon ring')
    for (const point of ring) {
      if (!Array.isArray(point) || !Number.isFinite(point[0]) || !Number.isFinite(point[1])
        || Math.abs(point[0]) > 180 || Math.abs(point[1]) > 90) throw new Error('Invalid longitude or latitude')
    }
    if (ring[0][0] !== ring.at(-1)[0] || ring[0][1] !== ring.at(-1)[1]) throw new Error('Unclosed polygon ring')
  }
}

// The Natural Earth polygons are split at the antimeridian. Pair crossings
// within each polygon so holes subtract land only from their own polygon.
function intervals(polygon, latitude) {
  const crosses = []
  for (const ring of polygon) {
    for (let i = 1; i < ring.length; i++) {
      const [x, y] = ring[i - 1]
      const [x2, y2] = ring[i]
      if ((y > latitude) === (y2 > latitude)) continue
      crosses.push(Math.round(x + ((latitude - y) * (x2 - x)) / (y2 - y)))
    }
  }
  crosses.sort((a, b) => a - b)
  const pairs = []
  for (let i = 0; i < crosses.length; i += 2) {
    if (crosses[i] < crosses[i + 1]) pairs.push([crosses[i], crosses[i + 1]])
  }
  return pairs
}

export function sampleLand(land) {
  const polygons = land.features.flatMap(({ geometry }) => {
    if (geometry?.type === 'Polygon') return [geometry.coordinates]
    if (geometry?.type === 'MultiPolygon' && geometry.coordinates?.length) return geometry.coordinates
    throw new Error('Expected Natural Earth land polygons')
  })
  polygons.forEach(checkPolygon)

  // Store the union of the half-open land intervals on each parallel.
  return Array.from({ length: 120 }, (_, row) => {
    const latitude = 90 - (row + 0.5) * 1.5
    const spans = polygons.flatMap(polygon => intervals(polygon, latitude))
    const merged = []
    for (const [west, east] of spans.sort(([a], [b]) => a - b)) {
      if (!merged.length || west > merged.at(-1)) merged.push(west, east)
      else merged[merged.length - 1] = Math.max(merged.at(-1), east)
    }
    return merged
  })
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const rows = sampleLand(JSON.parse(readFileSync(process.argv[2], 'utf8')))
  if (!rows.some(row => row.length)) throw new Error('No land found at the sampled latitudes')
  writeFileSync(
    new URL('../app/lib/world/land.json', import.meta.url),
    '[\n' + rows.map((row) => '  ' + JSON.stringify(row)).join(',\n') + '\n]\n',
  )
}
