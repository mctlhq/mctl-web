import * as THREE from 'three'
import { box, cylinder, glow, material, rod, shadow, sphere, type P } from './kit'

function group(root: THREE.Object3D, at: P, yaw = 0) {
  const g = new THREE.Group()
  root.add(g)
  g.position.set(...at)
  g.rotation.y = yaw
  return g
}

// Keep the UI legible in a close-up. The displays only repaint while a new
// message or listing slides in, and stay on the GPU during an idle camera move.
function display(parent: THREE.Group, size: P, at: P, phone: boolean) {
  const canvas = document.createElement('canvas')
  const w = (canvas.width = phone ? 336 : 800)
  const h = (canvas.height = phone ? 656 : 470)
  const ctx = canvas.getContext('2d')!
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(size[0], size[1]),
    new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }),
  )
  plane.position.set(...at)
  parent.add(plane)
  const panel = (x: number, y: number, a: number, b: number, r: number, color: string | CanvasGradient) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.roundRect(x, y, a, b, r)
    ctx.fill()
  }
  const label = (text: string, x: number, y: number, px: number, color = '#ffffff') => {
    ctx.fillStyle = color
    ctx.font = 'bold ' + px + 'px Arial, sans-serif'
    ctx.fillText(text, x, y)
  }
  const bg = ctx.createLinearGradient(0, 0, w / 2, h)
  bg.addColorStop(0, phone ? '#48cfff' : '#34334c')
  bg.addColorStop(0.56, phone ? '#196fee' : '#15182d')
  bg.addColorStop(1, phone ? '#092d68' : '#081022')
  let last = -1
  return (progress: number) => {
    const step = Math.round(progress * 18)
    if (last === step) return
    last = step
    const a = step / 18
    ctx.clearRect(0, 0, w, h)
    panel(0, 0, w, h, phone ? 34 : 12, bg)
    if (phone) {
      label('08:00', 22, 34, 18)
      panel(w - 53, 21, 30, 13, 4, 'white')
      panel(9, 60, w - 18, 4, 2, '#ffffff33')
      // Folded paper plane.
      ctx.fillStyle = 'white'
      ctx.fill(
        new Path2D(
          'M77 166 L247 100 Q261 94 257 111 L222 254 Q220 264 211 259 L164 225 L137 245 L140 210 L224 132 L121 196 L79 182 Q58 176 77 166',
        ),
      )
      label('Family chat', 76, 315, 34)
      for (const [i, line] of ['Sunday at 1 pm', 'I’ll bring dessert', 'Can you bring bread?'].entries()) {
        const p = Math.min(1, Math.max(0, a * 2 - i * 0.5))
        const y = 354 + i * 79 + 14 * (1 - p)
        panel(15, y, w - 30, 66, 20, '#ffffff30')
        panel(32, y + 25, 182 - i * 25, 14, 7, '#ffffff55')
        ctx.globalAlpha = p
        panel(15, y, w - 30, 66, 20, '#f3faff')
        label(line, 31, y + 41, 24, '#0b3971')
        ctx.globalAlpha = 1
      }
      panel(107, h - 21, 122, 7, 4, '#fff')
    } else {
      for (let i = 0; i < 3; i++) panel(28 + i * 25, 21, 14, 14, 7, ['#fd9885', '#ffce88', '#69d6b2'][i]!)
      panel(35, 66, 730, 75, 22, '#ffffff19')
      label('Remote   /   Python', 65, 118, 40)
      label('02', 666, 117, 39, '#ffcf8d')
      for (let i = 0; i < 2; i++) {
        const y = 165 + i * 143 + (1 - a) * 20
        const accent = i ? '#77e8cb' : '#ffc17c'
        panel(35, y, 730, 121, 18, '#343a54')
        panel(56, y + 20, 81, 81, 22, accent)
        label(i ? 'D' : 'A', 78, y + 75, 44, '#13192c')
        label(i ? 'Data engineer' : 'API engineer', 168, y + 56, 39)
        label(i ? 'Python  ·  SQL' : 'Python  ·  FastAPI', 168, y + 94, 26, '#c8d5eb')
        const score = Math.min(1, Math.max(0, a * 1.5 - 0.5 * i))
        panel(562, y + 56, 170, 12, 6, '#101933')
        panel(562, y + 56, Math.max(2, (160 - 17 * i) * score), 12, 6, accent)
      }
    }
    map.needsUpdate = true
  }
}

function chair(root: THREE.Group) {
  const g = group(root, [0.83, -0.8, 0.88], 0.68)
  const fabric = material(0xe8dcc4, 0.91)
  const feet = material(0x393734, 0.32, 0.52)
  shadow(g, [0, 0.005, 0], 1.44, 1.34)
  cylinder(g, 0.054, 0.07, 0.33, [0, 0.27, 0], feet)
  for (let i = 0; i < 5; i++) {
    const leg = group(g, [0, 0, 0], i * Math.PI * 0.4)
    rod(leg, [0, 0.17, 0], [0, 0.1, 0.39], 0.034, feet)
    cylinder(leg, 0.06, 0.06, 0.074, [0, 0.061, 0.39], 0x141623).rotation.z = Math.PI / 2
  }
  box(g, [0.74, 0.16, 0.67], [0, 0.47, 0], fabric, 0.075)
  const back = group(g, [0, 0.79, 0.314])
  back.rotation.x = 0.18
  box(back, [0.75, 0.72, 0.14], [0, 0, 0], fabric, 0.067)
  box(back, [0.72, 0.31, 0.034], [0, -0.163, 0.07], 0x945e41, 0.016)
  for (const side of [-1, 1]) {
    const x = side * 0.372
    rod(g, [x, 0.439, -0.16], [x, 0.675, -0.2], 0.024, feet)
    rod(g, [x, 0.449, 0.24], [x, 0.675, 0.18], 0.024, feet)
    box(g, [0.088, 0.057, 0.5], [x, 0.681, 0.0], fabric, 0.026)
  }
}

export function desk(root: THREE.Group) {
  const table = group(root, [-1.68, 0.8, -0.74], 0.47)
  const steel = material(0x28282f, 0.38, 0.36)
  const brass = material(0xd39b5c, 0.28, 0.55)
  const silver = material(0x969ba7, 0.31, 0.4)
  const walnut = material(0xa36b46, 0.63)
  shadow(table, [0, -0.796, 0], 3.46, 1.97, 0.64)
  box(table, [2.28, 0.09, 1.14], [0, -0.045, 0], walnut, 0.023)
  box(table, [2.2, 0.039, 1.057], [0, -0.109, 0], steel, 0.015)
  for (const side of [-1, 1]) {
    const x = side * 0.95
    for (const z of [-1, 1]) {
      box(table, [0.077, 0.692, 0.119], [x, -0.453, z * 0.341], steel, 0.016).rotation.x = -z * 0.19
    }
    box(table, [0.081, 0.053, 0.92], [x, -0.77, 0], steel, 0.014)
    shadow(table, [x, -0.794, 0], 0.34, 1.5, 0.9)
  }
  chair(table)
  box(table, [1.54, 0.011, 0.92], [0.013, 0.006, 0.012], 0x314047, 0.005)
  const laptop = group(table, [-0.122, 0.012, 0.008])
  shadow(table, [-0.12, 0.013, 0.04], 1.67, 1.02, 0.87)
  box(laptop, [1.069, 0.036, 0.686], [0, 0.019, 0.035], silver, 0.017)
  box(laptop, [0.92, 0.006, 0.326], [0, 0.039, -0.066], steel, 0.003)
  // Thin silver cuts delineate keys without a separate mesh per key.
  for (let i = 1; i < 14; i++)
    box(laptop, [0.006, 0.003, 0.325], [-0.46 + (0.92 * i) / 14, 0.043, -0.066], silver)
  for (let i = 1; i < 5; i++) box(laptop, [0.92, 0.003, 0.006], [0, 0.043, -0.229 + 0.065 * i], silver)
  box(laptop, [0.427, 0.004, 0.212], [0, 0.038, 0.235], 0x727682, 0.002)
  const lid = group(laptop, [0, 0.036, -0.3])
  box(lid, [1.07, 0.665, 0.038], [0, 0.332, 0], silver, 0.017)
  box(lid, [1.056, 0.65, 0.01], [0, 0.332, 0.018], 0x11121d, 0.004)
  const listings = display(lid, [1.015, 0.596, 0], [0, 0.341, 0.024], false)
  const jobsGlow = glow(lid, [0, 0.25, 0.12], 0xffbc7e, 1.54, 0.14)

  // Folding brass task lamp, ceramic cup and a potted succulent.
  const lamp = group(table, [-0.962, 0, -0.345])
  cylinder(lamp, 0.15, 0.16, 0.038, [0, 0.021, 0], steel)
  rod(lamp, [0, 0.036, 0], [-0.153, 0.51, 0.01], 0.023, brass)
  rod(lamp, [-0.153, 0.51, 0.01], [0.075, 0.805, 0.117], 0.022, brass)
  sphere(lamp, [0.051, 0.051, 0.051], [-0.153, 0.51, 0.01], steel)
  const head = group(lamp, [0.075, 0.784, 0.117])
  head.rotation.z = 0.31
  cylinder(head, 0.064, 0.177, 0.185, [0, -0.084, 0], steel)
  cylinder(head, 0.18, 0.18, 0.022, [0, -0.176, 0], brass)
  cylinder(head, 0.165, 0.165, 0.017, [0, -0.19, 0], new THREE.MeshBasicMaterial({ color: 0xffedb2 }))
  glow(head, [0, -0.207, 0.04], 0xffb666, 0.92, 0.53)
  const cup = group(table, [0.672, 0.013, 0.298])
  shadow(cup, [0, 0.001, 0], 0.44, 0.42, 0.84)
  cylinder(cup, 0.097, 0.08, 0.18, [0, 0.09, 0], 0xffecd0)
  cylinder(cup, 0.083, 0.083, 0.002, [0, 0.181, 0], 0x351e17)
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.015, 7, 22), material(0xffecd0))
  handle.position.set(0.098, 0.096, 0)
  cup.add(handle)
  const pot = group(table, [0.88, 0, -0.32])
  cylinder(pot, 0.148, 0.122, 0.211, [0, 0.106, 0], 0xe5cca3)
  cylinder(pot, 0.135, 0.135, 0.004, [0, 0.212, 0], 0x443428)
  shadow(pot, [0, 0.004, 0], 0.57, 0.56)
  for (let i = 0; i < 12; i++) {
    const stem = group(pot, [0, 0.217, 0], i * 2.4)
    const tilt = 0.31 + i * 0.08
    const leaf = sphere(
      stem,
      [0.058, 0.213, 0.028],
      [0, 0.15 * Math.cos(tilt), 0.15 * Math.sin(tilt)],
      i % 2 ? 0x548563 : 0x337164,
    )
    leaf.rotation.x = tilt
  }

  const stand = group(root, [-1.57, 0, 1.63], 0.59)
  shadow(stand, [0, 0.012, 0], 1.67, 1.54, 0.83)
  cylinder(stand, 0.366, 0.366, 0.77, [0, 0.402, 0], walnut, 48)
  for (let i = 0; i < 40; i++) {
    const a = (i * Math.PI) / 20
    cylinder(stand, 0.025, 0.025, 0.727, [Math.sin(a) * 0.363, 0.408, Math.cos(a) * 0.363], walnut, 8)
  }
  for (const y of [0.038, 0.779]) cylinder(stand, 0.387, 0.387, 0.051, [0, y, 0], steel, 48)
  cylinder(stand, 0.396, 0.396, 0.013, [0, 0.798, 0], brass, 48)
  cylinder(stand, 0.402, 0.402, 0.04, [0, 0.824, 0], steel, 48)
  cylinder(stand, 0.249, 0.252, 0.045, [0, 0.866, 0], silver)
  const phone = group(stand, [0, 0.888, 0.055])
  box(phone, [0.371, 0.691, 0.054], [0, 0.342, 0], silver, 0.025)
  box(phone, [0.357, 0.684, 0.022], [0, 0.342, 0.021], 0x0b101f, 0.01)
  const messages = display(phone, [0.336, 0.656, 0], [0, 0.342, 0.033], true)
  box(phone, [0.104, 0.023, 0.005], [0, 0.644, 0.034], 0x081424, 0.002)
  const blue = glow(phone, [0, 0.312, -0.118], 0x209fff, 1.49, 0.4)

  function update(t: number, telegram: number, jobs: number) {
    lid.rotation.x = -0.223 - jobs * 0.109
    phone.rotation.x = -0.186 - 0.076 * telegram
    jobsGlow.material.opacity = 0.07 + jobs * 0.15
    blue.material.opacity = 0.25 + telegram * (0.27 + 0.054 * Math.sin(t * 3.9))
    messages(telegram)
    listings(jobs)
  }
  update(0, 0, 0)
  return { phone, laptop, update }
}
