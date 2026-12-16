import * as T from 'three'
import { sculptures } from '../day/sculptures'
import { glow } from './kit'

const tones = [0x67d7ff, 0xffc373, 0x56ffd4, 0xc2a3ff, 0xffce3c]

// The particles occupy a real volume above the selected surface. The same
// cloud travels between anchors and resolves into an object at the destination.
export function beacon(scene: T.Scene, anchors: T.Vector3[], orb: T.Vector3) {
  // Slow, out-of-phase pulses make the links legible in the overview.
  const paths = anchors.map((anchor, i) => {
    const mid = orb.clone().lerp(anchor, 0.5)
    mid.y += 0.59
    const curve = new T.QuadraticBezierCurve3(orb, mid, anchor)
    const geo = new T.BufferGeometry().setFromPoints(curve.getPoints(104))
    const line = new T.Line(
      geo,
      new T.LineBasicMaterial({ color: tones[i]!, transparent: true, depthWrite: false }),
    )
    scene.add(line)
    const pulse = glow(scene, orb.toArray(), tones[i]!, 0.24)
    const dot = glow(scene, orb.toArray(), 0xffffff, 0.084)
    return { curve, line, pulse, dot }
  })

  const geo = new T.BufferGeometry()
  const ids = new Float32Array(11800 * 3)
  let seed = 992
  for (let i = 0; i < ids.length; i++) ids[i] = (seed = Math.imul(seed, 16807) >>> 0) / 4294967296
  geo.setAttribute('position', new T.BufferAttribute(ids, 3))
  const uniforms = {
    chapter: { value: 0 },
    t: { value: 0 },
    colour: { value: new T.Color() },
    morph: { value: 0 },
    pixels: { value: 1 },
    trailLength: { value: 0 },
    direction: { value: new T.Vector3() },
  }
  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      ${sculptures}
      uniform float t, morph, pixels, trailLength;
      uniform vec3 direction;
      varying float brightness;
      void main(){
        vec3 id=position;
        float a=id.x*tau+t*.85;
        float b=id.y*tau;
        float r=.175+.057*cos(a*3.+t+b);
        vec3 orb=vec3(cos(a)*r,.1*sin(a*2.+b)+.085*cos(a*2.-t),sin(a)*r);
        float light,hue;
        vec3 art=fold(id,sin(t*1.7)*.21,chapter,light,hue);
        art*=vec3(.0024,-.0024,-.0024);
        vec3 pos=mix(orb,art,morph);
        float tail=trailLength*pow(id.z,4.);
        pos*=1.-.9*trailLength;
        pos-=direction*tail;
        pos.y+=sin(t*2.+id.z)*.025+.08*sin(tail*4.);
        vec4 mv=modelViewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(pixels*(.68+id.z),1.15,4.2);
        brightness=mix(.042,.82*light,morph)+.22*trailLength;
      }`,
    fragmentShader: `
      uniform vec3 colour;
      varying float brightness;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(colour,brightness*(1.-smoothstep(.08,.5,d)));
      }`,
  })
  const points = new T.Points(geo, mat)
  points.frustumCulled = false
  scene.add(points)
  const shade = glow(scene, [0, 0, 0], 0x020812, 2.36)
  shade.material.blending = T.NormalBlending
  shade.renderOrder = -2
  const halo = glow(scene, [0, 0, 0], 0xaaceff, 1.44, 0.5)
  const offset = new T.Vector3()
  const white = new T.Color(0xb9f7ff)
  const palette = tones.map((n) => new T.Color(n))
  let target = -1,
    departing = 0,
    startMorph = 0
  const startColour = white.clone()
  return (
    time: number,
    at: T.Vector3,
    from: T.Vector3,
    to: T.Vector3,
    chapter: number,
    progress: number,
    pixels: number,
    azimuth: number,
    elevation: number,
  ) => {
    if (chapter !== target) {
      target = chapter
      departing = uniforms.chapter.value
      startMorph = uniforms.morph.value
      startColour.copy(uniforms.colour.value)
    }
    const weight = Math.sin(progress * Math.PI)
    const overview = chapter < 0 ? progress : 0
    for (const [i, { curve, line, pulse, dot }] of paths.entries()) {
      line.visible = pulse.visible = dot.visible = overview > 0
      if (overview > 0) {
        const travel = (time * 0.39 + i * 0.28) % 1
        line.material.opacity = 0.39 * overview
        curve.getPoint(travel, pulse.position)
        dot.position.copy(pulse.position)
        pulse.material.opacity = dot.material.opacity = overview * Math.sin(travel * Math.PI)
      }
    }
    points.position.copy(at)
    points.rotation.set(-elevation * 0.78, azimuth, 0, 'YXZ')
    shade.position.copy(points.position)

    halo.position.copy(points.position)
    halo.material.opacity = 0.17 + weight * 0.6
    // Collapse the previous hologram into the travelling light before
    // changing its shape, including when the flight is interrupted.
    uniforms.chapter.value = progress < 0.4 ? departing : Math.max(chapter, 0)
    uniforms.colour.value.lerpColors(startColour, palette[chapter] ?? white, progress)
    halo.material.color.copy(uniforms.colour.value)
    uniforms.t.value = time
    uniforms.morph.value =
      startMorph * (1 - T.MathUtils.smoothstep(progress, 0, 0.33)) +
      (chapter < 0 ? 0 : T.MathUtils.smoothstep(progress, 0.43, 0.98))
    shade.material.opacity = 0.16 + 0.64 * uniforms.morph.value
    uniforms.pixels.value = pixels
    uniforms.trailLength.value = weight
    uniforms.direction.value
      .copy(to)
      .sub(from)
      .multiplyScalar(0.45)
      .applyAxisAngle(offset.set(0, 1, 0), -azimuth)
    return uniforms.colour.value
  }
}
