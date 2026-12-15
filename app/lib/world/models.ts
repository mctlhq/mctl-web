import type { AppId } from '../homeApps'

// Local model space has Y down and positive Z towards the viewer. Faces
// are ordered back to front for the small range of motion of each model.
type Point = [number, number, number]
type Face = { light: number; vertices: Point[] }
const face = (light: number, ...vertices: Point[]): Face => ({ light, vertices })

const tip: Point = [50, -39, 1]
const plane = [
  face(0.45, tip, [-19, 9, 3], [-13, 37, 1]),
  face(0.25, tip, [-13, 37, 1], [3, 17, 3]),
  face(1, tip, [-51, -4, 7], [-19, 9, 3]),
  face(0.8, tip, [-9, 15, 14], [24, 38, 10]),
]

const house = [
  face(0.35, [32, -6, -27], [32, 34, -27], [32, 34, 27], [32, -6, 27]),
  face(1, [33, 8, -12], [33, 8, 10], [33, 24, 10], [33, 24, -12]),
  face(0.9, [-32, -6, 27], [0, -40, 27], [32, -6, 27], [32, 34, 27], [-32, 34, 27]),
  face(0.55, [0, -43, -32], [40, -3, -32], [40, -3, 32], [0, -43, 32]),
  face(1, [-40, -3, 32], [0, -43, 32], [40, -3, 32], [40, 3, 32], [0, -37, 32], [-40, 3, 32]),
  face(0, [-10, 34, 28], [-10, 5, 28], [10, 5, 28], [10, 34, 28]),
]

const bag = [
  face(
    0.8,
    [-16, -23, 0],
    [-16, -37, 0],
    [16, -37, 0],
    [16, -23, 0],
    [10, -23, 0],
    [10, -31, 0],
    [-10, -31, 0],
    [-10, -23, 0],
  ),
  face(0.35, [-41, -23, -13], [-41, 34, -13], [-41, 34, 13], [-41, -23, 13]),
  face(1, [-41, -23, -13], [41, -23, -13], [41, -23, 13], [-41, -23, 13]),
  face(0.6, [-41, -23, 13], [41, -23, 13], [41, 34, 13], [-41, 34, 13]),
  face(0.9, [-41, -23, 14], [41, -23, 14], [41, 0, 14], [0, 9, 14], [-41, 0, 14]),
  face(0, [-6, 2, 16], [6, 2, 16], [6, 15, 16], [-6, 15, 16]),
]

const cap = [
  face(
    0.55,
    ...Array.from({ length: 17 }, (_, i): Point => {
      const angle = (i / 16 - 0.75) * Math.PI
      return [30 * Math.sin(angle), 23, 30 * Math.cos(angle)]
    }),
    [21, -11, 21],
    [-21, -11, -21],
  ),
  face(0.95, [-39, -12, -39], [39, -12, -39], [39, -12, 39], [-39, -12, 39]),
  face(1, [0, -13, 0], [34, -13, 34], [34, 15, 34], [39, 26, 34], [29, 26, 34], [32, 15, 34], [32, -12, 34]),
]

export const models = {
  tg: { x: 100, y: 93, yaw: -0.1, pitch: 0.08, faces: plane, dark: '#45b6ff', light: '#087dd0' },
  alice: { x: 600, y: 93, yaw: -0.54, pitch: 0.33, faces: house, dark: '#b08aff', light: '#8042ee' },
  gm: { x: 100, y: 305, yaw: 0.43, pitch: 0.24, faces: bag, dark: '#ffab45', light: '#dc7500' },
  academy: { x: 600, y: 305, yaw: 0.78, pitch: 0.43, faces: cap, dark: '#39eabb', light: '#009b7d' },
} satisfies Record<AppId, object>

let texture: Path2D
function makeTexture() {
  const dots = new Path2D()
  for (let y = -60; y < 60; y += 3.5) {
    for (let x = -60; x < 60; x += 3.5) {
      dots.moveTo(x + 1, y)
      dots.arc(x, y, 1, 0, 2 * Math.PI)
    }
  }
  return dots
}

export function drawModel(
  ctx: CanvasRenderingContext2D,
  id: AppId,
  t: number,
  dark: boolean,
  emphasis: number,
) {
  texture ??= makeTexture()
  const model = models[id]
  const color = dark ? model.dark : model.light
  const yaw = model.yaw + Math.sin(t * 0.85) * 0.18
  const pitch = model.pitch + Math.cos(t) * 0.06
  const sin = Math.sin(yaw),
    cos = Math.cos(yaw)
  const tilt = Math.sin(pitch),
    level = Math.cos(pitch)
  const scale = 1 + emphasis * 0.1
  ctx.save()
  ctx.translate(model.x, model.y + Math.sin(t * 1.3) * 4)
  ctx.scale(scale, scale)
  ctx.rotate(Math.sin(t * 0.78) * 0.07)
  ctx.lineJoin = 'round'
  const shine = ctx.createLinearGradient(-25, -38, 26, 40)
  shine.addColorStop(0, dark ? '#ffffff' : color)
  shine.addColorStop(0.45, color)
  shine.addColorStop(1, dark ? color : '#191a1c')
  for (const { light, vertices } of model.faces) {
    ctx.beginPath()
    for (const [x, y, z] of vertices) {
      const depth = z * cos - x * sin
      ctx.lineTo(x * cos + z * sin, y * level + depth * tilt)
    }
    ctx.closePath()
    ctx.globalAlpha = 0.96
    ctx.fillStyle = dark ? '#111316' : '#faf9f6'
    ctx.fill()
    ctx.fillStyle = color
    ctx.globalAlpha = light * 0.42
    ctx.fill()
    ctx.globalAlpha = 0.95
    ctx.strokeStyle = shine
    ctx.lineWidth = 1.6
    ctx.stroke()
    if (!light) continue
    ctx.save()
    ctx.clip()
    ctx.fillStyle = shine
    ctx.globalAlpha = light
    ctx.rotate(-0.32 + yaw / 3)
    ctx.fill(texture)
    ctx.restore()
  }
  ctx.restore()
}
