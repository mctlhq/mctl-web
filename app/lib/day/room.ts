// Coordinates are in the 1672 × 941 reference camera. The third component is
// distance from the lens relative to the middle of the desk.
export type Vec = [number, number, number]
export const objects: Vec[] = [
  [1092, 770, 0.82],
  [1081, 541, 1.21],
  [1510, 721, 0.83],
  [1376, 533, 1.09],
]
export const hits = [
  [109, 43],
  [122, 119],
  [145, 97],
  [83, 118],
] as const
export const pins: Vec[] = [
  [1006, 783, 0.82],
  [971, 470, 1.24],
  [1491, 723, 0.83],
  [1376, 387, 1.09],
]

export function scanRoom() {
  const points: number[] = []
  let seed = 281
  const rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296
  const depth = (y: number) => 390 / (y - 300)
  function point(x: number, y: number, z: number, type: number, light = 1) {
    points.push(x, y, z, light * (0.38 + rand() * 0.62), type)
  }
  function face(type: number, count: number, a: Vec, b: Vec, c: Vec, d: Vec, light = 1) {
    for (let i = 0; i < count; i++) {
      const u = rand()
      const v = rand()
      const sample = (k: number) =>
        (a[k]! * (1 - u) + b[k]! * u) * (1 - v) + (d[k]! * (1 - u) + c[k]! * u) * v
      point(sample(0), sample(1), sample(2), type, light)
    }
    for (const [start, end] of [
      [a, b],
      [b, c],
      [c, d],
      [d, a],
    ] as const) {
      const length = Math.hypot(end[0] - start[0], end[1] - start[1])
      for (let i = 0; i < length; i += 1.6) {
        const sample = (k: number) => start[k]! + (end[k]! - start[k]!) * (i / length)
        point(sample(0), sample(1), sample(2), type, 1.55)
      }
    }
  }
  // The window and table recede behind the four interactive objects.
  for (let i = 0; i < 18500; i++) {
    const x = 945 + rand() * 950
    const y = rand() * 585
    const frame = i % 3 === 0
    point(
      frame ? [951, 1324, 1411][Math.floor(i / 3) % 3]! + rand() * 3 : x,
      y,
      frame ? 1.67 : 2 + rand() * 0.5,
      0,
      frame ? 1 : 0.55,
    )
  }
  // Distant lights along the shoreline, with shorter reflections below.
  for (let i = 0; i < 1400; i++) {
    const x = 953 + rand() * 780
    const y = 326 - 44 * Math.sin(x / 105) * rand() - rand() ** 3 * 95
    point(x, y, 2.4, 7, 1.1)
    if (i % 3 === 0) point(x, 336 + rand() * 82, 2.39, 7, 0.46)
  }
  for (let i = 0; i < 21500; i++) {
    const x = 625 + rand() * 1240
    const y = 604 + rand() * 410
    const edge = 623 + (x - 630) * 0.51
    if (y < edge) point(x, y, depth(y), 5)
    if (i % 10 === 0) point(x, edge + rand() * 11, depth(edge), 5, 1.4)
  }
  // Phone, laptop display and keyboard.
  const a: Vec = [990, 780, 0.8],
    b: Vec = [1102, 733, 0.89],
    c: Vec = [1197, 747, 0.86],
    d: Vec = [1099, 802, 0.76]
  face(1, 3200, a, b, c, d)
  face(1, 360, a, d, [1099, 812, d[2]], [990, 790, a[2]], 0.6)
  face(1, 360, d, c, [1197, 757, c[2]], [1099, 812, d[2]], 0.6)
  face(2, 8500, [1015, 448, 1.29], [1209, 456, 1.19], [1150, 654, 1.1], [958, 613, 1.24], 0.52)
  face(2, 3200, [784, 637, 1.14], [958, 613, 1.24], [1150, 654, 1.1], [973, 691, 0.99], 0.55)
  for (let i = 0; i < 2300; i++) {
    const key = (Math.floor(rand() * 14) + rand() * 0.8) / 14
    const row = (Math.floor(rand() * 5) + rand() * 0.7) / 5
    point(951 + key * 169 - row * 85, 620 + key * 34 + row * 13, 1.22 - key * 0.13 - row * 0.05, 2, 1.2)
  }
  // Stacked volumes, spines facing the chair.
  function book(left: Vec, back: Vec, front: Vec, right: Vec, height: number) {
    const below = ([x, y, z]: Vec): Vec => [x - 4, y + height, z]
    face(3, 3900, left, back, right, front)
    face(3, 3000, left, front, below(front), below(left), 0.75)
    face(3, 1200, front, right, below(right), below(front), 0.58)
  }
  book([1367, 709, 0.84], [1530, 676, 0.93], [1626, 803, 0.69], [1800, 748, 0.77], 61)
  book([1400, 660, 0.85], [1586, 629, 0.92], [1647, 728, 0.72], [1800, 683, 0.8], 61)
  // A rounded diffuser and the ceramic cup in front of it.
  for (let i = 0; i < 14700; i++) {
    const angle = rand() * Math.PI * 2
    const h = rand() * 2 - 1
    const rim = Math.max(0, (Math.abs(h) - 0.69) / 0.31)
    const radius = 77 - 36 * (1 - Math.sqrt(1 - rim * rim))
    point(1376 + Math.cos(angle) * radius, 533 + h * 115, 1.09 + (Math.sin(angle) * radius) / 1050, 4)
  }
  for (let i = 0; i < 2200; i++) {
    const angle = rand() * Math.PI * 2
    const h = rand()
    point(
      1236 + (46 - 4 * h) * Math.cos(angle),
      655 + 70 * h + 8 * Math.sin(angle),
      0.91 + Math.sin(angle) * 0.04,
      6,
    )
  }
  for (let i = 0; i < 700; i++) {
    const theta = rand() * Math.PI * 2
    point(1236 + 46 * Math.cos(theta), 655 + 8 * Math.sin(theta), 0.91 + 0.04 * Math.sin(theta), 6, 1.4)
    const handle = theta * 0.61 - 1.92
    const radius = 16 + 6 * rand()
    point(1283 + radius * Math.cos(handle), 691 + radius * Math.sin(handle), 0.91 + rand() * 0.005, 6, 1.25)
  }
  return new Float32Array(points)
}
