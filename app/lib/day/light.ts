import { hits, objects, pins, scanRoom, type Vec } from './room'
import { sculptures } from './sculptures'
import { signals } from './signals'
import { lampColors } from './stories'

// A single travelling edge controls both the light in the room and the
// visibility of the 3D points at their original screen coordinates.
const dissolveWave = `
uniform float dissolve, swirl, radius;
uniform vec3 signalColor, contrast;
uniform vec2 stageCenter;
varying float bloom;
uniform vec2 focusPoint;
float waveAt(vec2 p) {
  float linearFront=clamp((p.x-.35*p.y-520.)/1050.,0.,1.);
  float radialFront=min(1.,length((p-focusPoint)*vec2(1.,1.23))/870.);
  float offset=mix(linearFront*.32,radialFront*.36,min(swirl*2.,1.));
  return smoothstep(offset,offset+.64,dissolve);
}`

const vertex = `
${dissolveWave}
${sculptures}
attribute vec3 pos;
attribute float albedo;
attribute float material;
uniform vec2 angle;
uniform vec4 day;
uniform float time, age, scale, orbit, intensity;
uniform vec3 origin, panel, bulb;
uniform float power, showText;
uniform vec2 source;
varying vec4 color;
varying vec2 uv;
const vec2 frame=vec2(1672.,941.);
const vec2 lens=vec2(1200.,300.);
vec2 project(vec3 p){
  vec2 xy=(p.xy-lens)*p.z;
  float z=(p.z-1.)*1050.;
  vec2 cs=cos(angle),sn=sin(angle);
  float depth=sn.x*xy.x+cs.x*z;
  float k=1.+(depth*cs.y+(xy.y-300.)*sn.y)/1050.;
  return lens+vec2(cs.x*xy.x-sn.x*z,(xy.y-300.)*cs.y-depth*sn.y+300.)/max(.25,k);
}
void main(){
  bloom=0.;
  if(material<0.){
    uv=pos.xy;
    gl_Position=vec4((pos.xy*2.-1.)*vec2(1.,-1.),0.,1.);
    color=vec4(1.);
    return;
  }
  uv=vec2(-1.);
  vec2 point;
  float seed=fract(sin(dot(pos.xy,vec2(43.7,73.1)))*845.15);
  if(material>=10.){
    vec2 object=project(origin);
    float start=.49+pos.z+seed*.2;
    float progress=smoothstep(start,start+.72,age);
    vec2 target=panel.xy+vec2(pos.x,-pos.y)*panel.z;
    point=mix(object,target,progress);
    point+=vec2(seed-.5,-.45-fract(seed*9.))*55.*sin(progress*3.14159);
    float alpha=progress*(1.-smoothstep(.04,.62,dissolve));
    if(material==11.){
      float packet=(age<1.8?age-.13:age-1.92)*1.24-pos.x*.5;
      float u=age<1.8?packet:1.-packet;
      point=mix(source,object,u);
      point.y+=sin(u*3.14159)*(age<1.8?-64.:64.);
      point+=pos.yz*(2.+pos.x*12.);
      alpha=smoothstep(.0,.12,packet)*(1.-smoothstep(.86,1.,packet))*albedo*(1.-dissolve);
    }
    gl_PointSize=max(1.65,scale*(material==11.?2.6:panel.z*1.16));
    color=vec4(mix(signalColor,vec3(1.),.38)*albedo,alpha*intensity);
  }else{
    float active=0.;
    vec3 tint=vec3(.4,.64,.96);
    if(material==1.){active=day.x; tint=vec3(.35,.75,1.);}
    if(material==2.){active=day.y; tint=vec3(.77,.85,1.);}
    if(material==3.){active=day.z; tint=vec3(.42,1.,.8);}
    if(material==4.){active=day.w; tint=bulb*(.25+power);}
    if(material==5. || material==6.)tint=vec3(.93,.67,.51)*(.83-.39*day.w)+bulb*power*max(0.,1.-distance(pos.xy,vec2(1376.,668.))*.003);
    float wave=waveAt(pos.xy);
    float cloud=max(orbit,wave);
    float loose=seed*seed*seed;
    float spread=radius*wave*(.035+loose)*smoothstep(.04,.95,dissolve);
    float theta=seed*87.+pos.z*4.+time*.62;
    vec3 flying=pos;
    if(spread>0.){
      vec2 radial=pos.xy-focusPoint;
      float turn=swirl*spread*320./(320.+length(radial));
      flying.xy+=rotate2(turn*2.1)*radial-radial;
      flying.xy+=vec2(76.*cos(theta),44.*sin(theta)-66.)*spread;
      flying.z=max(.48,pos.z+.18*sin(theta*1.73)*spread-.16*turn);
    }
    point=project(flying);
    float pulse=sin(time*2.7+pos.y*.035+seed*11.);
    float reply=smoothstep(.04,.75,age)*(1.-smoothstep(.75,2.6,age));
    float lift=active*reply*(1.-cloud);
    point+=vec2(sin(seed*58.+time),-1.5+cos(seed*23.+time))*lift*seed*seed*15.;
    float alpha=mix(active*(.135+.73*reply)+.018, .94,cloud);
    if(material==0.)alpha*=.68;
    if(material==5.)alpha*=.68*smoothstep(660.,975.,point.x);
    if(material==7.)tint=vec3(1.,.74,.48);
    if(material==4.)alpha*=mix(.38,1.,cloud);
    if(material==2. && pos.y<614.)alpha*=mix(.24,1.,cloud);
    if(material!=4.)tint=mix(tint,signalColor,active*.58);
    gl_PointSize=clamp(scale*(2.4+.65*pulse+seed*1.8)/pos.z,1.3,7.);
    if(material==7.)gl_PointSize*=2.8;
    float rim=4.*wave*(1.-wave)*min(1.,swirl);
    tint+=rim*(signalColor+vec3(.27))*.64;
    gl_PointSize*=1.+rim*.27+min(.34,spread*.2);
    color=vec4(tint*albedo*(1.+active*.4),alpha*(.72+.28*pulse));

    float energy=smoothstep(.0,.19,swirl)*smoothstep(.0,.66,radius);
    if(energy>0. && dissolve>.02){
      vec3 id=random3(pos);
      float spin=.36+.6*swirl;
      float turn=(phase-1.)*spin;
      float flight=smoothstep(.08+.22*seed,.84+.13*seed,mix(dissolve,wave,.4))*energy;
      float arcWeight=4.*flight*(1.-flight);
      float light,hue;
      vec3 target=sculpture(id,seed,turn,chapter,light,hue);
      if(handoff.z<1.){
        float oldLight,oldHue;
        vec3 previous=sculpture(id,seed,(handoff.y-1.)*spin,handoff.x,oldLight,oldHue);
        target=mix(previous,target,handoff.z);
        light=mix(oldLight,light,handoff.z);
        hue=mix(oldHue,hue,handoff.z);
      }
      // Perspective changes during the pass, peaking just after the handoff.
      target*=min(1.42,sqrt(radius*.84))*(1.03+.13*sin(turn*3.));
      float depth=clamp(1060./(1060.+target.z),.55,2.);
      vec2 path=stageCenter+target.xy*depth;
      float direction=1.-2.*smoothstep(.6,1.4,phase);
      vec2 arc=vec2((id.z-.5)*184.,-120.-112.*id.y);
      arc.x+=direction*(target.y*.65+target.z*.38)*swirl;
      if(seed>=.52 && seed<.82){
        // Send the two trails out of the old object and into the new one.
        flying.xy=mix(flying.xy,focusPoint,smoothstep(0.,.28,flight));
        arc=vec2(145.*direction,-98.)+arc*.18;
      }
      flying.xy=mix(flying.xy,path,flight)+arc*arcWeight*min(radius,1.6);
      flying.z=mix(flying.z,1./depth,flight);
      point=project(flying);

      // Luminous cores on the folded surface, fainter sparks on the way out.
      vec3 ink=mix(signalColor,contrast,clamp(hue,0.,1.));
      float glint=smoothstep(.94,1.,sin(target.x*.018+target.y*.008-turn*8.));
      ink=mix(ink,vec3(1.),min(.88,.38*light+.43*glint));
      float opacity=light*(.42+id.y*.34+glint*.28);
      float size=(1.8+id.y*1.3+glint)*depth;
      if(seed>=.82) size*=1.+smoothstep(1.22,2.,depth)*3.;
      color=mix(color,vec4(ink,min(1.,opacity)),flight);
      color.a*=1.-arcWeight*.62;
      bloom=flight;
      gl_PointSize=mix(gl_PointSize,clamp(scale*size,1.4,13.)*2.35,flight);
    }
    // Dim points crossing a reply, including while the camera is rotating.
    float behind=1.-smoothstep(.64,1.06,length((point-panel.xy)/(panel.z*vec2(44.,32.))));
    color.a*=1.-.97*behind*smoothstep(.38,1.14,age)*showText*intensity*(1.-cloud);
  }
  gl_Position=vec4((point/frame*2.-1.)*vec2(1.,-1.),0.,1.);
}`

const fragment = `
precision highp float;
${dissolveWave}
varying vec4 color;
varying vec2 uv;
uniform sampler2D desk;
uniform vec4 day;
uniform vec3 bulb, panel;
uniform float power, orbit, age, intensity, showText;
void main(){
  if(uv.x<0.){
    float r=length(gl_PointCoord-.5);
    float star=.8*(1.-smoothstep(.03,.21,r))+.2*(1.-smoothstep(.08,.5,r));
    gl_FragColor=vec4(color.rgb,color.a*mix(1.-smoothstep(.16,.5,r),star,bloom));
    return;
  }
  vec2 p=uv*vec2(1672.,941.);
  vec3 base=texture2D(desk,uv).rgb;
  float luma=dot(base,vec3(.25,.65,.1));
  // Separate direct light from the colored reflection on the wood and books.
  vec2 lamp=p-vec2(1376.,533.);
  vec2 q=abs(lamp)-vec2(40.,78.);
  float glass=1.-smoothstep(36.,40.,length(max(q,0.)));
  float bounce=max(0.,base.r-base.g*1.2)*smoothstep(550.,680.,p.y)*smoothstep(920.,1320.,p.x);
  float halo=max(0.,1.-length(lamp/vec2(246.,295.)));
  float sky=smoothstep(935.,980.,p.x)*(1.-smoothstep(370.,600.,p.y));
  vec3 sun=day.x*vec3(1.,.68,.48)+day.y*vec3(.57,.84,1.)+day.z*vec3(1.,.49,.29);
  float haze=day.x*.47+day.y*.68+day.z*.34;
  vec3 room=base*(.84+.3*day.y);
  room+=sun*sky*(.035+luma*.64)*haze;
  room+=sun*sky*max(.0,1.-distance(p,vec2(1160.+day.z*490.,177.))*.002)*.28;
  float pool=max(0.,1.-length((p-vec2(940.+day.y*245.+day.z*555.,718.))/vec2(435.,139.)));
  room+=sun*pool*.12;
  room=mix(room,vec3(luma)*.64,clamp(1.5*bounce,0.,1.));
  room+=bulb*(bounce*.8+halo*halo*.71)*power;
  float ramp=lamp.y+lamp.x*.58;
  vec3 light=mix(vec3(.49,.77,1.),bulb*bulb,smoothstep(-130.,4.,ramp));
  light=mix(light,vec3(1.,.46,.42),smoothstep(6.,133.,lamp.y)*.82);
  float rim=smoothstep(48.,78.,abs(lamp.x));
  room=mix(room,light*(.075+power*1.22)+luma*.09+power*(rim*.23+luma*.22),glass);
  float behind=1.-smoothstep(.6,1.18,length((p-panel.xy)/(panel.z*vec2(46.,32.))));
  room*=1.-.83*behind*smoothstep(.36,1.1,age)*intensity*showText;
  float wave=waveAt(p);
  vec3 scene=mix(room,vec3(.015,.023,.042),max(orbit,wave));
  if(dissolve>.0){
    vec2 q=(p-stageCenter)*vec2(.0031,.004);
    float pulse=wave*(1.-wave);
    vec3 aura=mix(signalColor,contrast,clamp(.5+q.x*.42,.0,1.));
    scene+=aura*(pulse*.35+wave*.21*exp(-dot(q,q)))*min(1.,swirl*1.5);
  }
  gl_FragColor=vec4(scene,1.);
}`

const answers: Vec[] = [
  [1070, 665, 0.82],
  [1082, 537, 1.21],
  [1540, 549, 0.83],
]
const colors = [
  [0.34, 0.79, 1],
  [1, 0.73, 0.36],
  [0.31, 1, 0.78],
  [0.73, 0.58, 1],
]
const contrasts = [
  [0.2, 0.34, 1],
  [1, 0.39, 0.32],
  [0.06, 0.57, 0.94],
  [0.99, 0.33, 0.82],
]
const lights = lampColors.map(({ color }) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255))

export function createRoom(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
  if (!gl) return
  const program = gl.createProgram()!
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return
  }
  gl.useProgram(program)
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  const frame = new Float32Array([0, 0, 0, 1, -1, 1, 0, 0, 1, -1, 0, 1, 0, 1, -1, 1, 1, 0, 1, -1])
  const points = scanRoom()
  const effects = signals()
  gl.bufferData(
    gl.ARRAY_BUFFER,
    frame.byteLength + points.byteLength + effects.data.byteLength,
    gl.STATIC_DRAW,
  )
  gl.bufferSubData(gl.ARRAY_BUFFER, 0, frame)
  gl.bufferSubData(gl.ARRAY_BUFFER, frame.byteLength, points)
  gl.bufferSubData(gl.ARRAY_BUFFER, frame.byteLength + points.byteLength, effects.data)
  for (const [name, count, offset] of [
    ['pos', 3, 0],
    ['albedo', 1, 3],
    ['material', 1, 4],
  ] as const) {
    const slot = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(slot)
    gl.vertexAttribPointer(slot, count, gl.FLOAT, false, 20, offset * 4)
  }
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const origin = uniform('origin'),
    source = uniform('source'),
    panel = uniform('panel'),
    age = uniform('age'),
    intensity = uniform('intensity'),
    signalColor = uniform('signalColor'),
    angle = uniform('angle'),
    scale = uniform('scale'),
    time = uniform('time'),
    mixDay = uniform('day'),
    orbit = uniform('orbit'),
    dissolve = uniform('dissolve'),
    radius = uniform('radius'),
    swirl = uniform('swirl'),
    focus = uniform('focusPoint'),
    stageCenter = uniform('stageCenter'),
    phaseLocation = uniform('phase'),
    chapterLocation = uniform('chapter'),
    handoff = uniform('handoff'),
    contrast = uniform('contrast'),
    bulb = uniform('bulb'),
    power = uniform('power'),
    showText = uniform('showText')
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
  let targets = objects
  let lastChapter = 0
  let lastPhase = 2
  let previous = 0
  let previousPhase = 2
  let switchAt = -Infinity
  return {
    pick(u: number, v: number) {
      return targets.findIndex(([x, y], i) => {
        const [rx, ry] = hits[i]!
        return Math.hypot((u * 1672 - x) / rx, (v * 941 - y) / ry) < 1
      })
    },
    draw(
      t: number,
      day: number[],
      yaw: number,
      pitch: number,
      chapter: number,
      elapsed: number,
      level: number,
      hue: number,
      compact: boolean,
      phase: number,
      spread: number,
      twist: number,
    ) {
      // Share the cloud camera with the visible buttons and hit targets.
      function project([x, y, d]: Vec): Vec {
        const a = (x - 1200) * d,
          b = (y - 300) * d - 300,
          z = (d - 1) * 1050
        const depth = Math.sin(yaw) * a + Math.cos(yaw) * z
        const k = 1 + (depth * Math.cos(pitch) + b * Math.sin(pitch)) / 1050
        return [
          1200 + (Math.cos(yaw) * a - Math.sin(yaw) * z) / k,
          300 + (b * Math.cos(pitch) - Math.sin(pitch) * depth + 300) / k,
          k,
        ]
      }
      targets = objects.map(project)
      const [px, py] = project(answers[chapter] ?? objects[chapter]!)
      const unit = chapter === 1 ? 2.88 : compact && chapter === 0 ? 3.9 : 3.25
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(angle, yaw, pitch)
      gl.uniform1f(scale, canvas.width / 1672)
      gl.uniform1f(time, t)
      gl.uniform4fv(mixDay, day)
      gl.uniform1f(age, elapsed)
      gl.uniform1f(orbit, Math.min(1, Math.hypot(yaw, pitch) * 15))
      // Fast release, a short weightless crest, then an accelerating return.
      const amount = 1 - Math.abs(phase - 1)
      const ease = 1 - (1 - amount) ** 3.5
      gl.uniform1f(dissolve, amount + (ease - amount) * Math.min(1, twist * 4))
      // A quick second click can arrive with a folded shape still in view.
      // Interpolate that shape into the next instead of replacing it in one frame.
      if (lastChapter !== chapter) {
        previous = lastChapter
        previousPhase = lastPhase
        switchAt = lastPhase < 2 ? t : -Infinity
      }
      const step = phase === 2 ? 1 : Math.min(1, (t - switchAt) / 0.21)
      const blend = step * step * (3 - 2 * step)
      gl.uniform3f(handoff, previous, previousPhase, blend)
      lastChapter = chapter
      lastPhase = phase
      gl.uniform1f(phaseLocation, phase)
      gl.uniform1f(chapterLocation, chapter)
      for (const [location, palette] of [
        [contrast, contrasts],
        [signalColor, colors],
      ] as const) {
        const color = palette[chapter]!
        gl.uniform3fv(
          location,
          blend === 1 ? color : color.map((c, i) => c * blend + palette[previous]![i]! * (1 - blend)),
        )
      }
      gl.uniform2f(stageCenter, compact ? 1250 : 1240, 486)
      gl.uniform1f(radius, spread)
      gl.uniform1f(swirl, twist)
      let fx = 0,
        fy = 0
      for (const [i, point] of objects.entries()) {
        fx += point[0] * day[i]!
        fy += point[1] * day[i]!
      }
      gl.uniform2f(focus, fx, fy)
      gl.uniform3fv(bulb, lights[hue]!)
      gl.uniform1f(
        power,
        0.68 * (1 - day[3]!) +
          day[3]! * (level / 100 + (1 - level / 100) * Math.max(0, Math.min(1, (2 - elapsed) / 1.3))),
      )
      gl.uniform3f(panel, px, py, unit)
      gl.uniform1f(intensity, day[chapter]!)
      gl.uniform1f(showText, chapter === 3 ? 0 : 1)
      gl.uniform3fv(origin, objects[chapter]!)
      gl.uniform2f(source, compact ? 1090 : 755, compact ? 930 : 504)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      gl.drawArrays(gl.POINTS, 4, points.length / 5)
      for (const index of chapter === 3 ? [3] : [chapter, 3]) {
        const [start, count] = effects.ranges[index]!
        gl.drawArrays(gl.POINTS, 4 + points.length / 5 + start, count)
      }
      return pins.map(project)
    },
    dispose() {
      gl.deleteTexture(texture)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}
