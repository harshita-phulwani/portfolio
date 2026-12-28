export const vertex = `
precision highp float;
attribute vec4 aFrom, aTo, aSeed;
uniform float uTime, uMix, uOpen, uPupil, uAspect, uPx, uShock, uLight, uWash, uGrow;
uniform vec2 uGaze, uPointer, uShockAt, uFade; // uFade: brightness of the two shapes
uniform vec3 uViewFrom, uViewTo; // centre x, centre y, scale
uniform vec3 uTeal, uViolet, uSpark, uInk;
varying vec4 vColor;

vec3 color; float size; float alpha;

float lid(float x, float top) {
  float ax = min(abs(x), 1.0);
  float shut = -0.2 * (1.0 - ax * ax);
  float open = top > 0.5 ? 0.56 * (1.0 - pow(ax, 2.3)) : -0.37 * (1.0 - ax * ax);
  return mix(shut, open, uOpen);
}

vec2 underLids(vec2 p) { return vec2(p.x, clamp(p.y, lid(p.x, 0.0), lid(p.x, 1.0))); }

vec2 spin(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(p.x * c - p.y * s, p.x * s + p.y * c); }

vec2 place(vec4 p) {
  float kind = p.w;
  vec3 s = aSeed.yzw;
  size = 1.0 + s.x * 1.1; alpha = 0.75; color = uTeal;

  if (kind < 0.5) { // iris
    float n = clamp((length(p.xy) - 0.15) / 0.27, 0.0, 1.0);
    vec2 at = uGaze + normalize(p.xy) * (uPupil + n * (0.42 - uPupil));
    color = mix(uSpark, uTeal, smoothstep(0.05, 0.34, n + (s.y - 0.5) * 0.16));
    color = mix(color, uViolet, smoothstep(0.5, 0.95, n));
    alpha = (0.45 + s.z * 0.55) * (1.0 - uLight * 0.35);
    vec2 shown = underLids(at);
    if (abs(shown.y - at.y) > 0.001) alpha *= 0.35;
    return shown;
  }
  if (kind < 1.5) { color = mix(uInk, uTeal, 0.25); alpha = 0.85; return vec2(p.x, lid(p.x, 1.0) + p.y); }
  if (kind < 2.5) { color = uViolet; alpha = 0.55; return vec2(p.x, lid(p.x, 0.0) + p.y); }
  if (kind < 3.5) { // lashes
    float own = fract(sin(floor(p.x * 60.0) * 12.99) * 437.5); // every lash is a little different
    float reach = p.y * (0.09 + 0.15 * (1.0 - p.x * p.x) + 0.06 * max(p.x, 0.0)) * (0.7 + own * 0.6);
    vec2 way = normalize(vec2(p.x * 0.8 + (own - 0.5) * 0.35, mix(-0.8, 1.0, uOpen)));
    color = uInk; alpha = 0.85 * (1.0 - p.y * 0.55); size *= 1.1 - p.y * 0.4;
    return vec2(p.x + p.z, lid(p.x, 1.0)) + way * reach + vec2(sign(p.x) * (0.03 + 0.09 * abs(p.x)) * p.y * p.y, 0.0);
  }
  if (kind < 4.5) { color = uViolet; alpha = 0.4; return vec2(p.x, lid(p.x, 1.0) + 0.05 + 0.12 * (1.0 - p.x * p.x) + p.y); }
  if (kind < 5.5) { // dust
    color = s.x > 0.6 ? uViolet : uTeal; alpha = 0.16 + 0.3 * s.y * (0.5 + 0.5 * sin(uTime * (0.4 + s.z) + s.x * 40.0));
    return p.xy + 0.06 * vec2(sin(uTime * 0.2 + s.y * 30.0), cos(uTime * 0.17 + s.z * 30.0));
  }
  if (kind < 6.5) { color = uInk; alpha = 0.18; return underLids(p.xy); }
  vec2 glint = uGaze * 0.8 + vec2(-0.075, 0.085);
  if (kind < 7.5) { color = uInk; alpha = (1.0 - uLight) * step(0.4, uOpen); return underLids(glint + p.xy); }
  if (kind < 8.5) { // a dark pupil, only needed on the light page
    vec2 at = uGaze + p.xy * uPupil * 0.96;
    color = uInk; size *= 2.4; alpha = uLight * step(0.036, distance(at, glint));
    return underLids(at);
  }

  if (kind < 10.5) { // wave
    float y = p.y + sin(p.x * 2.6 + uTime * 0.7 + p.z * 2.2) * 0.13 + sin(p.x * 6.0 - uTime * 1.1 + p.z * 5.0) * 0.05;
    color = mix(uTeal, uViolet, p.z * 0.5 + 0.5); alpha = 0.55 + y * 2.0;
    float depth = 1.0 + p.z * 0.3;
    return vec2(p.x * depth, y * depth - p.z * 0.34);
  }
  if (kind < 12.5) { // neural network, with signals moving through it
    float pulse = smoothstep(0.86, 1.0, sin(p.x * 3.0 - uTime * 2.0 + p.y * 1.5));
    p.xz = spin(p.xz, sin(uTime * 0.18) * 0.3);
    if (kind > 11.5) { color = mix(uViolet, uSpark, pulse); size *= 1.3; alpha -= uLight * 0.3; }
    else { color = mix(uTeal, uSpark, pulse); alpha = 0.22 + pulse * 0.7; }
    return p.xy / (1.0 + p.z * 0.25);
  }
  if (kind < 14.5) { // galaxy
    p.xz = spin(p.xz, uTime * 0.06);
    p.yz = spin(p.yz, 0.62);
    float far = length(p.xyz);
    color = kind > 13.5 ? mix(uSpark, mix(uInk, uTeal, uLight), s.y * 0.7) : mix(uViolet, uTeal, smoothstep(0.2, 1.3, far));
    alpha = kind > 13.5 ? 0.95 - uLight * 0.6 : 0.4; // dense ink turns brown, so use less
    return p.xy / (1.0 + p.z * 0.25);
  }
  p.xz = spin(p.xz, uTime * 0.22);
  color = kind > 15.5 ? uViolet : uTeal; alpha = kind > 15.5 ? 0.35 : 0.7;
  return p.xy / (1.0 + p.z * 0.3);
}

vec2 onScreen(vec2 p, vec3 view) { return view.xy + p * view.z * vec2(1.0 / uAspect, 1.0); }

void main() {
  float m = smoothstep(aSeed.x * 0.45, aSeed.x * 0.45 + 0.55, uMix);
  vec2 from = onScreen(place(aFrom), uViewFrom);
  vec4 look = vec4(color, alpha * uFade.x); float fromSize = size;
  vec2 to = onScreen(place(aTo), uViewTo);
  look = mix(look, vec4(color, alpha * uFade.y), m);

  vec2 at = mix(from, to, m) + sin(m * 3.1416) * (aSeed.yz - 0.5) * vec2(0.5, 0.7);
  vec2 ratio = vec2(uAspect, 1.0);

  vec2 away = (at - uPointer) * ratio; float near = length(away) + 0.0001;
  at += away / near / ratio * exp(-near * near * 45.0) * 0.035;

  if (uShock < 1.0) { // the ripple after a click
    vec2 out_ = (at - uShockAt) * ratio; float d = length(out_) + 0.0001;
    float ring = (d - uShock * 2.4) * 6.0;
    at += out_ / d / ratio * exp(-ring * ring) * 0.16 * (1.0 - uShock);
  }

  gl_Position = vec4(at, 0.0, 1.0);
  gl_PointSize = mix(fromSize, size, m) * uPx * uGrow;
  vColor = look;

  if (uWash > 0.5) { // some points again, large and faint: ink bleeding into the paper
    gl_PointSize = (14.0 + aSeed.w * 22.0) * uPx;
    vColor.a *= 0.08 * smoothstep(0.1, 0.5, distance(look.rgb, uInk));
    if (fract(aSeed.x * 97.0) > 0.22) gl_Position = vec4(9.0, 9.0, 0.0, 1.0);
  }
}`;

export const fragment = `
precision mediump float;
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = vColor.a * smoothstep(0.5, 0.2, d);
  gl_FragColor = vec4(vColor.rgb * a, a);
}`;
