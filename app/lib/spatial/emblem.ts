// The room and service symbols use the same particle IDs. Keep the outer
// loop in world space so orbiting the room reveals the folds behind the core.
export const emblem = /* glsl */ `
vec3 emblemPoint(vec3 id, float time, out vec3 tint, out float light) {
  float a = tau*id.x + time*.23;
  float v = id.y;
  float phase = 3.*a + time*.63;
  vec2 axis = vec2(sin(a),cos(a));
  vec3 p;
  if(id.z < .66) {
    // A six-lobed harmonic softens the corners of the MCTL hex. As the
    // ribbon turns, it opens into a translucent sheet between two fine edges.
    float s = cos(v*tau*.5);
    float r = .36 + .008*cos(6.*a);
    float roll = time*.62 + .25;
    r += s*.039*cos(2.*a-time*.64);
    p = vec3(axis*r,.038*sin(phase));
    p.xz = rotate2(.62*s*cos(roll))*p.xz;
    p.yz = rotate2(.68*s*sin(roll))*p.yz;
    float gleam = pow(.5+.5*cos(2.*a-1.7*time+s),5.);
    tint = mix(vec3(.29,.9,1.),vec3(.73,.63,1.),.5+.5*cos(a+time*.43+s));
    light = (.14+.23*gleam)*(.78+1.3*p.z);
  } else if(id.z < .84) {
    float r = .15 + .017*cos(v*tau*.5);
    p = vec3(axis*r, .025*cos(v*tau*.5)+.015*sin(2.*a+time));
    p.yz = rotate2(.6*sin(.95*time+.7))*p.yz;
    p.xz = rotate2(.69*cos(.71*time))*p.xz;
    tint = vec3(.52,.94,1.);
    light = .11+.075*sin(a+time);
  } else if(id.z < .92) {
    p = vec3(axis*.041*sqrt(v),.041*sqrt(1.-v));
    tint = vec3(.84,1.,1.);
    light = .105;
  } else {
    // A few pinpoints peel away from the outer sweep and fade as they drift.
    float age = fract(v+time*.13);
    p = vec3(axis*(.34+.19*age),.25*sin(phase+tau*id.z*23.));
    tint = vec3(.58,.85,1.);
    light = 1.9*pow(fract(id.z*178.),8.)*sin(age*tau*.5);
  }
  return p;
}
`
