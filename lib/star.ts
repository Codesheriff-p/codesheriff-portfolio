export interface Point {
  x: number;
  y: number;
}

const round = (value: number) => Math.round(value * 100) / 100;

function polar(center: number, radius: number, angle: number): Point {
  return {
    x: round(center + radius * Math.sin(angle)),
    y: round(center - radius * Math.cos(angle)),
  };
}

export function starGeometry(center: number, outer: number, inner: number, points: number) {
  const step = Math.PI / points;
  const tips: Point[] = [];
  const outline: Point[] = [];

  for (let i = 0; i < points; i++) {
    const tip = polar(center, outer, i * 2 * step);
    tips.push(tip);
    outline.push(tip, polar(center, inner, (i * 2 + 1) * step));
  }

  return { tips, path: outline.map(({ x, y }) => `${x},${y}`).join(" ") };
}
