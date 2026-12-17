import * as T from 'three'
import { sculptures } from '../day/sculptures'
import { emblem } from './emblem'
import { glow } from './kit'

const tones = [0x67d7ff, 0xffc373, 0x56ffd4, 0xc2a3ff, 0xffce3c]

// The particles occupy a real volume above the selected surface. The same
// cloud travels between anchors and resolves into an object at the destination.
export function beacon(scene: T.Scene, anchors: T.Vector3[], orb: T.Vector3) {
  const core = glow(scene, orb.toArray(), 0x93faff, 0.29)
  // Slow, out-of-phase pulses make the links legible in the overview.
  const paths = anchors.map((anchor, i) => {
    const mid = orb.clone().lerp(anchor, 0.5)
    mid.y += 0.59
    const curve = new T.QuadraticBezierCurve3(orb, mid, anchor)
    const samples = curve.getPoints(104)
    // Leave the centre of the translucent mark clear where all five lines meet.
    const geo = new T.BufferGeometry().setFromPoints(samples)
    const fade = samples.flatMap((p) => {
      const value = T.MathUtils.smoothstep(p.distanceTo(orb), 0.25, 0.66)
      return [value, value, value]
    })
    geo.setAttribute('color', new T.Float32BufferAttribute(fade, 3))
    const line = new T.Line(
      geo,
      new T.LineBasicMaterial({
        color: tones[i]!,
        vertexColors: true,
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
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
    mark: { value: 1 },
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
      ${emblem}
      uniform float t, morph, pixels, trailLength, mark;
      uniform vec3 colour;
      uniform vec3 direction;
      varying vec3 tint;
      varying float brightness;
      void main(){
        vec3 id=position;
        tint=colour;
        float a=id.x*tau+t*.85;
        float b=id.y*tau;
        float r=.175+.057*cos(a*3.+t+b);
        vec3 orb=vec3(cos(a)*r,.1*sin(a*2.+b)+.085*cos(a*2.-t),sin(a)*r);
        float light=0.,hue;
        vec3 art=vec3(0.);
        if(morph>0.) art=fold(id,sin(t*1.7)*.21,chapter,light,hue);
        art*=vec3(.0024,-.0024,-.0024);
        vec3 pos=mix(orb,art,morph);
        float ink=0.;
        if(mark>0.){
          vec3 shade;
          vec3 silk=emblemPoint(id,t,shade,ink);
          pos=mix(pos,silk,mark);
          tint=mix(colour,shade,mark);
        }
        float tail=trailLength*pow(id.z,4.);
        pos*=1.-.9*trailLength;
        pos-=direction*tail;
        pos.y+=sin(t*2.+id.z*morph)*.025+.08*sin(tail*4.);
        vec4 mv=modelViewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(pixels*(.68+id.z),1.15,4.2);
        gl_PointSize=mix(gl_PointSize,clamp(pixels*3.8,2.,5.),mark);
        // Conserve brightness as the point size changes on mobile and high-DPI screens.
        float coverage = pixels/gl_PointSize;
        brightness=mix(mix(.042,.82*light,morph),ink*coverage*coverage*3.9,mark)+.22*trailLength;
      }`,
    fragmentShader: `
      varying vec3 tint;
      varying float brightness;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(tint,brightness*(1.-smoothstep(.08,.5,d)));
      }`,
  })
  const points = new T.Points(geo, mat)
  points.frustumCulled = false
  scene.add(points)
  const shade = glow(scene, [0, 0, 0], 0x020812, 2.36)
  shade.material.blending = T.NormalBlending
  shade.renderOrder = -2
  const halo = glow(scene, [0, 0, 0], 0xaaceff, 1.44, 0.5)
  const orientation = new T.Quaternion()
  const tilt = new T.Euler(0, 0, 0, 'YXZ')
  const inverse = new T.Quaternion()
  const white = new T.Color(0xb9f7ff)
  const palette = tones.map((n) => new T.Color(n))
  let target = -1,
    departing = 0,
    startMark = 1,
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
      startMark = uniforms.mark.value
      startColour.copy(uniforms.colour.value)
    }
    const weight = Math.sin(progress * Math.PI)
    // Let the travelling particles take over before the camera reaches the desk.
    const mark =
      chapter < 0
        ? T.MathUtils.lerp(startMark, 1, T.MathUtils.smoothstep(progress, 0.55, 1))
        : startMark * (1 - T.MathUtils.smoothstep(progress, 0, 0.36))
    for (const [i, { curve, line, pulse, dot }] of paths.entries()) {
      line.visible = pulse.visible = dot.visible = mark > 0
      if (mark > 0) {
        const travel = (time * 0.39 + i * 0.28) % 1
        line.material.opacity = 0.32 * mark
        curve.getPoint(travel, pulse.position)
        dot.position.copy(pulse.position)
        pulse.material.opacity = dot.material.opacity = mark * Math.sin(travel * Math.PI)
      }
    }
    core.visible = mark > 0
    core.position.copy(at)
    core.position.y += Math.sin(time * 2) * 0.025
    core.material.opacity = mark * (0.67 + 0.14 * Math.cos(time * 1.45))
    uniforms.mark.value = mark
    points.position.copy(at)
    points.rotation.set(-elevation * 0.78, azimuth, 0, 'YXZ')
    if (mark > 0) {
      tilt.set(
        -0.28 + 0.21 * Math.sin(time * 0.67),
        0.36 + 0.34 * Math.cos(time * 0.63),
        0.08 * Math.sin(time * 0.82),
      )
      points.quaternion.slerp(orientation.setFromEuler(tilt), mark)
    }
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
    shade.material.opacity = 0.16 + 0.64 * uniforms.morph.value + mark * 0.16
    uniforms.pixels.value = pixels
    uniforms.trailLength.value = weight
    uniforms.direction.value
      .copy(to)
      .sub(from)
      .multiplyScalar(0.45)
      .applyQuaternion(inverse.copy(points.quaternion).invert())
    return uniforms.colour.value
  }
}
