// Local coordinates for the folds of the room cloud. x/y/z are in pixels
// around the centre of the subject, with positive z pointing away from the eye.
export const sculptures = `
uniform float chapter, phase;
uniform vec3 handoff;
const float tau=6.2831853;

// Hash the original position, so all the particles follow repeatable paths
// and a point stays on the same fold when the animation changes direction.
vec3 random3(vec3 p){
  vec3 q=fract(p*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yxz+33.33);
  return fract((q.xxy+q.yxx)*q.zyx);
}
mat2 rotate2(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}

vec3 fold(vec3 id,float turn,float shape,out float light,out float hue){
  float u=id.x;
  float v=id.y;
  float edge=min(min(u,1.-u),min(v,1.-v));
  // Outline the free edges independently of which page the point lands on.
  float border=fract(id.z*29.42);
  if(border<.095) v=step(.0475,border);
  float seam=1.-smoothstep(.0,.016,edge);
  float line=fract(v*44.);
  v-=line*.019;
  light=.4+seam*.66+.28*(1.-line);
  hue=v;
  vec3 p;
  if(shape<.5){
    // A dart folded along its central keel. The wings bank into the turn.
    vec3 nose=vec3(228.,-161.,-62.);
    vec3 a=vec3(-255.,-21.,-122.);
    vec3 b=vec3(-75.,42.,-18.);
    float face=fract(id.z*9.);
    if(face<.15){
      a=b; b=vec3(-59.,160.,4.);
      light*=.55;
    }else if(face<.27){
      a=vec3(-59.,160.,4.); b=vec3(4.,81.,42.);
      light*=.85;
    }else if(face<.66){
      a=vec3(-27.,65.,16.); b=vec3(127.,196.,162.);
      light*=1.25;
    }
    p=mix(mix(a,b,v),nose,1.-sqrt(u));
    hue=.5+p.z*.0035;
    p.xy=rotate2(-.05+turn*.25)*p.xy;
    p.x+=turn*115.;
    p.y-=turn*74.;
  }else if(shape<1.5){
    // Three sheets fly past in sequence, with a glint chasing the leading edge.
    float layer=floor(id.z*3.)-1.;
    float slide=turn*.84+layer*.31;
    p=vec3((u-.5)*363.,layer*99.,(v-.5)*240.);
    p.y+=sin(u*4.4+slide*3.6)*32.+(v-.5)*18.;
    p.y-=turn*116.;
    p.x+=layer*22.+turn*58.;
    p.xz=rotate2(.39+slide*.2)*p.xz;
    p.yz=rotate2(-.44)*p.yz;
    hue=.42+layer*.24+u*.28;
    light*=.66+smoothstep(.79,.98,cos(u*5.-slide*6.))*.9;
  }else if(shape<2.5){
    // Mortarboard, curved band and swinging tassel over the practice tablet.
    float a=u*tau;
    if(id.z<.57){
      p=vec3((u-.5)*300.,-45.,(v-.5)*300.);
      p.xz=rotate2(.7854)*p.xz;
    }else if(id.z<.89){
      p=vec3(102.*cos(a),-36.+v*98.+14.*cos(a*2.),94.*sin(a));
      light*=.8;
    }else{
      float r=4.+smoothstep(.6,1.,v)*10.;
      p=vec3(169.+r*cos(a)+turn*v*45.,-35.+v*159.,22.+r*sin(a));
      light*=1.25;
    }
    p.yz=rotate2(-.36)*p.yz;
    p.xy=rotate2(.06+turn*.27)*p.xy;
  }else if(shape<3.5){
    // A standing wave travelling around the rim of the lamp.
    float a=u*tau;
    float beat=turn*6.;
    float ripple=sin(a*3.+beat)+.52*cos(a*5.-beat);
    float r=158.+(v-.5)*77.+ripple*31.;
    p=vec3(cos(a)*r,sin(a)*r,83.*sin(a*2.-beat)+65.*cos(v*3.+a*3.+beat));
    p.yz=rotate2(.48)*p.yz;
    p.xy=rotate2(-.32+turn)*p.xy;
    light=.36+.54*pow(abs(ripple)*.65,2.)+seam*.62;
    hue=.5+.47*sin(a*2.+v*2.+beat);
  }else{
    // A hollow delivery pin hovering over its landing ring.
    float a=u*tau;
    if(id.z<.82){
      float arc=abs(cos(a));
      float radius=sin(a)>.53?214./(sin(a)+1.52*arc):117.;
      float r=57.+v*(radius-57.);
      p=vec3(cos(a)*r,sin(a)*r-70.,19.*sin(id.z*71.));
    }else{
      float r=78.+v*51.;
      p=vec3(cos(a)*r,178.+sin(a)*26.,sin(a)*r);
      light*=.56;
    }
    p*=.87;
  }
  p.xz=rotate2(turn*.72)*p.xz;
  return p;
}

// Two tapered light trails orbit the subject at different depths. Their
// brightest points sweep along the curve instead of fading in all at once.
vec3 trail(vec3 id,float turn,float shape,out float light,out float hue){
  float lane=step(.5,id.z);
  float u=id.x;
  float v=fract(id.z*2.);
  float a=5.3*u+turn*3.1+shape*1.43+3.14159*lane;
  float width=sin(u*3.14159);
  float r=297.+74.*(u-.5)+24.*sin(a*2.+v*.8)+41.*v*v;
  vec3 p=vec3(cos(a)*r,86.*(u-.5)+width*(id.y-.5)*v*v*88.,sin(a)*r);
  p.yz=rotate2(.28+.13*sin(shape+turn))*p.yz;
  p.xy=rotate2(-.32+turn*.31)*p.xy;
  hue=lane*.74+v*.26;
  light=(.22+u*u)*(1.-v*.8)*width;
  return p;
}

vec3 sculpture(vec3 id,float seed,float turn,float shape,out float light,out float hue){
  if(seed<.52) return fold(id,turn,shape,light,hue);
  if(seed<.82) return trail(id,turn,shape,light,hue);
  // A small fraction of the scan passes in front of the lens.
  vec3 p=vec3((id.xy-.5)*vec2(1010.,760.),(id.z-.66)*950.);
  p.xy=rotate2(turn*.68)*p.xy;
  hue=id.z;
  light=.06+.49*pow(id.y,9.);
  return p;
}
`
