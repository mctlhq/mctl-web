import * as THREE from 'three'
import { box, cylinder, material, rod, shadow, type P } from './kit'

const { sin, cos, PI } = Math
const tau = PI * 2

// A shared parametric grid for the upholstery, folded cloth and foliage.
function surface(
  parent: THREE.Group,
  finish: THREE.Material,
  cols: number,
  rows: number,
  sample: (u: number, v: number) => P,
) {
  const vertices: number[] = [],
    uv: number[] = [],
    faces: number[] = []
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= cols; i++) {
      const u = i / cols,
        v = j / rows
      vertices.push(...sample(u, v))
      uv.push(u, v)
      if (i && j) {
        const a = j * (cols + 1) + i,
          b = a - cols - 1
        faces.push(b - 1, a - 1, b, b, a - 1, a)
      }
    }
  const geometry = new THREE.BufferGeometry()
  geometry.setIndex(faces)
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geometry.computeVertexNormals()
  const mesh = new THREE.Mesh(geometry, finish)
  mesh.castShadow = mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

function rug(root: THREE.Group) {
  const canvas = document.createElement('canvas')
  canvas.width = 600
  canvas.height = 560
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#496565'
  ctx.fillRect(0, 0, 600, 560)
  ctx.strokeStyle = '#94ac9f'
  ctx.globalAlpha = 0.28
  for (let i = 0; i < 11; i++) {
    ctx.beginPath()
    ctx.lineWidth = i % 5 === 0 ? 5 : 1.5
    ctx.ellipse(110, 55, 208 + i * 22, 170 + i * 24, 0.62, 0, tau)
    ctx.stroke()
  }
  ctx.strokeRect(13, 13, 574, 534)
  ctx.strokeRect(20, 20, 560, 520)
  const img = ctx.getImageData(0, 0, 600, 560)
  let seed = 17
  for (let i = 0; i < img.data.length; i += 4) {
    seed = Math.imul(seed, 16807) >>> 0
    const fibre = (seed / 4294967296 - 0.5) * 40 + ((i >> 2) % 3 === 0 ? 6 : -3)
    for (let k = 0; k < 3; k++) img.data[i + k] = img.data[i + k]! + fibre
  }
  ctx.putImageData(img, 0, 0)
  const wool = material('#ffffff', 1, 0)
  wool.map = new THREE.CanvasTexture(canvas)
  wool.map.colorSpace = THREE.SRGBColorSpace
  wool.map.anisotropy = 4
  box(root, [3, 0.014, 2.8], [1.2, 0.007, 0.8], wool)
}

function sofa(root: THREE.Group) {
  const seat = new THREE.Group()
  root.add(seat)
  seat.position.set(1.3, 0, -0.75)
  seat.rotation.y = -0.15
  shadow(seat, [0, 0.017, 0], 2.88, 1.62, 0.83)
  shadow(seat, [0, 0.002, 0], 2.86, 1.6, 0.72)
  const linen = material('#e7d7bd', 0.96, 0)
  const shell = material('#ccb899', 0.94, 0)
  box(seat, [1.94, 0.109, 0.79], [0, 0.077, 0], '#4d3323', 0.035)
  box(seat, [2.11, 0.194, 0.945], [0, 0.208, 0], shell, 0.089)

  // The back curves continuously into both arms, with radiused end caps.
  const soft = (n: number, p = 0.45) => Math.sign(n) * Math.pow(Math.abs(n), p)
  surface(seat, shell, 86, 20, (u, v) => {
    const k = Math.abs(2 * u - 1),
      side = Math.sign(u - 0.5)
    const angle = Math.max(0, Math.min(1, (k - 0.4) / 0.26)) * PI * 0.5
    const taper = Math.asin(Math.min(1, Math.max(0, (k - 0.92) / 0.08)))
    const radius = 0.14 * soft(cos(v * tau)) * cos(taper)
    const x = 0.68 * Math.min(1, k / 0.4) + (0.29 + radius) * sin(angle)
    const z =
      -0.073 - (0.29 + radius) * cos(angle) + Math.max(0, Math.min(0.26, k - 0.66)) * 1.5 + 0.14 * sin(taper)
    const top = 0.91 - 0.302 * THREE.MathUtils.smoothstep(k, 0.46, 0.83)
    const y = (top + 0.157) / 2 + soft(sin(v * tau)) * (top - 0.157) * 0.5 * cos(taper)
    return [side * x, y, z]
  })
  function pillow(size: P, at: P, cloth: THREE.Material, lean: number, yaw = 0, roll = 0) {
    const pad = surface(seat, cloth, 28, 16, (u, v) => {
      const f = soft(cos((v - 0.5) * PI))
      const x = soft(cos(u * tau)) * f,
        y = soft(sin((v - 0.5) * PI))
      const z = soft(sin(u * tau), 0.62) * f * (1 - 0.16 * x * x)
      return [(x * size[0]) / 2, (y * size[1]) / 2, (z * size[2]) / 2]
    })
    pad.position.set(...at)
    pad.rotation.set(lean, yaw, roll)
  }
  for (const sign of [-1, 1]) {
    pillow([0.842, 0.192, 0.735], [sign * 0.419, 0.375, 0.111], linen, 0)
    pillow([0.82, 0.479, 0.255], [sign * 0.415, 0.659, -0.124], linen, -0.17)
  }
  pillow([0.415, 0.408, 0.216], [-0.563, 0.648, 0.102], material('#30746c', 1, 0), -0.3, 0.38, 0.17)
  pillow([0.39, 0.423, 0.219], [0.492, 0.657, 0.092], material('#b8794c', 1, 0), -0.23, -0.32, -0.16)

  const drape = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.45, 0.475),
    new THREE.Vector3(0.77, 0.49),
    new THREE.Vector3(0.88, 0.637),
    new THREE.Vector3(1.082, 0.614),
    new THREE.Vector3(1.134, 0.385),
    new THREE.Vector3(1.163, 0.154),
  ])
  const knit = material('#788a87', 1, 0)
  knit.side = THREE.DoubleSide
  surface(seat, knit, 25, 34, (u, v) => {
    const p = drape.getPoint(u),
      w = 0.018 * sin(v * 32 + u * 2) + 0.009 * sin(v * 48)
    return [p.x + w * u, p.y + w * (1 - u * 0.8), v * 0.372 + 0.015 * sin(u * 7)]
  })
}

function plant(root: THREE.Group, x: number, z: number, tall: boolean) {
  const pot = new THREE.Group()
  pot.position.set(x, 0, z)
  root.add(pot)
  const h = tall ? 0.49 : 0.35,
    r = tall ? 0.246 : 0.189
  const stone = material(tall ? '#ddc9b0' : '#968772', 0.91, 0)
  shadow(pot, [0, 0.003, 0], r * 4, r * 4, 0.8)
  surface(pot, stone, 112, 3, (u, v) => {
    const radius = r * (0.76 + 0.24 * v) * (1 + 0.024 * sin(28 * tau * u))
    return [cos(u * tau) * radius, v * h, sin(u * tau) * radius]
  })
  cylinder(pot, r * 1.018, r * 1.018, 0.038, [0, h - 0.017, 0], stone)
  cylinder(pot, r * 0.88, r * 0.88, 0.01, [0, h + 0.003, 0], '#30251d')
  const greens = (
    tall ? ['#397556', '#548353', '#254f40', '#286248'] : ['#7d994d', '#597843', '#3d6e48']
  ).map((c) => {
    const leaf = material(c, 0.66, 0)
    leaf.side = THREE.DoubleSide
    return leaf
  })
  // A strelitzia and a low spray of slender lance-shaped blades.
  const count = tall ? 17 : 23
  for (let i = 0; i < count; i++) {
    const a = i * 2.4,
      f = i / (count - 1),
      cx = cos(a),
      cz = sin(a)
    const reach = (tall ? 0.59 - 0.14 * Math.max(0, cx) : 0.435) * (1 - f * 0.69)
    const base = h + (tall ? 0.37 : 0.15) + (tall ? 0.7 : 0.34) * f
    const p: P = [cx * reach * 0.51, base, cz * reach * 0.51]
    rod(pot, [cx * r * 0.24, h, cz * r * 0.24], p, tall ? 0.012 : 0.006, '#567749')
    const length = (tall ? 0.6 : 0.425) * (0.86 + 0.28 * sin(i * 2) + 0.3 * f)
    surface(pot, greens[i % greens.length]!, tall ? 18 : 12, 6, (u, v) => {
      const t = v * 2 - 1
      const split = tall && (Math.round(u * 18) + i) % 7 === 0 && t > 0 ? 0.37 : 1
      const w = (tall ? 0.12 : 0.058) * Math.pow(sin(u * PI), 0.63) * t * split
      const rad = reach * (0.51 + 0.66 * u) + 0.054 * sin(u * PI)
      const lift = length * u * (1.19 - (1 - f) * u * 1.27) + 0.036 * sin(u * PI)
      const y = base + lift + Math.abs(w) * 0.48 + w * sin(i + u * 4) * 0.65
      return [cx * rad - cz * w, y, cz * rad + cx * w]
    })
  }
}

export function lounge(root: THREE.Group) {
  rug(root)
  sofa(root)
  plant(root, 2.85, -2.13, true)
  plant(root, -0.45, -2.23, false)
}
