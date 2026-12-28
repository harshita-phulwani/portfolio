export const vertex = `
precision highp float;
attribute vec3 aFrom, aFromCentre, aFromFace, aTo, aToCentre, aToFace;
attribute vec4 aSeed;
uniform mat3 uTurnFrom, uTurnTo;
uniform vec4 uViewFrom, uViewTo; // x, y, scale, brightness
uniform float uMix, uAspect, uBurst, uShock;
uniform vec2 uShockAt;
uniform vec3 uPage, uHot;
varying vec3 vColor;

mat3 spin(vec3 k, float a) {
  float c = cos(a), s = sin(a), t = 1.0 - c;
  return mat3(t*k.x*k.x + c, t*k.x*k.y + s*k.z, t*k.x*k.z - s*k.y,
              t*k.x*k.y - s*k.z, t*k.y*k.y + c, t*k.y*k.z + s*k.x,
              t*k.x*k.z + s*k.y, t*k.y*k.z - s*k.x, t*k.z*k.z + c);
}

void main() {
  vec3 way = aSeed.yzw * 2.0 - 1.0;
  float m = smoothstep(aSeed.x * 0.5, aSeed.x * 0.5 + 0.5, uMix);
  float fly = sin(m * 3.1416); // shards leave one shape and land in the next

  vec3 from = uTurnFrom * aFromCentre * uViewFrom.z + vec3(uViewFrom.xy, 0.0);
  vec3 to = uTurnTo * aToCentre * uViewTo.z + vec3(uViewTo.xy, 0.0);
  vec3 centre = mix(from, to, m) + fly * way * vec3(1.1, 0.8, 0.9);
  centre += uBurst * (0.5 + aSeed.y * 1.7) * ((from - vec3(uViewFrom.xy, 0.0)) * 1.5 + way * vec3(0.5, 0.4, 1.1));

  float wave = 0.0;
  if (uShock < 1.0) { // the blast after a click
    vec2 away = centre.xy - uShockAt;
    float off = (length(away) - uShock * 3.0) * 4.5;
    wave = exp(-off * off) * (1.0 - uShock);
    centre.xy += normalize(away + 0.0001) * wave * 0.22;
    centre.z += wave * 0.35;
  }

  mat3 tumble = spin(normalize(way + 0.001), (fly * 5.0 + uBurst * 4.0 + wave * 2.0) * way.x);
  vec3 at = centre + tumble * mix(uTurnFrom * (aFrom - aFromCentre) * uViewFrom.z, uTurnTo * (aTo - aToCentre) * uViewTo.z, m);
  vec3 face = normalize(tumble * mix(uTurnFrom * aFromFace, uTurnTo * aToFace, m) + 0.0001);
  if (face.z < 0.0) face = -face;

  // Flat light in a few steps, like a drawing
  float light = max(dot(face, normalize(vec3(-0.5, 0.65, 0.6))), 0.0);
  light = floor(light * 5.0 + aSeed.z * 0.45) / 5.0;
  vec3 color = mix(uHot * (0.2 + 0.88 * light), vec3(1.0, 0.95, 0.9), step(0.99, light) * 0.85);
  float shown = mix(uViewFrom.w, uViewTo.w, m) * clamp(1.0 + at.z * 0.45, 0.12, 1.0);
  vColor = mix(uPage, color, shown);

  float w = max(1.0 - at.z * 0.34, 0.2);
  gl_Position = vec4(at.x / uAspect, at.y, -at.z * 0.2 * w, w);
}`;

export const fragment = `
precision mediump float;
varying vec3 vColor;
void main() { gl_FragColor = vec4(vColor, 1.0); }`;
