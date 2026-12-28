// The shapes the points of light form. Every shape has the same number of points, so any
// shape can turn into any other. Each point is x, y, z, kind (see shader.js for the kinds).
const rand = (min = 0, max = 1) => min + Math.random() * (max - min);
const bell = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1; // mostly near 0

function fill(count, point) {
  const data = new Float32Array(count * 4);
  for (let i = 0; i < count; i += 1) data.set(point(i), i * 4);
  return data;
}

const pick = (...options) => { // [share, make], ...
  let roll = Math.random();
  for (const [share, make] of options) { roll -= share; if (roll < 0) return make(); }
  return options[0][1]();
};

const FIBRES = Array.from({ length: 150 }, () => [rand(0, Math.PI * 2), rand(0.4, 1), rand(-0.5, 0.5)]);

export const eye = (count) => fill(count, () => pick(
  [0.5, () => { // iris: wavy fibres running out from the pupil
    const [angle, reach, bend] = FIBRES[Math.floor(Math.random() * FIBRES.length)];
    const n = Math.random() < 0.25 ? rand(0.1, 0.32) : rand() ** 0.8 * (0.55 + 0.45 * reach);
    const a = angle + bend * n * 0.4 + bell() * 0.018;
    const r = 0.15 + n * 0.27;
    return [Math.cos(a) * r, Math.sin(a) * r, 0, 0];
  }],
  [0.05, () => { const a = rand(0, Math.PI * 2); const r = 0.415 + bell() * 0.012; return [Math.cos(a) * r, Math.sin(a) * r, 0, 0]; }],
  [0.1, () => [rand(-1, 1), bell() * 0.014, 0, 1]], // upper lid
  [0.05, () => [rand(-1, 1), bell() * 0.01, 0, 2]], // lower lid
  [0.12, () => { const lash = Math.floor(rand(0, 46)) / 45; return [lash * 1.86 - 0.93, rand() ** 0.8, bell() * 0.006, 3]; }],
  [0.04, () => [rand(-0.92, 1.02), bell() * 0.02, 0, 4]], // crease above the lid
  [0.06, () => [rand(-3, 3), rand(-1.6, 1.6), rand(-0.5, 0.5), 5]], // dust
  [0.03, () => { const x = rand(-0.95, 0.95); return [x, rand(-0.36, 0.5), 0, 6]; }],
  [0.01, () => { const a = rand(0, Math.PI * 2); const r = Math.sqrt(rand()) * 0.034; return [Math.cos(a) * r, Math.sin(a) * r, 0, 7]; }],
  [0.04, () => { const a = rand(0, Math.PI * 2); const r = Math.sqrt(rand()); return [Math.cos(a) * r, Math.sin(a) * r, 0, 8]; }],
));

export const scatter = (count) => fill(count, () => [rand(-3, 3), rand(-1.6, 1.6), rand(-1, 1), 5]);

export const wave = (count) => fill(count, () => { // the signal: live streams and telemetry
  const line = Math.floor(rand(0, 26)) / 25;
  return [rand(-2.1, 2.1), bell() * 0.008, line * 2 - 1, 10];
});

export const network = (count) => {
  const layers = [5, 8, 11, 8, 4].map((n, layer) => Array.from({ length: n }, (_, i) => [
    (layer - 2) * 0.82, ((i + 0.5) / n - 0.5) * (0.9 + n * 0.09), rand(-0.35, 0.35),
  ]));
  const any = (list) => list[Math.floor(Math.random() * list.length)];
  return fill(count, () => {
    if (Math.random() < 0.4) {
      const [x, y, z] = any(any(layers));
      const a = rand(0, Math.PI * 2); const r = 0.045 * Math.sqrt(rand());
      return [x + Math.cos(a) * r, y + Math.sin(a) * r, z, 12];
    }
    const l = Math.floor(rand(0, 4));
    const from = any(layers[l]); const to = any(layers[l + 1]); const t = rand();
    return [0, 1, 2].map((k) => from[k] + (to[k] - from[k]) * t).concat(11);
  });
};

export const galaxy = (count, clusters) => { // one bright cluster for every project
  const stars = Array.from({ length: Math.max(1, clusters) }, (_, i) => {
    const t = (i + 0.6) / clusters;
    const a = i * 2.4;
    return [Math.cos(a) * (0.25 + t * 1.1), bell() * 0.08, Math.sin(a) * (0.25 + t * 1.1)];
  });
  return fill(count, (i) => {
    if (Math.random() < 0.38) {
      const s = stars[i % stars.length];
      return [s[0] + bell() * 0.045, s[1] + bell() * 0.045, s[2] + bell() * 0.045, 14];
    }
    const r = rand() ** 0.7 * 1.6;
    const a = Math.floor(rand(0, 3)) * 2.094 + r * 2.6 + bell() * 0.55;
    return [Math.cos(a) * r, bell() * 0.14 * (1.3 - r * 0.6), Math.sin(a) * r, 13];
  });
};

export const helix = (count) => fill(count, () => { // steps climbing upwards
  const t = rand(-1, 1);
  const a = t * 7;
  if (Math.random() < 0.35) {
    const step = Math.round(t * 13) / 13; const b = step * 7; const k = rand(-1, 1);
    return [Math.cos(b) * 0.3 * k, step * 1.2, Math.sin(b) * 0.3 * k, 16];
  }
  const side = Math.random() < 0.5 ? 0 : Math.PI;
  return [Math.cos(a + side) * 0.3 + bell() * 0.015, t * 1.2, Math.sin(a + side) * 0.3 + bell() * 0.015, 15];
});
