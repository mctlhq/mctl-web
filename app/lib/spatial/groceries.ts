import * as T from 'three'
import { batch, box, material, rod, shadow, sphere, type P } from './kit'

const { sin, cos, PI } = Math

// Print the rounded wordmark and pin directly on the paper, in the same UVs as the folds.
function print() {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 512
  const ctx = canvas.getContext('2d')!
  const paper = ctx.createLinearGradient(0, 0, 0, 512)
  paper.addColorStop(0, '#ffdf66')
  paper.addColorStop(0.06, '#ffca23')
  paper.addColorStop(0.84, '#ffca23')
  paper.addColorStop(1, '#e8a32a')
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, 640, 512)
  ctx.fillStyle = '#ffde62'
  ctx.fillRect(0, 26, 640, 3)
  ctx.fillRect(0, 474, 640, 2)
  ctx.strokeStyle = ctx.fillStyle = '#008d75'
  ctx.lineWidth = 23
  ctx.lineJoin = ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(151, 278, 58, -0.26 * PI, 0.17 * PI, true)
  ctx.lineTo(201, 278)
  ctx.lineTo(162, 278)
  ctx.moveTo(240, 216)
  ctx.lineTo(240, 326)
  ctx.moveTo(372, 252)
  ctx.lineTo(406, 326)
  ctx.lineTo(439, 252)
  ctx.stroke()
  for (const x of [313, 500]) {
    ctx.beginPath()
    ctx.arc(x, 289, 39, 0, PI * 2)
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.arc(500, 181, 32, PI * 0.8, PI * 0.2)
  ctx.lineTo(500, 230)
  ctx.closePath()
  ctx.moveTo(513, 181)
  ctx.arc(500, 181, 13, 0, PI * 2)
  ctx.fill('evenodd')
  const ink = new T.CanvasTexture(canvas)
  ink.colorSpace = T.SRGBColorSpace
  ink.anisotropy = 4
  const printed = material(0xffffff, 0.93, 0, 0x897e64)
  printed.map = printed.emissiveMap = ink
  printed.side = T.DoubleSide
  return printed
}

function paperBag(bag: T.Group) {
  const label = print()
  const yellow = material(0xffbf22, 0.93, 0, 0x794907)
  yellow.side = T.DoubleSide
  box(bag, [0.71, 0.02, 0.44], [0, 0.013, 0], yellow, 0.009)
  const cord = material(0xffedb2, 0.83, 0)
  for (const sign of [-1, 1]) {
    // Narrow gussets fold in at the open ends, the printed panel bows out slightly.
    for (const front of [true, false]) {
      const panel = new T.PlaneGeometry(1, 1, front ? 12 : 2, 5)
      const pos = panel.attributes.position!
      for (let i = 0; i < pos.count; i++) {
        const u = pos.getX(i) * 2
        const v = pos.getY(i) + 0.5
        const w = 0.355 + 0.025 * v
        const d = 0.22 + 0.022 * v
        const x = front ? w * u : w - 0.074 * v * v * (1 - Math.abs(u))
        const z = front ? d + 0.012 * (1 - u * u) * sin(PI * v) : -d * u
        pos.setXYZ(i, x * sign, 0.011 + v * (0.582 - 0.009 * (1 - u * u)), z * sign)
      }
      panel.computeVertexNormals()
      const sheet = new T.Mesh(panel, front ? label : yellow)
      sheet.castShadow = sheet.receiveShadow = true
      bag.add(sheet)
    }
    const loop = new T.CatmullRomCurve3(
      [
        [-0.164, 0.555, 0.23],
        [-0.159, 0.672, 0.253],
        [-0.1, 0.758, 0.27],
        [0, 0.784, 0.272],
        [0.1, 0.761, 0.27],
        [0.159, 0.682, 0.253],
        [0.164, 0.555, 0.23],
      ].map(([x, y, z]) => new T.Vector3(x, y, z! * sign)),
    )
    const handle = new T.Mesh(new T.TubeGeometry(loop, 28, 0.012, 7), cord)
    handle.castShadow = true
    bag.add(handle)
  }
}

function produce(bag: T.Group) {
  const crust = new T.Mesh(new T.CapsuleGeometry(0.085, 0.55, 6, 18), material(0xd87929, 0.82, 0))
  crust.position.set(-0.265, 0.702, -0.077)
  crust.rotation.z = 0.34
  crust.castShadow = crust.receiveShadow = true
  bag.add(crust)
  for (let i = 0; i < 4; i++) {
    const cut = sphere(crust, [0.072, 0.02, 0.028], [0, 0.257 - i * 0.103, 0.068], 0xffd58a)
    cut.rotation.z = -0.64
  }

  const scarlet = material(0xed361d, 0.39, 0)
  for (const [x, y, z] of [
    [-0.15, 0.601, 0.096],
    [0.068, 0.573, 0.104],
  ] as const) {
    const tomato = sphere(bag, [0.113, 0.096, 0.112], [x, y, z], scarlet)
    tomato.rotation.x = 0.28
    for (let j = 0; j < 5; j++) {
      const a = j * PI * 0.4
      const tip: P = [0.061 * sin(a), 0.087, 0.061 * cos(a)]
      rod(tomato, [0, 0.104, 0], tip, 0.007, 0x448231)
    }
    rod(tomato, [0, 0.094, 0], [0.012, 0.131, -0.015], 0.009, 0x3f732a)
  }

  const leaves = [0x92ca40, 0x388c42, 0x65b939, 0xb2d842].map((c) => {
    const green = material(c, 0.78, 0)
    green.side = T.DoubleSide
    return green
  })
  for (let j = 0; j < 11; j++) {
    const a = j * 2.4
    const leaf = new T.PlaneGeometry(1, 1, 6, 12)
    const pos = leaf.attributes.position!
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) * 2
      const t = pos.getY(i) + 0.5
      const w = 0.112 * u * Math.pow(sin(PI * t * t), 0.44)
      const r = (0.236 - 0.019 * j) * t * t + 0.02 * u * u + 0.011 * sin(31 * t + u) * u * u
      const h = 0.456 + t * (0.296 + 0.019 * j) + 0.062 * sin(PI * t)
      pos.setXYZ(i, 0.2 + r * cos(a) + w * sin(a), h, -0.064 + r * sin(a) - w * cos(a))
    }
    leaf.computeVertexNormals()
    const mesh = new T.Mesh(leaf, leaves[j % leaves.length]!)
    mesh.castShadow = mesh.receiveShadow = true
    bag.add(mesh)
  }
}

export function groceries(root: T.Group): T.Group {
  const bag = new T.Group()
  paperBag(bag)
  produce(bag)
  batch(bag)
  shadow(bag, [0, 0.017, 0], 1.5, 1.05, 0.86)
  bag.position.set(-0.19, 0, 2.22)
  bag.rotation.y = 0.35
  root.add(bag)
  return bag
}
