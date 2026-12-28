// The 3D background: the initials HP, cut like gems. They follow the mouse, shatter while the
// visitor scrolls, and rebuild as a new shape for each section. Elements with data-mark
// decide where the initials are drawn.
import { useEffect, useRef } from 'react';
import { calm } from '../theme';
import { fragment, vertex } from './shader';
import * as shapes from './shapes';

const SECTIONS = ['why-me', 'experience', 'skills', 'projects', 'education', 'contact'];
const SHAPE_OF = ['mark', 'vortex', 'vortex', 'ring', 'ring', 'mark'];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const follow = (now, goal, speed, dt) => now + (goal - now) * (1 - Math.exp(-speed * dt));

function program(gl) {
  const p = gl.createProgram();
  [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(p, s);
  });
  gl.linkProgram(p);
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}

// Turn around x, then y, then z (one column after another, as WebGL wants it)
function turn(x, y, z = 0) {
  const [a, b, c, d, e, f] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)];
  return [c * e, c * f, -d, b * d * e - a * f, b * d * f + a * e, b * c, a * d * e + b * f, a * d * f - b * e, a * c];
}

function start(canvas, projectCount, wait) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  const prog = gl && program(gl);
  if (!prog) { canvas.style.display = 'none'; return { stop() {}, setProjects() {} }; } // the page works without it
  gl.useProgram(prog);
  gl.enable(gl.DEPTH_TEST);

  const buffer = (data) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return b;
  };
  const buffers = {
    scatter: buffer(shapes.scatter()),
    mark: buffer(shapes.mark()),
    vortex: buffer(shapes.vortex()),
    ring: buffer(shapes.ring(projectCount)),
  };
  const attribute = (name, size, stride, offset) => {
    const at = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, stride, offset);
  };
  const useShape = (side, name) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]);
    ['', 'Centre', 'Face'].forEach((part, i) => attribute(side + part, 3, 36, i * 12));
  };
  const seeds = new Float32Array(shapes.COUNT * 12); // the three corners of a triangle share a seed
  for (let t = 0; t < shapes.COUNT; t += 1) {
    const seed = [0, 0, 0, 0].map(Math.random);
    [0, 4, 8].forEach((k) => seeds.set(seed, t * 12 + k));
  }
  buffer(seeds);
  attribute('aSeed', 4, 0, 0);
  const places = {};
  const u = (name) => (places[name] ||= gl.getUniformLocation(prog, name));

  let W = 1; let H = 1;
  const resize = () => {
    W = canvas.clientWidth || 1; H = canvas.clientHeight || 1;
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(5e6 / (W * H))); // at most 5 million pixels
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(u('uAspect'), W / H);
  };

  let page; // the page colour, from index.css
  const readColors = () => {
    const css = getComputedStyle(document.documentElement);
    const rgb = (name) => css.getPropertyValue(name).split(',').map((v) => Number(v) / 255);
    page = rgb('--bg-rgb');
    gl.uniform3f(u('uPage'), ...page);
    gl.uniform3f(u('uHot'), ...rgb('--hot-rgb'));
  };

  const still = calm();
  const hero = document.getElementById(SECTIONS[0]);
  const marks = [...document.querySelectorAll('[data-mark]')];
  const pointer = { x: 0, y: 0 }; const look = { x: 0, y: 0 };
  let shockAt = -1e9; let shock = [0, 0];
  let position = 0; let burst = 0; let time = 0; let last = 0; let frame = 0;

  const onMove = (e) => { pointer.x = (e.clientX / W) * 2 - 1; pointer.y = 1 - (e.clientY / H) * 2; };
  const onClick = (e) => {
    if (!e.clientX && !e.clientY) return; // pressed with the keyboard
    onMove(e);
    shock = [pointer.x * (W / H), pointer.y];
    shockAt = time;
  };

  // Where a shape is drawn: x, y, scale, brightness. The screen is 2 high and 2 * aspect wide.
  const view = (index) => {
    const aspect = W / H;
    if (SHAPE_OF[index] === 'mark') {
      const box = marks[index ? 1 : 0].getBoundingClientRect();
      const x = ((box.left + box.width / 2) / W) * 2 - 1; const y = 1 - ((box.top + box.height / 2) / H) * 2;
      return [x * aspect, y, Math.min(box.width / H / 1.12, box.height / H / 0.74), 1];
    }
    if (SHAPE_OF[index] === 'vortex') return [0, 0, Math.max(aspect * 0.62, 0.9), 0.26];
    return [0, 0.05, Math.max(aspect * 0.62, 0.66), 0.42];
  };
  const turned = (shape) => {
    if (shape === 'mark') return turn(-look.y * 0.4 + Math.sin(time * 0.7) * 0.06, look.x * 0.75 + Math.sin(time * 0.5) * 0.2 + burst * 1.6);
    if (shape === 'vortex') return turn(time * 0.22 + position * 2, 0.12);
    if (shape === 'ring') return turn(0.38, time * 0.16 + position * 2.4, -0.16);
    return turn(0, 0);
  };

  const sectionPosition = () => SECTIONS.slice(1).reduce((at, id) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top ?? 1e9;
    return at + clamp((H * 0.95 - top) / (H * 0.75), 0, 1);
  }, 0);

  const draw = (now) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (!still) time += dt;

    const scrolled = Number(hero.style.getPropertyValue('--p')) || 0; // see useScrollEffects.js
    position = still ? Math.round(sectionPosition()) : follow(position, sectionPosition(), 7, dt);
    look.x = follow(look.x, pointer.x, 6, dt); look.y = follow(look.y, pointer.y, 6, dt);
    burst = still || position > 1 ? 0 : follow(burst, clamp(scrolled * 1.5, 0, 1), 9, dt); // only the initials in the hero shatter

    const index = clamp(Math.floor(position), 0, SECTIONS.length - 2);
    let mix = clamp(position - index, 0, 1);
    let from = SHAPE_OF[index]; const to = SHAPE_OF[index + 1];
    let viewFrom = view(index); let viewTo = view(index + 1); let next = to;

    const waking = still ? 1 : clamp((time - wait) / 1.5, 0, 1);
    if (waking < 1 && position < 0.05) { // shards fly together and form the initials
      from = 'scatter'; next = 'mark'; mix = waking; viewTo = viewFrom; viewFrom = [0, 0, 1, 0.9];
    }

    gl.clearColor(...page, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); // eslint-disable-line no-bitwise
    useShape('aFrom', from); useShape('aTo', next);
    gl.uniformMatrix3fv(u('uTurnFrom'), false, turned(from));
    gl.uniformMatrix3fv(u('uTurnTo'), false, turned(next));
    gl.uniform4f(u('uViewFrom'), ...viewFrom);
    gl.uniform4f(u('uViewTo'), ...viewTo);
    gl.uniform1f(u('uMix'), mix);
    gl.uniform1f(u('uBurst'), index ? 0 : burst * (1 - mix));
    gl.uniform1f(u('uShock'), still ? 1 : clamp((time - shockAt) / 1.1, 0, 1));
    gl.uniform2f(u('uShockAt'), ...shock);
    gl.drawArrays(gl.TRIANGLES, 0, shapes.COUNT * 3);
  };

  const loop = (now) => { draw(now); frame = requestAnimationFrame(loop); };
  const once = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); };

  const events = still
    ? [['scroll', once], ['resize', () => { resize(); once(); }], ['themechange', () => { readColors(); once(); }]]
    : [['resize', resize], ['themechange', readColors], ['pointermove', onMove], ['click', onClick]];
  events.forEach(([name, run]) => window.addEventListener(name, run, { passive: true }));

  resize();
  readColors();
  last = performance.now();
  if (still) once(); else frame = requestAnimationFrame(loop);

  return {
    stop() {
      cancelAnimationFrame(frame);
      events.forEach(([name, run]) => window.removeEventListener(name, run));
    },
    setProjects(n) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.ring);
      gl.bufferData(gl.ARRAY_BUFFER, shapes.ring(n), gl.STATIC_DRAW);
    },
  };
}

export default function Vision({ projectCount, wait }) {
  const ref = useRef(null);
  const vision = useRef(null);
  const projects = useRef(projectCount);
  const firstWait = useRef(wait);

  useEffect(() => {
    const canvas = ref.current;
    vision.current = start(canvas, projects.current, firstWait.current);
    // Phones may drop the graphics while the page is in the background.
    const lost = (e) => { e.preventDefault(); vision.current.stop(); };
    const restored = () => { vision.current = start(canvas, projects.current, 0); };
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    return () => {
      vision.current.stop();
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
    };
  }, []);

  useEffect(() => {
    if (projects.current === projectCount) return;
    projects.current = projectCount;
    vision.current.setProjects(projectCount);
  }, [projectCount]);

  return <canvas ref={ref} className="vision" aria-hidden="true" />;
}
