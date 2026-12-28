// The points of light behind the page: an eye that follows the visitor, and turns into a
// different shape for each section. Elements with data-eye decide where the eye is drawn.
import { useEffect, useRef } from 'react';
import { calm, getTheme } from '../theme';
import { fragment, vertex } from './shader';
import * as shapes from './shapes';

const SECTIONS = ['why-me', 'experience', 'skills', 'projects', 'education', 'contact'];
const SHAPE_OF = ['eye', 'wave', 'network', 'galaxy', 'helix', 'eye'];
const PUPIL = 0.15;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const ease = (t) => t * t * (3 - 2 * t);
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

function start(canvas, projectCount) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  const prog = gl && program(gl);
  if (!prog) { canvas.style.display = 'none'; return { stop() {}, setProjects() {} }; } // the page works without it
  gl.useProgram(prog);

  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  const total = small ? 12000 : 26000;
  let count = total;

  const buffer = (data) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return b;
  };
  const buffers = {
    scatter: buffer(shapes.scatter(total)),
    eye: buffer(shapes.eye(total)),
    wave: buffer(shapes.wave(total)),
    network: buffer(shapes.network(total)),
    galaxy: buffer(shapes.galaxy(total, projectCount)),
    helix: buffer(shapes.helix(total)),
  };
  const attribute = (name, b) => {
    const at = gl.getAttribLocation(prog, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 4, gl.FLOAT, false, 0, 0);
  };
  attribute('aSeed', buffer(Float32Array.from({ length: total * 4 }, Math.random)));
  const places = {};
  const u = (name) => (places[name] ||= gl.getUniformLocation(prog, name));

  let W = 1; let H = 1;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth || 1; H = canvas.clientHeight || 1;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(u('uPx'), dpr * clamp(Math.sqrt(W * H) / 620, 1, 2.6) * 1.15);
    gl.uniform1f(u('uAspect'), W / H);
  };

  // ---- Colours: taken from the theme in index.css ----
  let colors; let goal;
  const readColors = () => {
    const css = getComputedStyle(document.documentElement);
    const rgb = (name) => css.getPropertyValue(name).split(',').map((v) => Number(v) / 255);
    const light = getTheme() === 'light';
    const pair = [rgb('--teal-rgb'), rgb('--violet-rgb')];
    if (light) pair.reverse(); // the iris runs orange, magenta, ultraviolet
    goal = [...rgb('--navy-rgb'), ...pair.flat(), ...rgb('--spark-rgb'), ...rgb('--off-white-rgb'), light ? 1 : 0];
    colors ||= goal.slice();
  };

  // ---- What the visitor does ----
  const still = calm();
  const pointer = { x: 0, y: 0, seen: -1e9 }; // in pixels
  const gaze = { x: 0, y: 0, idleX: 0, idleY: 0, nextIdle: 0 };
  let dilate = false; let pupil = PUPIL;
  let blinkAt = -1e9; let nextBlink = 6; let shockAt = -1e9; let shock = [0, 0];
  let position = 0; let wasAtEnd = false;
  let time = 0; let last = 0; let frame = 0; let slow = 0;

  const onMove = (e) => {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = time;
    dilate = Boolean(e.target.closest?.('[data-dilate]'));
  };
  const onClick = (e) => {
    if (!e.clientX && !e.clientY) return; // pressed with the keyboard
    shock = [(e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2];
    shockAt = time;
    if (!e.target.closest?.('a, button, input')) blinkAt = time;
  };
  const onFocus = (e) => { // the eye also follows people who use the keyboard
    if (!e.target.matches?.(':focus-visible')) return;
    const box = e.target.getBoundingClientRect();
    pointer.x = box.left + box.width / 2; pointer.y = box.top + box.height / 2; pointer.seen = time;
    dilate = e.target.matches('[data-dilate]');
  };
  const blink = () => { blinkAt = time; };

  // ---- Where each shape is drawn ----
  const eyes = [...document.querySelectorAll('[data-eye]')];
  const view = (index) => {
    const aspect = W / H;
    const shape = SHAPE_OF[index];
    if (shape === 'eye') {
      const box = eyes[index ? 1 : 0].getBoundingClientRect();
      const half = Math.min(box.width * 0.47, box.height / 1.06);
      return [((box.left + box.width / 2) / W) * 2 - 1, 1 - ((box.top + box.height * 0.7) / H) * 2, half / (H / 2), 1];
    }
    if (shape === 'wave') return [0, -0.35, Math.max(aspect, 0.9) * 0.54, 0.6];
    if (shape === 'network') return [0, 0, Math.max(aspect * 0.58, 0.62), 0.5];
    if (shape === 'galaxy') return [0, 0, Math.max(aspect * 0.62, 0.7), 0.5];
    return [aspect > 1.2 ? 0.84 : 0.72, 0, 1, 0.55];
  };

  const sectionPosition = () => {
    let at = 0;
    SECTIONS.forEach((id, i) => {
      if (!i) return;
      const top = document.getElementById(id)?.getBoundingClientRect().top ?? 1e9;
      at += clamp((H * 0.95 - top) / (H * 0.7), 0, 1);
    });
    return at;
  };

  const draw = (now) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (!still) time += dt;

    position = still ? Math.round(sectionPosition()) : follow(position, sectionPosition(), 7, dt);
    let index = clamp(Math.floor(position), 0, SECTIONS.length - 2);
    let mix = clamp(position - index, 0, 1);
    let from = SHAPE_OF[index]; let to = SHAPE_OF[index + 1];
    let viewFrom = view(index); let viewTo = view(index + 1);

    const waking = still ? 1 : clamp((time - 0.15) / 1.5, 0, 1);
    if (waking < 1 && position < 0.05) { // the points gather into a closed eye
      from = 'scatter'; to = 'eye'; mix = waking; viewTo = viewFrom;
    }

    // Eyelids: open after waking, then blink now and then.
    let open = still ? 1 : ease(clamp((time - 1.45) / 0.55, 0, 1));
    if (time > 1.5 && time < 1.75) open *= 0.75;
    if (time > nextBlink) { blinkAt = time; nextBlink = time + 3.5 + Math.random() * 4; }
    const since = time - blinkAt;
    if (since < 0.36) open *= since < 0.12 ? 1 - ease(since / 0.12) : ease((since - 0.12) / 0.24);
    const atEnd = position > 4.9;
    if (atEnd && !wasAtEnd) blinkAt = time + 0.5; // a wink at the end
    wasAtEnd = atEnd;

    // Gaze: follow the visitor, or look around when nothing moves.
    const [cx, cy, scale] = index > 2 ? viewTo : viewFrom;
    let gx = gaze.idleX; let gy = gaze.idleY;
    if (time - pointer.seen < 4) {
      const dx = (pointer.x / W) * 2 - 1 - cx; const dy = 1 - (pointer.y / H) * 2 - cy;
      const reach = Math.hypot(dx * (W / H), dy) / scale;
      const pull = Math.min(1, reach / 1.1) / (reach || 1) / scale;
      gx = dx * (W / H) * pull * 0.3; gy = dy * pull * 0.15;
    } else if (time > gaze.nextIdle) {
      gaze.idleX = (Math.random() - 0.5) * 0.5; gaze.idleY = (Math.random() - 0.6) * 0.16;
      gaze.nextIdle = time + 0.7 + Math.random() * 2;
    }
    if (still) { gx = 0; gy = 0; }
    gaze.x = follow(gaze.x, gx, 11, dt); gaze.y = follow(gaze.y, gy, 11, dt);
    pupil = follow(pupil, dilate ? 0.235 : PUPIL + (still ? 0 : Math.sin(time * 1.3) * 0.006), 6, dt);

    colors = colors.map((c, i) => (still ? goal[i] : follow(c, goal[i], 14, dt)));
    const light = colors[15] > 0.5;
    gl.clearColor(colors[0], colors[1], colors[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); // overlapping points glow brighter on dark, and print deeper on light

    attribute('aFrom', buffers[from]);
    attribute('aTo', buffers[to]);
    gl.uniform1f(u('uTime'), time);
    gl.uniform1f(u('uGrow'), Math.sqrt(total / count)); // fewer points are drawn larger
    gl.uniform1f(u('uMix'), mix);
    gl.uniform1f(u('uOpen'), open);
    gl.uniform1f(u('uPupil'), pupil);
    gl.uniform1f(u('uLight'), light ? 1 : 0);
    gl.uniform1f(u('uShock'), still ? 1 : clamp((time - shockAt) / 1.3, 0, 1));
    gl.uniform2f(u('uShockAt'), shock[0], shock[1]);
    gl.uniform2f(u('uGaze'), gaze.x, gaze.y);
    gl.uniform2f(u('uPointer'), (pointer.x / W) * 2 - 1, time - pointer.seen < 4 && !still ? 1 - (pointer.y / H) * 2 : 9);
    gl.uniform2f(u('uFade'), viewFrom[3], viewTo[3]);
    gl.uniform3f(u('uViewFrom'), viewFrom[0], viewFrom[1], viewFrom[2]);
    gl.uniform3f(u('uViewTo'), viewTo[0], viewTo[1], viewTo[2]);
    ['uTeal', 'uViolet', 'uSpark', 'uInk'].forEach((name, i) => gl.uniform3f(u(name), ...colors.slice(3 + i * 3, 6 + i * 3)));
    if (light && count > total * 0.4) { // washes of colour, skipped on very slow devices
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1f(u('uWash'), 1);
      gl.drawArrays(gl.POINTS, 0, count);
    }
    if (light) gl.blendFunc(gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA); else gl.blendFunc(gl.ONE, gl.ONE);
    gl.uniform1f(u('uWash'), 0);
    gl.drawArrays(gl.POINTS, 0, count);

    // Fewer points on devices that can't keep up.
    slow = dt > 0.028 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 45 && count > 8000) { count = Math.round(count * 0.7); slow = 0; }
  };

  const loop = (now) => { draw(now); frame = requestAnimationFrame(loop); };
  const once = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); };

  const events = still
    ? [['scroll', once], ['resize', () => { resize(); once(); }], ['themechange', () => { readColors(); once(); }]]
    : [['resize', resize], ['themechange', readColors], ['blink', blink], ['pointermove', onMove], ['pointerdown', onMove], ['click', onClick], ['focusin', onFocus]];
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
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.galaxy);
      gl.bufferData(gl.ARRAY_BUFFER, shapes.galaxy(total, n), gl.STATIC_DRAW);
    },
  };
}

export default function Vision({ projectCount }) {
  const ref = useRef(null);
  const vision = useRef(null);
  const projects = useRef(projectCount);

  useEffect(() => {
    const canvas = ref.current;
    vision.current = start(canvas, projects.current);
    // Phones may drop the graphics while the page is in the background.
    const lost = (e) => { e.preventDefault(); vision.current.stop(); };
    const restored = () => { vision.current = start(canvas, projects.current); };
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
