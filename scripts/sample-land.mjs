// Regenerate with node scripts/sample-land.mjs ne_110m_land.geojson
// Public domain polygons from Natural Earth, 1:110m.
// https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson
import { readFileSync, writeFileSync } from 'node:fs'

const land = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const rings = land.features.flatMap((feature) => feature.geometry.coordinates)

// Store only the half-open intervals of dry land on each parallel. The
// browser can then sample a uniform dot grid without shipping the polygons.
const rows = Array.from({ length: 120 }, (_, row) => {
  const latitude = 90 - (row + 0.5) * 1.5
  const crosses = []
  for (const ring of rings) {
    for (let i = 1; i < ring.length; i++) {
      const [x, y] = ring[i - 1]
      const [x2, y2] = ring[i]
      if ((y > latitude) === (y2 > latitude)) continue
      crosses.push(Math.round(x + ((latitude - y) * (x2 - x)) / (y2 - y)))
    }
  }
  return crosses.sort((a, b) => a - b)
})
writeFileSync(
  new URL('../app/lib/world/land.json', import.meta.url),
  '[\n' + rows.map((row) => '  ' + JSON.stringify(row)).join(',\n') + '\n]\n',
)
