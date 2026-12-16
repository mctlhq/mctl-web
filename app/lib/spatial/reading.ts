import * as T from 'three'
import { box, cylinder, glow, material, rod, shadow } from './kit'
import { lampBrightness, lampColors } from '../day/stories'

function practiceScreen(parent: T.Group) {
  const canvas = document.createElement('canvas')
  canvas.width = 960
  canvas.height = 660
  const ctx = canvas.getContext('2d')!
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const screen = new T.Mesh(
    new T.PlaneGeometry(1.088, 0.748),
    new T.MeshBasicMaterial({ map, alphaTest: 0.5, toneMapped: false }),
  )
  screen.position.z = 0.028
  parent.add(screen)
  const label = (text: string, x: number, y: number, size: number, color: string) => {
    ctx.fillStyle = color
    ctx.font = 'bold ' + size + 'px Arial, sans-serif'
    ctx.fillText(text, x, y)
  }
  const panel = (x: number, y: number, w: number, h: number, r: number, color: string) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, r)
    ctx.fill()
  }
  const ink = '#102d36'
  const mint = '#6bffce'
  const answers = ['Expand the context window', 'Call a weather API tool', 'Write a longer prompt']
  ctx.beginPath()
  ctx.roundRect(0, 0, 960, 660, 24)
  ctx.clip()
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, 960, 106)
  ctx.fillStyle = mint
  ctx.fill(new Path2D('M32 46 L74 27 L116 46 L74 65 Z M48 59 L74 71 L100 59 V76 Q74 94 48 76 Z'))
  label('Agentic AI Builder', 142, 69, 44, '#ffffff')
  label('PRACTICE', 747, 66, 34, mint)

  // Reveal the answer as the camera settles. Idle frames reuse the texture.
  let last = -1
  return (focus: number) => {
    const step = Math.round(12 * T.MathUtils.smoothstep(focus, 0.984, 0.998))
    if (step === last) return
    last = step
    ctx.fillStyle = '#edf7f5'
    ctx.fillRect(0, 106, 960, 554)
    label('How can an agent check live weather?', 38, 185, 45, ink)
    for (const [i, text] of answers.entries()) {
      const y = 224 + 121 * i
      panel(34, y, 892, 103, 22, '#dbe9ea')
      panel(36, y + 2, 888, 99, 20, '#ffffff')
      if (i === 1) {
        ctx.globalAlpha = step / 12
        panel(34, y, 892, 103, 22, mint)
        ctx.fillStyle = ink
        ctx.fill(new Path2D('M827 397 L837 387 L852 402 L882 370 L893 381 L852 424 Z'))
        ctx.globalAlpha = 1
      }
      panel(57, y + 21, 61, 61, 31, ink)
      label('ABC'[i]!, 74, y + 65, 37, '#ffffff')
      label(text, 147, y + 66, 40, ink)
    }
    if (step > 0) {
      ctx.globalAlpha = step / 12
      label('Correct! The tool retrieves current data.', 44, 630, 36, '#046956')
      ctx.globalAlpha = 1
    }
    map.needsUpdate = true
  }
}

function practiceTablet(table: T.Group) {
  const tablet = new T.Group()
  tablet.position.set(-0.13, 0.493, 0.034)
  tablet.rotation.y = 0.15
  table.add(tablet)
  const metal = material(0xbacac6, 0.26, 0.53)
  const hinge = material(0x394549, 0.38, 0.36)
  shadow(table, [-0.13, 0.002, 0.034], 1.46, 0.87, 0.86)
  box(tablet, [0.68, 0.034, 0.45], [0, 0.017, -0.04], metal, 0.015)
  box(tablet, [0.278, 0.455, 0.048], [0, 0.245, -0.12], metal, 0.015).rotation.x = 0.19
  rod(tablet, [-0.18, 0.465, -0.065], [0.18, 0.465, -0.065], 0.049, hinge)

  const display = new T.Group()
  display.position.y = 0.49
  display.rotation.x = -0.36
  tablet.add(display)
  // Compress the bevel in depth to keep the wider corner radius on the front.
  box(display, [1.178, 0.838, 0.12], [0, 0, 0], metal, 0.059).scale.z = 0.36
  box(display, [1.16, 0.82, 0.1], [0, 0, 0.02], 0x0b1420, 0.049).scale.z = 0.14
  cylinder(display, 0.009, 0.009, 0.003, [0, 0.392, 0.028], 0x314860).rotation.x = Math.PI / 2
  const draw = practiceScreen(display)
  const stylus = material(0xfff8ec, 0.34)
  rod(display, [-0.37, 0.437, 0], [0.34, 0.437, 0], 0.018, stylus)
  cylinder(display, 0.003, 0.018, 0.05, [0.365, 0.437, 0], stylus).rotation.z = -Math.PI / 2
  rod(display, [-0.33, 0.437, 0], [-0.32, 0.437, 0], 0.019, hinge)
  const aura = glow(display, [0, 0, -0.1], 0x66fbd4, 1.83)
  return { tablet, draw, aura }
}

export function reading(root: T.Group) {
  const table = new T.Group()
  root.add(table)
  table.position.set(1.32, 0, 1.28)
  table.rotation.y = 0.27
  shadow(table, [0, 0.023, 0], 2.68, 1.87, 0.78)
  const top = material(0xb4784e, 0.42)
  const edge = material(0x47291e, 0.59)
  for (const x of [-0.55, 0.52]) {
    cylinder(table, 0.18, 0.25, 0.39, [x, 0.21, 0], edge, 32)
    shadow(table, [x, 0.024, 0], 1.08, 0.96, 0.74)
  }
  cylinder(table, 0.69, 0.65, 0.092, [0, 0.445, 0], top, 64).scale.x = 1.52
  cylinder(table, 0.66, 0.65, 0.024, [0, 0.389, 0], edge, 64).scale.x = 1.52
  const { tablet, draw, aura } = practiceTablet(table)
  const lamp = new T.Group()
  lamp.position.set(2.82, 0, -0.52)
  root.add(lamp)
  const metal = material(0x433737, 0.29, 0.7)
  const gold = material(0xe2b483, 0.31, 0.55)
  shadow(lamp, [0, 0.012, 0], 1.38, 1.32, 0.8)
  cylinder(lamp, 0.316, 0.337, 0.066, [0, 0.04, 0], metal, 48)
  cylinder(lamp, 0.312, 0.312, 0.009, [0, 0.076, 0], gold, 48)
  cylinder(lamp, 0.028, 0.043, 1.48, [0, 0.82, 0], gold)
  cylinder(lamp, 0.123, 0.086, 0.178, [0, 1.45, 0], metal)
  const tint = new T.Color(lampColors[1].color)
  const shade = new T.ShaderMaterial({
    uniforms: { hue: { value: tint }, power: { value: 1 } },
    vertexShader: `
      varying vec3 n; varying float h;
      void main(){ n=normalMatrix*normal; h=uv.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform vec3 hue; uniform float power;
      varying vec3 n; varying float h;
      void main(){
        float rim=pow(1.-abs(normalize(n).z),2.);
        vec3 col=mix(hue*1.42,vec3(1.),.58*pow(1.-h,2.)+rim*.27);
        gl_FragColor=vec4(col*(.12+power*(1.46-.6*h)),1.);
        #include <colorspace_fragment>
      }`,
    side: T.DoubleSide,
  })
  const lathe = new T.LatheGeometry(
    [
      [0.005, 0],
      [0.32, 0],
      [0.392, 0.018],
      [0.419, 0.061],
      [0.416, 0.144],
      [0.371, 0.25],
      [0.28, 0.334],
      [0.18, 0.38],
      [0.084, 0.402],
      [0.0, 0.41],
    ].map(([x, y]) => new T.Vector2(x, y)),
    64,
  )
  const dome = new T.Mesh(lathe, shade)
  dome.position.y = 1.53
  lamp.add(dome)
  cylinder(lamp, 0.043, 0.05, 0.029, [0, 1.951, 0], gold)
  const halo = glow(lamp, [0, 1.69, 0], tint, 2.65)
  const light = new T.PointLight(tint, 2.1, 4.6, 1.72)
  light.position.set(0, 1.47, 0)
  lamp.add(light)
  return {
    lamp,
    tablet,
    update: (t: number, learn: number, alice: number) => {
      const power = T.MathUtils.lerp(0.81, lampBrightness / 100, alice)
      shade.uniforms.power!.value = power
      halo.material.opacity = 0.12 + power * 0.56
      light.intensity = power * 3.75
      draw(learn)
      aura.material.opacity = 0.09 + learn * (0.17 + 0.026 * Math.sin(t * 3))
    },
  }
}
