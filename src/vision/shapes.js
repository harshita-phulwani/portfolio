// The shapes behind the page, built from triangles. Every shape has the same number of
// triangles, so any shape can shatter and rebuild itself as any other.
export const COUNT = 1500;

const rand = (min = 0, max = 1) => min + Math.random() * (max - min);
const sub = (a, b) => a.map((v, i) => v - b[i]);
const mid = (...points) => [0, 1, 2].map((i) => points.reduce((sum, p) => sum + p[i], 0) / points.length);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// Splits the largest triangles until there are COUNT of them, then lists for every corner:
// its position, the centre of its triangle, and the direction the triangle faces.
function pack(faces) {
  const list = faces.map(({ points, from }) => {
    const n = cross(sub(points[1], points[0]), sub(points[2], points[0]));
    const size = Math.hypot(...n) || 1;
    const out = dot(n, sub(mid(...points), from)) < 0 ? -1 : 1;
    return { points, size, normal: n.map((v) => (v * out) / size) };
  });
  while (list.length < COUNT) {
    let big = 0;
    for (let i = 1; i < list.length; i += 1) if (list[i].size > list[big].size) big = i;
    const { points, size, normal } = list[big];
    const long = [0, 1, 2].sort((a, b) => Math.hypot(...sub(points[(b + 1) % 3], points[b])) - Math.hypot(...sub(points[(a + 1) % 3], points[a])))[0];
    const [a, b, c] = [points[long], points[(long + 1) % 3], points[(long + 2) % 3]];
    const cut = rand(0.38, 0.62);
    const m = a.map((v, i) => v + (b[i] - v) * cut);
    list[big] = { points: [a, m, c], size: size * cut, normal };
    list.push({ points: [m, b, c], size: size * (1 - cut), normal });
  }
  const data = new Float32Array(COUNT * 27);
  list.slice(0, COUNT).forEach(({ points, normal }, t) => {
    const centre = mid(...points);
    points.forEach((p, k) => data.set([...p, ...centre, ...normal], t * 27 + k * 9));
  });
  return data;
}

const splinter = (at, size) => ({
  points: [0, 1, 2].map(() => at.map((v) => v + rand(-size, size))),
  from: at.map((v) => v + rand(-0.01, 0.01)),
});
const dust = (count) => Array.from({ length: count }, () => splinter([rand(-2.8, 2.8), rand(-1.4, 1.4), rand(-1.4, 0.9)], rand(0.012, 0.05)));

// The initials, cut like gems. Each piece is a convex outline, seen from the front.
const LETTERS = [
  [[-1, -0.62], [-0.7, -0.5], [-0.7, 0.62], [-1, 0.62]],
  [[-0.7, -0.12], [-0.4, 0.02], [-0.4, 0.24], [-0.7, 0.1]],
  [[-0.4, -0.62], [-0.1, -0.62], [-0.1, 0.62], [-0.4, 0.5]],
  [[0.1, -0.62], [0.4, -0.5], [0.4, 0.62], [0.1, 0.62]],
  [[0.4, 0.36], [0.7, 0.36], [0.86, 0.62], [0.4, 0.62]],
  [[0.7, 0.36], [0.86, 0.62], [1, 0.46], [1, 0], [0.86, -0.16], [0.7, 0.08]],
  [[0.4, -0.16], [0.86, -0.16], [0.7, 0.08], [0.4, 0.08]],
];

export function mark() {
  const deep = 0.15;
  const faces = LETTERS.flatMap((outline) => {
    const [x, y] = mid(...outline.map((p) => [...p, 0]));
    return outline.flatMap((a, i) => {
      const b = outline[(i + 1) % outline.length];
      const face = (...points) => ({ points, from: [x, y, 0] });
      return [
        face([...a, deep], [...b, deep], [x, y, deep + 0.09]),
        face([...a, -deep], [...b, -deep], [x, y, -deep - 0.09]),
        face([...a, deep], [...b, deep], [...b, -deep]),
        face([...a, deep], [...b, -deep], [...a, -deep]),
      ];
    });
  });
  return pack([...faces, ...dust(110)]);
}

export const scatter = () => pack(Array.from({ length: COUNT }, () => splinter([rand(-3.4, 3.4), rand(-2.2, 2.2), rand(-2, 1.6)], rand(0.02, 0.07))));

// A tunnel of blades that turns around the page
export const vortex = () => pack(Array.from({ length: COUNT }, () => {
  const x = rand(-2.8, 2.8); const a = rand(0, Math.PI * 2); const r = 0.62 + rand() ** 2 * 0.75;
  const at = (dx, da, dr = 0) => [x + dx, Math.cos(a + da) * (r + dr), Math.sin(a + da) * (r + dr)];
  const long = rand(0.05, 0.3);
  return { points: [at(-long, 0), at(long, 0.02), at(long * 0.4, rand(0.03, 0.1), 0.02)], from: [x, 0, 0] };
}));

// A turning ring with one gem for every project
export function ring(projects) {
  const gems = Array.from({ length: Math.max(1, projects) }, (_, i) => {
    const a = (i / projects) * Math.PI * 2;
    const at = [Math.cos(a) * 1.35, Math.sin(a * 3) * 0.08, Math.sin(a) * 1.35];
    const w = 0.075; const h = i % 3 ? 0.17 : 0.26;
    const side = [[w, 0, 0], [0, 0, w], [-w, 0, 0], [0, 0, -w]].map((d) => d.map((v, k) => v + at[k]));
    return side.flatMap((p, k) => [h, -h].map((up) => ({ points: [p, side[(k + 1) % 4], [at[0], at[1] + up, at[2]]], from: at })));
  }).flat();
  return pack([...gems, ...dust(240)]);
}
