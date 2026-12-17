import * as T from 'three'

// Both shaders use the same wave in room coordinates. As the surface breaks
// up, its samples appear in place before peeling away in the updraft.
const wave = `
  float front(vec3 p){
    float slope=clamp(.5+.08*p.x+.10*p.z-.16*(p.y-1.2),0.,1.);
    return .095+.38*slope+.044*sin(4.*p.x+2.*p.y)*cos(3.*p.z-p.y)
           +.023*sin(10.*p.y+5.*p.z+3.*p.x);
  }
`

// Preserve the room's existing lighting, textures and depth sorting. Only the
// fragments reached by the wave are cut out, including on the window shader.
function dissolveMaterial(mat: T.Material, amount: T.IUniform<number>) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.dissolve = amount
    const main = /void\s+main\s*\(\s*\)\s*\{/
    shader.vertexShader =
      'varying vec3 vRoom;\n' +
      shader.vertexShader.replace(
        main,
        `$&
      vRoom=(modelMatrix*vec4(position,1.)).xyz;
    `,
      )
    shader.fragmentShader =
      `
      uniform float dissolve;
      varying vec3 vRoom;
      ${wave}
    ` +
      shader.fragmentShader
        .replace(
          main,
          `$&
      float glint=0.;
      if(dissolve>0.){
        float grain=fract(52.982*fract(dot(floor(gl_FragCoord.xy*0.65),vec2(.06711,.005838))));
        float cut=dissolve-front(vRoom)-grain*.135;
        if(cut>0.) discard;
        glint=smoothstep(-.085,0.,cut)*smoothstep(0.,.09,dissolve);
      }
    `,
        )
        .replace(
          '#include <colorspace_fragment>',
          `$&
      gl_FragColor.rgb+=glint*vec3(.23,.38,.49);
    `,
        )
  }
}

// Distribute samples by triangle area, independent of the tessellation of
// curved furniture and flat walls. Keep the random sequence stable on resize.
function sampler() {
  const positions: number[] = []
  const colors: number[] = []
  const data: number[] = []
  const tri = new T.Triangle()
  const normal = new T.Vector3()
  const point = new T.Vector3()
  const tint = new T.Color()
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  let seed = 21036
  function sample(
    mesh: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial | T.MeshBasicMaterial | T.ShaderMaterial>,
    owner: number,
  ) {
    if (mesh.material.transparent) return
    const { attributes, index } = mesh.geometry
    const position = attributes.position!
    const color = attributes.color
    const vertex = (i: number) => (index ? index.getX(i) : i)
    const count = index?.count ?? position.count
    for (let i = 0; i < count; i += 3) {
      const a = vertex(i)
      tri.a.fromBufferAttribute(position, a).applyMatrix4(mesh.matrixWorld)
      tri.b.fromBufferAttribute(position, vertex(i + 1)).applyMatrix4(mesh.matrixWorld)
      tri.c.fromBufferAttribute(position, vertex(i + 2)).applyMatrix4(mesh.matrixWorld)
      if (Math.max(tri.a.y, tri.b.y, tri.c.y) < -0.04) continue
      tri.getNormal(normal)
      if (normal.y < -0.95 && tri.a.y < 0.04) continue
      const area = tri.getArea()
      const density = owner ? 1500 : area > 3 ? 310 : 720
      const n = Math.floor(density * area + random())
      if (!n) continue
      if (color) tint.fromBufferAttribute(color, a)
      else if (mesh.material instanceof T.ShaderMaterial) tint.set(owner ? 0xc6a3ff : 0x739dec)
      else if (mesh.material.map) tint.set(owner ? 0x98d6ff : 0xae8666)
      else tint.copy(mesh.material.color)
      tint.convertLinearToSRGB()
      const shading = 0.72 + 0.23 * normal.y + 0.11 * normal.z
      for (let k = 0; k < n; k++) {
        const u = Math.sqrt(random()),
          v = random()
        point
          .copy(tri.a)
          .multiplyScalar(1 - u)
          .addScaledVector(tri.b, u * (1 - v))
          .addScaledVector(tri.c, u * v)
        positions.push(point.x, point.y, point.z)
        colors.push(tint.r * shading, tint.g * shading, tint.b * shading)
        data.push(owner, random(), random())
      }
    }
  }
  function geometry() {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    geo.setAttribute('tint', new T.Float32BufferAttribute(colors, 3))
    geo.setAttribute('sampleId', new T.Float32BufferAttribute(data, 3))
    return geo
  }
  return { sample, geometry }
}

export function dissolve(scene: T.Scene, root: T.Group, subjects: T.Group[]) {
  const surfaces = sampler()
  const groups = [root, ...subjects].map(() => ({
    amount: { value: 0 },
    start: 0,
    parts: [] as (T.Mesh | T.Sprite)[],
  }))
  const materials = new Map<T.Material, number>()
  root.updateMatrixWorld(true)
  root.traverse((obj) => {
    if (!(obj instanceof T.Mesh || obj instanceof T.Sprite)) return
    let node: T.Object3D = obj
    while (node.parent && !node.userData.live) node = node.parent
    const owner = subjects.indexOf(node as T.Group) + 1
    const group = groups[owner]!
    group.parts.push(obj)
    // Several props share finishes with the desk. Give each owner its own
    // uniform, while still sharing the underlying WebGL program and maps.
    if (materials.has(obj.material) && materials.get(obj.material) !== owner)
      obj.material = obj.material.clone()
    if (!materials.has(obj.material)) {
      materials.set(obj.material, owner)
      dissolveMaterial(obj.material, group.amount)
    }
    if (obj instanceof T.Mesh) surfaces.sample(obj, owner)
  })
  const fractions = new Float32Array(groups.length)
  const uniforms = {
    weights: { value: fractions },
    clock: { value: 0 },
    pixels: { value: 1 },
    accent: { value: new T.Color() },
  }
  const cloud = new T.Points(
    surfaces.geometry(),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
      uniform float weights[${groups.length}],clock,pixels;
      uniform vec3 accent;
      attribute vec3 tint, sampleId;
      varying vec4 ink;
      ${wave}
      void main(){
        float amount=weights[int(sampleId.x)];
        float u=sampleId.y,v=sampleId.z;
        float stage=amount-front(position);
        if(stage<-.08 || amount<=0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
        float show=smoothstep(-.08,.18,stage)*smoothstep(0.,.1,amount);
        float release=smoothstep(.07,.67,stage);
        float energy=sin(release*3.14159);
        // Let the middle of the cloud fan out, then rein in the stray
        // points as the two arcs settle around the selected object.
        float burst=energy*(1.-smoothstep(.78,1.,amount));
        float lift=release*u*u*u*(.81+.56*burst);
        float a=position.x*1.65+position.z*1.2+position.y*2.4+v*.91+clock*.32;
        vec3 p=position;
        p+=lift*vec3(1.18*cos(a+release*2.),.75+v*1.5+.46*sin(a),.89*sin(a+release*2.));
        p+=energy*(v-.5)*.17*vec3(sin(32.*a),cos(51.*a),cos(15.*a));
        p+=release*vec3(.024*sin(a),.029*cos(a+u*7.),.021*sin(a*1.3));
        vec4 view=modelViewMatrix*vec4(p,1.);
        // Behind the selected device as the orthographic camera settles.
        // This changes depth only, without moving points across the image.
        view.z=mix(view.z,min(view.z,-18.3),smoothstep(.52,.92,amount));
        // A few of the lifted samples stream around the subject in two
        // tapering arcs. Their original surface colour follows them home.
        float wake=0.;
        if(u>.94){
          float along=fract(33.3333*u);
          float theta=4.8*along+clock*.42+amount*3.2+step(.97,u)*3.14159;
          float r=.68+.46*along+.085*sin(3.*theta)+.09*v;
          float width=.022+along*along*.19;
          vec2 ribbon=vec2(cos(theta)*r, -.68+along*1.2+.25*sin(theta));
          ribbon+=width*(v-.5)*vec2(sin(43.*v),1.);
          float pull=smoothstep(.45,.98,amount);
          view.xy=mix(view.xy,ribbon,pull);
          wake=pull*(.28+sin(3.14159*along))*(1.-along);
        }
        gl_Position=projectionMatrix*view;
        float sparkle=pow(v,17.);
        float depth=smoothstep(15.,20.,-view.z);
        float light=(.19+sparkle*.49+energy*.1)*(1.-depth*.56);
        light*=1.-.22*smoothstep(.68,1.,amount);
        vec3 hue=mix(tint,accent,.29+.3*lift)+vec3(.052,.08,.14);
        hue=mix(hue,accent,wake);
        light+=wake*(.26+energy*.6);
        ink=vec4(hue+(.12+energy*.13)*sparkle,show*light);
        gl_PointSize=pixels*(.9+1.37*sqrt(v)+sparkle*1.48+energy*.18);
      }
    `,
      fragmentShader: `
      varying vec4 ink;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(ink.rgb,ink.a*(1.-smoothstep(.04,.5,d)));
      }
    `,
    }),
  )
  cloud.frustumCulled = false
  scene.add(cloud)
  return {
    start() {
      for (const group of groups) group.start = group.amount.value
    },
    update(selected: number, exit: number, enter: number, clock: number, pixels: number, accent: T.Color) {
      let visible = false
      for (const [i, group] of groups.entries()) {
        const target = selected < 0 || selected + 1 === i ? 0 : 1
        const value = T.MathUtils.lerp(group.start * (1 - exit), target, enter)
        fractions[i] = group.amount.value = value
        for (const part of group.parts) part.visible = value < 0.75
        if (value > 0) visible = true
      }
      cloud.visible = visible
      uniforms.clock.value = clock
      uniforms.pixels.value = pixels
      uniforms.accent.value.copy(accent)
    },
  }
}
