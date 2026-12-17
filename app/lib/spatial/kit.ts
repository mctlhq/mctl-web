import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export type P = [number, number, number]
export type Finish = T.Material | T.ColorRepresentation

export function material(
  color: T.ColorRepresentation,
  roughness = 0.66,
  metalness = 0.06,
  emissive?: T.ColorRepresentation,
) {
  return new T.MeshStandardMaterial({ color, roughness, metalness, emissive: emissive ?? 0 })
}

function solid(parent: T.Object3D, geo: T.BufferGeometry, at: P, finish: Finish) {
  const mesh = new T.Mesh(geo, finish instanceof T.Material ? finish : material(finish))
  mesh.position.set(...at)
  mesh.castShadow = mesh.receiveShadow = !mesh.material.transparent
  parent.add(mesh)
  return mesh
}

export function box(parent: T.Object3D, size: P, at: P, finish: Finish, bevel = 0) {
  return solid(
    parent,
    bevel
      ? new RoundedBoxGeometry(...size, 2, Math.min(bevel, Math.min(...size) * 0.499))
      : new T.BoxGeometry(...size),
    at,
    finish,
  )
}
export function cylinder(
  parent: T.Object3D,
  topRadius: number,
  bottomRadius: number,
  height: number,
  at: P,
  finish: Finish,
  segments = 32,
) {
  return solid(parent, new T.CylinderGeometry(topRadius, bottomRadius, height, segments), at, finish)
}
export function sphere(parent: T.Object3D, radii: P, at: P, finish: Finish) {
  return solid(parent, new T.SphereGeometry(1, 20, 12).scale(...radii), at, finish)
}
export function rod(parent: T.Object3D, from: P, to: P, radius: number, finish: Finish) {
  const start = new T.Vector3(...from),
    delta = new T.Vector3(...to).sub(start)
  const mesh = cylinder(
    parent,
    radius,
    radius,
    delta.length(),
    start.addScaledVector(delta, 0.5).toArray(),
    finish,
    12,
  )
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize())
  return mesh
}

// A shared, feathered falloff for contact shadows and luminous halos.
let soft: T.CanvasTexture | undefined
function falloff() {
  if (!soft) {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const ctx = c.getContext('2d')!
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    for (const [r, alpha] of [
      [0, 1],
      [0.16, 0.88],
      [0.4, 0.5],
      [0.7, 0.12],
      [1, 0],
    ] as const) {
      gradient.addColorStop(r, 'rgba(255,255,255,' + alpha + ')')
    }
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 128, 128)
    soft = new T.CanvasTexture(c)
  }
  return soft
}
export function shadow(parent: T.Object3D, at: P, width: number, depth: number, opacity = 0.55) {
  const mesh = solid(
    parent,
    new T.PlaneGeometry(width, depth),
    at,
    new T.MeshBasicMaterial({
      color: 0x060512,
      transparent: true,
      depthWrite: false,
      map: falloff(),
      opacity,
    }),
  )
  mesh.rotation.x = -Math.PI / 2
  return mesh
}
export function glow(
  parent: T.Object3D,
  at: P,
  color: T.ColorRepresentation,
  diameter: number,
  opacity = 0.5,
) {
  const sprite = new T.Sprite(
    new T.SpriteMaterial({
      color,
      map: falloff(),
      blending: T.AdditiveBlending,
      opacity,
      transparent: true,
      depthWrite: false,
    }),
  )
  sprite.position.set(...at)
  sprite.scale.setScalar(diameter)
  parent.add(sprite)
  return sprite
}

// Batch untextured scenery by finish. Keep dynamic parts, textures, glass and
// objects used for raycasting independent of the static room.
export function batch(root: T.Group) {
  root.updateMatrixWorld(true)
  const batches = new Map<string, T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[]>()
  root.traverse((obj) => {
    if (!(obj instanceof T.Mesh) || !(obj.material instanceof T.MeshStandardMaterial)) return
    for (let node: T.Object3D | null = obj; node; node = node.parent) if (node.userData.live) return
    const mat = obj.material
    if (
      mat.map ||
      mat.normalMap ||
      mat.emissiveMap ||
      mat.transparent ||
      mat.emissive.getHex() ||
      mat.vertexColors
    )
      return
    const key = [
      mat.roughness,
      mat.metalness,
      mat.side,
      mat.flatShading,
      obj.castShadow,
      obj.receiveShadow,
      !!obj.geometry.index,
      Object.keys(obj.geometry.attributes).sort().join(),
    ].join('/')
    if (!batches.has(key)) batches.set(key, [])
    batches.get(key)!.push(obj)
  })
  for (const group of batches.values()) {
    if (group.length < 3) continue
    const first = group[0]!
    const mat = first.material.clone()
    mat.color.set(0xffffff)
    mat.vertexColors = true
    const parts = group.map((mesh) => {
      const geo = mesh.geometry.clone().applyMatrix4(mesh.matrixWorld)
      const color = new Float32Array(geo.attributes.position!.count * 3)
      for (let j = 0; j < color.length; j += 3) mesh.material.color.toArray(color, j)
      geo.setAttribute('color', new T.BufferAttribute(color, 3))
      return geo
    })
    const geometry = mergeGeometries(parts)
    if (geometry) {
      const joined = new T.Mesh(geometry, mat)
      joined.castShadow = first.castShadow
      joined.receiveShadow = first.receiveShadow
      root.add(joined)
      for (const mesh of group) mesh.removeFromParent()
    }
  }
}
export function dispose(root: T.Object3D) {
  const textures = new Set<T.Texture>()
  const materials = new Set<T.Material>()
  const geometry = new Set<T.BufferGeometry>()
  root.traverse((obj) => {
    if (
      obj instanceof T.Mesh ||
      obj instanceof T.Sprite ||
      obj instanceof T.Points ||
      obj instanceof T.Line
    ) {
      geometry.add(obj.geometry)
      if (Array.isArray(obj.material)) obj.material.forEach((m: T.Material) => materials.add(m))
      else materials.add(obj.material)
    }
  })
  for (const mat of materials) {
    for (const value of Object.values(mat)) if (value instanceof T.Texture) textures.add(value)
    mat.dispose()
  }
  for (const geo of geometry) geo.dispose()
  for (const tex of textures) tex.dispose()
}
