import type { AppId } from '../homeApps'
import { drawModel, models } from './models'
import land from './land.json'

type Context = CanvasRenderingContext2D
const tau = Math.PI * 2
const radius = 137
const cx = 350
const cy = 203

// Natural Earth, sampled by scripts/sample-land.mjs. Shorter parallels
// get fewer points so that spacing stays even near the poles.
const points = land.flatMap((crossings, row) => {
  const latitude = Math.PI * ((row + 0.5) / land.length - 0.5)
  const r = Math.cos(latitude)
  const count = Math.round(2 * land.length * r)
  let edge = 0
  return Array.from({ length: count }, (_, i) => {
    const lon = (i + (row % 2) * 0.5) / count - 0.5
    while (edge < crossings.length && crossings[edge]! <= lon * 360) edge++
    return { x: r * Math.sin(lon * tau), y: Math.sin(latitude), z: r * Math.cos(lon * tau), land: edge % 2 }
  })
})

function halo(ctx: Context, x: number, y: number, size: number, color: string, alpha: number) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, size)
  glow.addColorStop(0, color)
  glow.addColorStop(1, color + '00')
  ctx.fillStyle = glow
  ctx.globalAlpha = alpha
  ctx.fillRect(x - size, y - size, size * 2, size * 2)
}

function globe(ctx: Context, yaw: number, pitch: number, dark: boolean) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(0.29)
  const fire = dark ? '#ff794d' : '#dc431b'
  const sea = dark ? '#c4c1ba' : '#655349'
  const haze = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.36)
  haze.addColorStop(0, dark ? '#201915' : '#fffdfa')
  haze.addColorStop(0.58, dark ? '#1a1615' : '#fff6ed')
  haze.addColorStop(0.732, dark ? '#713721' : '#ffcca9')
  haze.addColorStop(0.736, fire + '49')
  haze.addColorStop(0.82, fire + '0c')
  haze.addColorStop(1, fire + '00')
  ctx.globalAlpha = 1
  ctx.fillStyle = haze
  ctx.fillRect(-190, -190, 380, 380)

  const sin = Math.sin(yaw),
    cos = Math.cos(yaw)
  const tilt = Math.sin(pitch),
    level = Math.cos(pitch)
  const ocean = new Path2D()
  const body = new Path2D()
  for (const point of points) {
    const depth = point.z * cos - point.x * sin
    const z = depth * level - point.y * tilt
    if (z < 0) continue
    const x = radius * (point.x * cos + point.z * sin)
    const y = radius * (point.y * level + depth * tilt)
    const path = point.land ? body : ocean
    const size = point.land ? 0.74 + 0.62 * z : 0.67
    path.moveTo(x + size, y)
    path.arc(x, y, size, 0, tau)
  }
  ctx.fillStyle = sea
  ctx.globalAlpha = dark ? 0.29 : 0.32
  ctx.fill(ocean)
  const light = ctx.createRadialGradient(-43, -81, 8, 0, 0, radius)
  light.addColorStop(0, dark ? '#ffcf8d' : '#ff8643')
  light.addColorStop(0.68, fire)
  light.addColorStop(0.91, dark ? '#f94f25' : '#c6310a')
  light.addColorStop(1, dark ? '#ffbc7d' : '#f97432')
  ctx.globalAlpha = 1
  ctx.fillStyle = light
  ctx.fill(body)
  ctx.restore()
}

// Cubic paths wind from each object around the limb or onto the near side.
const routes = {
  tg: [121, 84, 217, 7, 340, 68, 395, 148],
  alice: [580, 94, 502, 2, 394, 47, 310, 121],
  gm: [131, 300, 212, 391, 413, 362, 435, 253],
  academy: [578, 300, 473, 395, 319, 312, 273, 211],
} as const

// Fixed seeds keep first paint and reduced-motion frames identical.
function randomSeries() {
  let seed = 27
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
const random = randomSeries()
const dust = Array.from({ length: 450 }, () => ({
  x: (random() - 0.5) * 640,
  y: (random() - 0.5) * 390,
  size: random() * 1.6,
}))
const stream = Array.from({ length: 740 }, () => ({
  t: random(),
  speed: random() * 0.12 + 0.09,
  phase: random() * tau,
  offset: (random() - 0.5) * (random() ** 3 * 73 + 15),
  size: random() ** 2 * 1.7 + 0.65,
}))

function trail(ctx: Context, id: AppId, time: number, color: string, emphasis: number) {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = routes[id]
  ctx.strokeStyle = color
  for (let i = -2; i <= 2; i++) {
    const bend = i * (14 + Math.cos(time + i) * 7)
    ctx.beginPath()
    ctx.moveTo(x0, y0)
    ctx.bezierCurveTo(x1, y1 + bend, x2, y2 - bend, x3, y3)
    ctx.lineWidth = i === 0 ? 1.25 : 0.7
    ctx.globalAlpha = i === 0 ? 0.92 : 0.36 + emphasis * 0.16
    ctx.stroke()
  }
  ctx.fillStyle = color
  for (const p of stream) {
    const t = (p.t + time * p.speed) % 1
    const u = 1 - t
    const a = u ** 3,
      b = 3 * u * u * t,
      c = 3 * u * t * t,
      d = t ** 3
    const spread = p.offset * (0.25 + b + c)
    const phase = p.phase + t * 10 + time * 0.45
    const x = x0 * a + x1 * b + x2 * c + x3 * d + Math.sin(phase) * spread
    const y = y0 * a + y1 * b + y2 * c + y3 * d + Math.cos(phase) * spread
    const size = p.size * (1 + emphasis * 0.55)
    ctx.globalAlpha = (0.5 + 0.43 * Math.sin(p.phase + time)) * Math.min(1, 10 * t)
    ctx.fillRect(x, y, size, size)
  }
  // A brighter pulse travels between the app and its point on the globe.
  const t = (time * 0.24 + 0.48) % 1
  const u = 1 - t
  const x = x0 * u ** 3 + 3 * u * t * (x1 * u + x2 * t) + x3 * t ** 3
  const y = y0 * u ** 3 + 3 * u * t * (y1 * u + y2 * t) + y3 * t ** 3
  for (const [px, py, size] of [
    [x, y, 2.6],
    [x3, y3, 4],
  ] as const) {
    halo(ctx, px, py, 14 + 8 * emphasis, color, 0.8)
    ctx.beginPath()
    ctx.arc(px, py, size, 0, tau)
    ctx.fillStyle = '#fff'
    ctx.globalAlpha = 1
    ctx.fill()
    ctx.lineWidth = 1.8
    ctx.stroke()
  }
}

export type Highlights = Record<AppId, number>

export function drawWorld(
  ctx: Context,
  time: number,
  rotation: number,
  tilt: number,
  dark: boolean,
  highlights: Highlights,
) {
  ctx.setTransform(ctx.canvas.width / 700, 0, 0, ctx.canvas.height / 430, 0, 0)
  ctx.clearRect(0, 0, 700, 430)
  ctx.fillStyle = dark ? '#e0c3a0' : '#946541'
  for (const point of dust) {
    ctx.globalAlpha = 0.3 + 0.25 * Math.sin(time + point.x)
    ctx.fillRect(cx + point.x, cy + point.y, point.size, point.size)
  }
  function orbit(start: number) {
    ctx.beginPath()
    ctx.ellipse(cx, cy, 211, 73, -0.32, start, start + Math.PI)
    ctx.lineWidth = 0.85
    ctx.strokeStyle = dark ? '#ffbb8a' : '#d7643a'
    ctx.globalAlpha = 0.55
    ctx.stroke()
    ctx.beginPath()
    ctx.ellipse(cx, cy, 218, 78, -0.32, start, start + Math.PI)
    ctx.setLineDash([1.5, 6])
    ctx.stroke()
    ctx.setLineDash([])
  }

  function satellite(id: AppId, phase: number) {
    const { x, y, dark: night, light } = models[id]
    const color = dark ? night : light
    const strength = highlights[id]
    trail(ctx, id, time + phase, color, strength)
    halo(ctx, x, y, 93, color, (dark ? 0.17 : 0.1) + strength * 0.17)
    drawModel(ctx, id, time + phase, dark, strength)
  }

  // Alice's signal passes behind the horizon. The other three terminate
  // on the visible hemisphere, in front of the orbit.
  orbit(Math.PI)
  satellite('alice', 1.4)
  globe(ctx, rotation - time * 0.09 - 0.25, tilt + 0.36, dark)
  orbit(0)
  satellite('tg', 0)
  satellite('gm', 2.8)
  satellite('academy', 4.2)
}
