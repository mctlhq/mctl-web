import * as T from 'three'
import { architecture } from './architecture'
import { desk } from './desk'
import { lounge } from './lounge'
import { reading } from './reading'
import { batch, dispose } from './kit'
import { beacon } from './beacon'
import { groceries } from './groceries'
import { dissolve } from './dissolve'

const anchors = [
  new T.Vector3(-1.57, 1.24, 1.61),
  new T.Vector3(-1.92, 1.16, -1),
  new T.Vector3(1.22, 0.99, 1.37),
  new T.Vector3(2.82, 1.7, -0.52),
  new T.Vector3(-0.19, 0.51, 2.22),
]
const sculptures = anchors.map((v, i) =>
  v.clone().add(new T.Vector3(0, [0.81, 0.85, 0.89, 0.86, 1.085][i]!, 0)),
)
const centre = new T.Vector3(0, 1.46, 0.04)
const orb = new T.Vector3(0.55, 1.92, 0.08)
const destinations = anchors.map((p, i) => p.clone().lerp(sculptures[i]!, 0.35))
const views = [
  { az: 0.86, el: 0.32, span: 2.63 },
  { az: 0.55, el: 0.36, span: 2.79 },
  { az: 0.6, el: 0.395, span: 2.48 },
  { az: 0.86, el: 0.3, span: 3.31 },
  { az: 0.65, el: 0.32, span: 2.82 },
]
const wide = { az: 0.63, el: 0.49, span: 8.95 }
const { lerp, smoothstep } = T.MathUtils
const flightSeconds = { approach: 1.34, transfer: 1.72, return: 1.18 }
type State = {
  selected: number
  scrub?: number
  compact: boolean
  reduced: boolean
  paused: boolean
}
export function studio(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setClearColor(0x000000, 0)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 70)
  const root = new T.Group()
  scene.add(root)
  const daylight = architecture(root)
  const work = desk(root)
  lounge(root)
  const nook = reading(root)
  const objects = [work.phone, work.laptop, nook.tablet, nook.lamp, groceries(root)]
  for (const g of objects) g.userData.live = true
  batch(root)
  const mist = dissolve(scene, root, objects)
  const agent = beacon(scene, anchors, orb)
  const sky = new T.HemisphereLight(0xbdd3ff, 0xd99e96, 1.32)
  const sun = new T.DirectionalLight(0xffe4c3, 2.05)
  sun.position.set(3.8, 7, -4.2)
  sun.castShadow = true
  sun.shadow.mapSize.set(1536, 1536)
  Object.assign(sun.shadow.camera, { left: -5, right: 5, bottom: -5, top: 5, near: 0.1, far: 21 })
  sun.shadow.normalBias = 0.009
  sun.shadow.bias = -0.00032
  const rim = new T.DirectionalLight(0x92b1ff, 0.64)
  rim.position.set(-2, 3, 6)
  const deskLight = new T.PointLight(0xffbb75, 1.85, 3.3, 1.83)
  deskLight.position.set(-2.49, 1.78, -0.58)
  const shelfLight = new T.PointLight(0xffbd7b, 1.2, 3.5, 1.5)
  shelfLight.position.set(-2.85, 2.45, 0.72)
  const key = new T.DirectionalLight(0xfff5e7, 0)
  key.position.set(2, 3, 4)
  scene.add(sky, sun, rim, deskLight, shelfLight, key)

  const ray = new T.Raycaster()
  const ndc = new T.Vector2()
  function pick(x: number, y: number) {
    ndc.set(2 * x - 1, 1 - 2 * y)
    ray.setFromCamera(ndc, camera)
    const hit = ray
      .intersectObjects(objects, true)
      .find((h) => h.object instanceof T.Mesh && h.object.visible)
    if (!hit) return -1
    let node = hit.object
    while (node.parent && !node.userData.live) node = node.parent
    return objects.indexOf(node as T.Group)
  }
  let width = 1,
    height = 1,
    ratio = 1
  function resize() {
    width = Math.max(1, canvas.clientWidth)
    height = Math.max(1, canvas.clientHeight)
    ratio = Math.min(window.devicePixelRatio, 2, 2060 / width)
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
  }
  resize()
  const from = { ...wide },
    current = { ...wide }
  const currentTarget = centre.clone(),
    startTarget = centre.clone()
  const particle = orb.clone(),
    source = orb.clone()
  const pins = anchors.map((p) => p.clone())
  const levels = anchors.map(() => 0)
  let clock = 0,
    selected = -1,
    transition = 1,
    orbitX = 0,
    orbitY = 0,
    day = 0,
    startDay = 0
  let duration = flightSeconds.approach,
    crossing = false
  function draw(dt: number, state: State, dragX: number, dragY: number, dragging: boolean) {
    const { reduced, compact } = state
    if (!reduced && !state.paused) clock += dt
    if (state.selected !== selected) {
      crossing = selected >= 0 && state.selected >= 0 && current.span < 5
      mist.start()
      selected = state.selected
      Object.assign(from, current)
      startTarget.copy(currentTarget)
      source.copy(particle)
      startDay = day
      transition = 0
      duration =
        selected < 0 ? flightSeconds.return : crossing ? flightSeconds.transfer : flightSeconds.approach
    }
    transition = reduced ? 1 : Math.min(1, transition + dt / duration)
    // Accelerate early and ease through the landing. Interpolate the zoom
    // ratio so the apparent speed stays consistent across object sizes.
    const t = transition
    const f = smoothstep(t + (crossing ? 0.08 : 0.26) * t * (1 - t), 0, 1)
    const swing = Math.sin(t * Math.PI) ** 2
    const view = views[selected] ?? wide
    current.az = lerp(from.az, view.az, f) + 0.055 * swing
    current.el = lerp(from.el, view.el, f) + 0.05 * swing
    current.span = from.span * (view.span / from.span) ** f * (crossing ? 2.18 ** swing : 1)
    currentTarget.lerpVectors(startTarget, destinations[selected] ?? centre, f)
    day = state.scrub ?? lerp(startDay, Math.max(0, selected), f)
    daylight(day)
    key.intensity = 1.36 * smoothstep(day, 3, 4)
    const night = smoothstep(day, 2, 3)
    sun.intensity = 1.86 - 1.72 * night + 0.35 * Math.sin(day * Math.PI)
    sky.intensity = 1.02 - 0.54 * night
    rim.intensity = 0.61 - 0.28 * night
    for (let i = 0; i < levels.length; i++)
      levels[i] = lerp(levels[i]!, selected === i ? 1 : 0, reduced ? 1 : 1 - Math.exp(-dt * 4.7))
    work.update(clock, levels[0]!, levels[1]!)
    nook.update(clock, levels[2]!, levels[3]!)
    const speed = dragging || reduced ? 1 : 1 - Math.exp(-dt * 6)
    orbitX = lerp(orbitX, dragX, speed)
    orbitY = lerp(orbitY, dragY, speed)
    const az = T.MathUtils.clamp(
      current.az + orbitX + (reduced ? 0 : Math.sin(clock * 0.49) * 0.021),
      0.14,
      1.37,
    )
    const el = T.MathUtils.clamp(current.el + orbitY, 0.19, 1.18)
    const scale = Math.min(
      (width * (compact ? 0.95 : 0.55)) / current.span,
      (height * (compact ? 0.83 : 0.88)) / (current.span * 0.808),
    )
    const cx = compact ? 0.5 : 0.69
    const cy = compact ? 0.575 : 0.535
    camera.left = (-cx * width) / scale
    camera.right = ((1 - cx) * width) / scale
    camera.top = (cy * height) / scale
    camera.bottom = (-(1 - cy) * height) / scale
    camera.position
      .set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el))
      .multiplyScalar(17)
      .add(currentTarget)
    camera.lookAt(currentTarget)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    const end = sculptures[selected] ?? orb
    particle.lerpVectors(source, end, f)
    particle.y += 0.42 * Math.sin(f * Math.PI)
    const accent = agent(clock, particle, source, end, selected, f, Math.min(2, scale / 175) * ratio, az, el)
    // The room reforms briefly between subjects. Overlap the waves to avoid
    // a stop at the midpoint, and let the dust settle before the camera does.
    const exit = selected < 0 ? smoothstep(t, 0, 0.89) : crossing ? 0.91 * smoothstep(t, 0, 0.48) : 0
    const enter = selected < 0 ? 0 : crossing ? smoothstep(t, 0.4, 0.95) : smoothstep(t, 0.02, 0.86)
    mist.update(selected, exit, enter, clock, ratio * Math.min(1.17, scale / 133 + 0.43), accent)
    renderer.render(scene, camera)
    if (selected >= 0 || transition < 0.94) return
    for (const [i, p] of pins.entries()) p.copy(anchors[i]!).project(camera)
    return pins
  }
  return {
    draw,
    resize,
    pick,
    dispose() {
      dispose(scene)
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}
