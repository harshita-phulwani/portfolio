// A symmetrical emblem made of triangles, drawn from a name. The same name always gives the same emblem.
export default function Sigil({ name, className = 'sigil' }) {
  let seed = 7;
  for (const c of name) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647;
  const next = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };

  const shapes = [];
  for (let y = 0; y < 5; y += 1) {
    for (let x = 0; x < 3; x += 1) {
      const roll = next(); const flip = next() > 0.5; const tone = next();
      if (Math.hypot(x, (y - 2) * 1.15) < 2.75 && roll > (x === 0 ? 0.12 : 0.34)) {
        const [l, t] = [x * 10, y * 20];
        const points = flip ? [[l, t], [l + 10, t], [l, t + 20]] : [[l, t + 20], [l + 10, t + 20], [l + (x ? 10 : 0), t]];
        shapes.push([1, -1].map((side) => points.map(([px, py]) => `${50 + side * px * 1.6},${py}`).join(' ')).concat(tone));
      }
    }
  }
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      {shapes.map(([right, left, tone], i) => (
        <g key={i} opacity={tone > 0.6 ? 1 : tone > 0.3 ? 0.62 : 0.32}><polygon points={right} /><polygon points={left} /></g>
      ))}
    </svg>
  );
}
