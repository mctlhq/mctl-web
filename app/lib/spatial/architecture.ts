import * as THREE from 'three'
import { box, cylinder, material, rod, sphere } from './kit'

function canvas(width: number, height: number) {
  const surface = document.createElement('canvas')
  surface.width = width
  surface.height = height
  return surface.getContext('2d')!
}

function generator() {
  let seed = 23561
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}

// The view lives behind the mullions. Paint the expensive detail once, then
// shift the crop with the eye and grade it continuously with the timeline.
function panorama() {
  const w = 1728,
    h = 720
  const ctx = canvas(w, h)
  const random = generator()
  const sun = w * 0.605
  const horizon = Math.round(h * 0.598)
  const sky = ctx.createLinearGradient(0, 0, 0, horizon)
  sky.addColorStop(0, '#273862')
  sky.addColorStop(0.38, '#7881b5')
  sky.addColorStop(0.64, '#df9a9c')
  sky.addColorStop(1, '#ffe9bc')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, horizon)
  for (let i = 0; i < 130; i++) {
    const y = random() * h * 0.4
    ctx.fillStyle = 'rgba(255,217,190,.08)'
    ctx.beginPath()
    ctx.ellipse(random() * w, y, random() * 144, random() * 3, -0.023, 0, Math.PI * 2)
    ctx.fill()
  }
  const sunY = h * 0.339
  const halo = ctx.createRadialGradient(sun, sunY, 17, sun, sunY, 330)
  halo.addColorStop(0, '#fff3cc')
  halo.addColorStop(0.18, '#ffbc79b5')
  halo.addColorStop(1, '#ffbd7800')
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, w, horizon)
  ctx.fillStyle = '#fffae0'
  ctx.beginPath()
  ctx.arc(sun, sunY, 23, 0, Math.PI * 2)
  ctx.fill()

  // Multiple scales of roughness break up the silhouettes of distant ridges.
  function ridge(profile: number[], high: string, low: string, bottom: number) {
    const heights: number[] = []
    const noise = Array.from({ length: 512 }, () => random() - 0.5)
    ctx.beginPath()
    ctx.moveTo(0, bottom)
    for (let x = 0; x < w; x++) {
      const p = (x / w) * (profile.length - 1)
      const j = Math.floor(p)
      let y = (profile[j]! * (1 - p + j) + profile[j + 1]! * (p - j)) * h
      for (let period = 64; period >= 2; period /= 2) {
        const t = x / period,
          i = Math.floor(t)
        y += (noise[i % 512]! * (1 - t + i) + noise[(i + 1) % 512]! * (t - i)) * period * 0.47
      }
      heights.push(y)
      ctx.lineTo(x, y)
    }
    ctx.lineTo(w, bottom)
    const gradient = ctx.createLinearGradient(0, Math.min(...heights), 0, bottom)
    gradient.addColorStop(0, high)
    gradient.addColorStop(1, low)
    ctx.fillStyle = gradient
    ctx.fill()
    return heights
  }
  ridge(
    [0.26, 0.17, 0.23, 0.36, 0.27, 0.22, 0.29, 0.32, 0.3, 0.4, 0.43, 0.39, 0.32, 0.21, 0.27, 0.23],
    '#817ca1',
    '#ffbc97',
    horizon,
  )
  ridge(
    [0.31, 0.41, 0.34, 0.28, 0.37, 0.45, 0.4, 0.36, 0.45, 0.47, 0.43, 0.4, 0.31, 0.37, 0.3],
    '#525988',
    '#9391a9',
    horizon,
  )
  const hills = ridge(
    [0.27, 0.36, 0.31, 0.39, 0.42, 0.39, 0.47, 0.51, 0.5, 0.56, 0.55, 0.49, 0.46, 0.4, 0.34, 0.3],
    '#242e52',
    '#515276',
    horizon,
  )

  const water = ctx.createLinearGradient(0, horizon, 0, h)
  water.addColorStop(0, '#8186aa')
  water.addColorStop(0.48, '#46517b')
  water.addColorStop(1, '#202b4a')
  ctx.fillStyle = water
  ctx.fillRect(0, horizon, w, h - horizon)
  for (let i = 0; i < 3600; i++) {
    const x = random() * w,
      y = random() * (h - horizon)
    const nearSun = Math.abs(x - sun) < (100 - y * 0.14) * random()
    ctx.fillStyle = nearSun ? '#ffd9a466' : i % 2 ? '#cdd4fb26' : '#121d401c'
    ctx.fillRect(x, horizon + y, 2 + random() * 31, random() * 2.4)
  }
  // Villages follow the waterline in clusters. Short broken reflections
  // prevent the lit buildings reading as a continuous stripe.
  ctx.shadowColor = '#ffc286'
  ctx.shadowBlur = 5
  for (let i = 0; i < 31; i++) {
    const cx = random() * w
    for (let j = 0; j < 23; j++) {
      const x = Math.floor(cx + (random() - 0.5) * 132)
      if (x < 0 || x >= w) continue
      const y = horizon - 4 - (horizon - hills[x]! - 5) * random() ** 3 * 0.66
      const size = random() * 3
      ctx.fillStyle = j % 3 ? '#ffba76' : '#fff1bf'
      ctx.fillRect(x, y, size * 1.45, size)
      if (j % 4 === 0) {
        ctx.fillStyle = '#ffc78a66'
        for (let k = 0; k < 5; k++) ctx.fillRect(x - random() * 5, horizon + random() ** 2 * 88, 7, 1.5)
      }
    }
  }
  ctx.shadowBlur = 0
  ridge(
    [0.51, 0.46, 0.49, 0.57, 0.65, 0.68, 0.71, 0.76, 0.85, 0.91, 0.95, 0.88, 0.8, 0.72, 0.68, 0.6, 0.5, 0.47],
    '#161f37',
    '#304160',
    h,
  )
  const map = new THREE.CanvasTexture(ctx.canvas)
  const day = { value: 0 }
  const glass = new THREE.ShaderMaterial({
    uniforms: { bay: { value: map }, day },
    vertexShader: `
      varying vec2 viewUV;
      void main(){
        vec2 eye=vec2(viewMatrix[0].z,viewMatrix[1].z);
        viewUV=.84*uv+.08-clamp((eye-vec2(.52,.44))*.23,-.078,.078);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform sampler2D bay;
      uniform float day;
      varying vec2 viewUV;
      void main(){
        vec3 c=texture2D(bay,viewUV).rgb;
        float noon=max(0.,1.-abs(day-1.));
        float dusk=max(0.,1.-abs(day-2.));
        float night=smoothstep(2.,3.,day);
        float light=(1.-smoothstep(.41,.57,viewUV.y))*smoothstep(.68,.93,c.r);
        vec3 outColor=mix(c,c*vec3(.72,1.,1.23)+vec3(.03,.09,.14),noon);
        outColor=mix(outColor,c*vec3(1.13,.8,.8),dusk);
        outColor=mix(outColor,c*vec3(.27,.34,.56),night);
        outColor=mix(outColor,c*1.14,light);
        gl_FragColor=vec4(pow(outColor,vec3(2.2)),1.);
        #include <colorspace_fragment>
      }`,
    toneMapped: false,
  })
  glass.addEventListener('dispose', () => map.dispose())
  return { glass, day }
}

function floorboards() {
  const ctx = canvas(1536, 1152)
  const random = generator()
  ctx.fillStyle = '#3f312d'
  ctx.fillRect(0, 0, 1536, 1152)
  for (let y = 0; y < 1152; y += 48) {
    for (let x = -random() * 490; x < 1536; x += 512) {
      ctx.fillStyle = ['#916750', '#825945', '#9a6e56', '#88604e', '#815d4b'][Math.floor(random() * 5)]!
      ctx.fillRect(x, y, 510, 46.5)
      const phase = random() * 7
      for (let i = 0; i < 76; i++) {
        const v = random() * 43
        ctx.strokeStyle = i % 3 ? '#31180a18' : '#ffdea324'
        ctx.lineWidth = random() * 1.3
        ctx.beginPath()
        for (let dx = 0; dx <= 510; dx += 10)
          ctx.lineTo(x + dx, y + 2 + v + 1.65 * Math.sin(phase + dx * 0.018 + v * 0.21) + random() * 0.5)
        ctx.stroke()
      }
    }
  }
  for (const [x, y] of [
    [0, 110],
    [155, 0],
  ] as const) {
    const shade = ctx.createLinearGradient(0, 0, x, y)
    shade.addColorStop(0, '#100c18ce')
    shade.addColorStop(1, '#100c1800')
    ctx.fillStyle = shade
    ctx.fillRect(0, 0, 1536, 1152)
  }
  const finish = material(0xffffff, 0.68, 0)
  finish.map = new THREE.CanvasTexture(ctx.canvas)
  finish.map.colorSpace = THREE.SRGBColorSpace
  finish.map.anisotropy = 4
  return finish
}

function print() {
  const ctx = canvas(400, 518)
  ctx.fillStyle = '#e7daca'
  ctx.fillRect(0, 0, 400, 518)
  ctx.fillStyle = '#b65b44'
  ctx.beginPath()
  ctx.arc(243, 183, 98, 0, Math.PI * 2)
  ctx.fill()
  for (let i = 0; i < 29; i++) {
    ctx.strokeStyle = i < 14 ? '#233c52' : '#1c2628'
    ctx.lineWidth = 5
    ctx.beginPath()
    for (let x = 30; x < 372; x += 3) {
      ctx.lineTo(x, 205 + Math.sin(x * 0.017 - 0.032 * i) * 45 + Math.sin(x * 0.033 - 0.012 * i) * 19 + i * 7)
    }
    ctx.stroke()
  }
  const matte = material(0xffffff)
  matte.map = new THREE.CanvasTexture(ctx.canvas)
  matte.map.colorSpace = THREE.SRGBColorSpace
  return matte
}

function shelf(root: THREE.Group, light: THREE.Material) {
  const black = 0x1a1b21
  const oak = 0x74503a
  const ctx = canvas(8, 128)
  const led = ctx.createLinearGradient(0, 0, 0, 128)
  led.addColorStop(0, '#ffbc7b')
  led.addColorStop(0.2, '#974e22')
  led.addColorStop(0.92, '#40211b')
  led.addColorStop(1, '#160f10')
  ctx.fillStyle = led
  ctx.fillRect(0, 0, 8, 128)
  const map = new THREE.CanvasTexture(ctx.canvas)
  map.colorSpace = THREE.SRGBColorSpace
  const recess = new THREE.MeshBasicMaterial({ map, toneMapped: false })
  for (const y of [1.5, 2.08, 2.66]) {
    box(root, [0.348, 0.05, 2.77], [-3.185, y, -1.045], oak, 0.008)
    if (y === 1.5) continue
    const back = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 0.55), recess)
    back.rotation.y = Math.PI / 2
    back.position.set(-3.342, y - 0.29, -1.045)
    root.add(back)
    box(root, [0.025, 0.014, 2.68], [-3.045, y - 0.026, -1.045], light)
  }
  for (const z of [-2.406, 0.316]) box(root, [0.33, 1.19, 0.044], [-3.19, 2.08, z], oak)
  const palette = [0x5d898a, 0x2c3040, 0xdec59c, 0x723a2a, 0x656467, 0xc3b8a4]
  const random = generator()
  function books(y: number, z: number, count: number) {
    for (let i = 0; i < count; i++) {
      const w = 0.041 + random() * 0.045
      const h = 0.21 + random() * 0.12
      const d = 0.175 + random() * 0.063
      const color = palette[i % palette.length]!
      box(root, [d, h, w], [-3.291 + d * 0.5, y + h * 0.5, z], color)
      box(root, [0.003, 0.012, w * 0.79], [-3.289 + d, y + h * 0.75, z], i % 3 === 2 ? black : 0xc89355)
      z += w + 0.007
    }
  }
  books(1.525, -2.28, 13)
  books(1.525, -0.355, 8)
  books(2.105, -1.54, 11)
  books(2.105, -0.64, 5)
  for (let i = 0; i < 3; i++)
    box(root, [0.215, 0.05, 0.382], [-3.151, 1.55 + i * 0.052, -0.72], palette[i]!).rotation.y = i * 0.07
  const clay = 0xdac4ab
  sphere(root, [0.122, 0.15, 0.122], [-3.152, 1.646, -1.146], clay)
  cylinder(root, 0.049, 0.061, 0.11, [-3.152, 1.807, -1.146], clay)
  for (const dz of [-0.12, 0.05, 0.171]) {
    const h = dz === 0.05 ? 1.992 : 1.937
    rod(root, [-3.15, 1.84, -1.146], [-3.131, h, -1.146 + dz], 0.005, 0x334b39)
    sphere(root, [0.035, 0.075, 0.019], [-3.131, h, -1.146 + dz], 0x518057).rotation.x = dz * 6
  }
  // A loop of oxidised brass on a basalt plinth.
  box(root, [0.19, 0.05, 0.313], [-3.157, 2.13, -2], black)
  const sculpture = new THREE.Mesh(
    new THREE.TorusGeometry(0.181, 0.025, 10, 48),
    material(0xc99f6b, 0.26, 0.53),
  )
  sculpture.position.set(-3.147, 2.333, -2)
  sculpture.rotation.y = 1.3
  root.add(sculpture)
  cylinder(root, 0.05, 0.09, 0.19, [-3.15, 2.2, 0.044], 0x78908d)
  cylinder(root, 0.042, 0.035, 0.13, [-3.15, 2.34, 0.044], 0x78908d)
}

export function architecture(root: THREE.Group) {
  const graphite = 0x232633,
    black = 0x121721
  const light = new THREE.MeshBasicMaterial({ color: 0xffd9a7, toneMapped: false })
  const seam = new THREE.MeshBasicMaterial({ color: 0x81a5b8, toneMapped: false })
  // The cut edge exposes the layers of the floor, light seam and plinth.
  box(root, [6.7, 0.124, 5.5], [0, -0.244, 0], black, 0.03)
  box(root, [6.71, 0.019, 5.51], [0, -0.177, 0], seam)
  box(root, [6.84, 0.136, 5.64], [0, -0.104, 0], graphite, 0.021)
  box(root, [6.796, 0.038, 5.596], [0, -0.019, 0], floorboards())
  box(root, [0.138, 3.19, 5.7], [-3.463, 1.455, -0.047], black, 0.009)
  for (let i = 0; i < 62; i++) {
    box(root, [0.046, 3.05, 0.073], [-3.376, 1.525, -2.745 + i * 0.09], i % 3 ? 0x584237 : 0x624a3c)
  }
  box(root, [0.16, 0.079, 5.736], [-3.45, 3.023, -0.058], graphite)
  box(root, [0.151, 0.082, 5.6], [-3.393, 0.044, 0], black)
  shelf(root, light)
  box(root, [0.07, 1.445, 1.16], [-3.319, 1.842, 1.588], black, 0.015)
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(1.094, 1.377), print())
  poster.rotation.y = Math.PI / 2
  poster.position.set(-3.282, 1.842, 1.588)
  root.add(poster)

  const { glass, day } = panorama()
  const window = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 3.025), glass)
  window.position.set(0, 1.513, -2.839)
  root.add(window)
  for (const y of [0.089, 2.991]) box(root, [6.884, 0.162, 0.172], [0, y, -2.821], graphite, 0.012)
  for (const x of [-3.374, -1.73, -0.12, 1.509, 3.368]) {
    box(root, [0.066, 2.8, 0.107], [x, 1.53, -2.778], black)
    box(root, [0.009, 2.8, 0.008], [x + 0.027, 1.53, -2.722], 0x626b7c)
  }
  box(root, [6.8, 0.039, 0.061], [0, 2.512, -2.799], black)
  box(root, [6.803, 0.018, 0.021], [0, 2.896, -2.738], light)
  box(root, [6.8, 0.053, 0.325], [0, 0.193, -2.742], 0x50423f, 0.009)
  return (value: number) => {
    day.value = value
  }
}
