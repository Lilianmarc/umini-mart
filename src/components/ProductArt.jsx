const HUE = { Electronics: 255, "Home Appliances": 190, Kitchenware: 25, Furniture: 335, Office: 140, Fashion: 45 };
const LAYOUTS = [
  { size: 300, rot: 0, dx: 0, dy: -20 },
  { size: 340, rot: -8, dx: 20, dy: -10 },
  { size: 240, rot: 6, dx: -10, dy: -30 },
];
const FONT = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';

export default function ProductArt({ p, n = 0 }) {
  const h = (HUE[p.category] + ((p.id * 23) % 50)) % 360;
  const id = `a${p.id}_${n}`;
  const L = LAYOUTS[n % 3];
  return (
    <svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label={p.name}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${h} 90% 94%)`} />
          <stop offset="1" stopColor={`hsl(${(h + 35) % 360} 90% 80%)`} />
        </linearGradient>
        <radialGradient id={`${id}r`} cx=".5" cy=".45" r=".55">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}s`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#14213d" floodOpacity=".3" />
        </filter>
      </defs>
      <rect width="800" height="640" fill={`url(#${id}g)`} />
      <circle cx={n === 1 ? 620 : 180} cy={n === 2 ? 500 : 150} r="170" fill={`hsl(${(h + 60) % 360} 90% 75%)`} opacity=".35" />
      <circle cx={n === 1 ? 150 : 640} cy={n === 2 ? 120 : 520} r="120" fill={`hsl(${(h + 320) % 360} 90% 78%)`} opacity=".35" />
      <ellipse cx="400" cy="320" rx="300" ry="260" fill={`url(#${id}r)`} />
      <ellipse cx="400" cy="500" rx="170" ry="26" fill="#14213d" opacity=".16" />
      <text x={400 + L.dx} y={320 + L.dy} fontSize={L.size} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} filter={`url(#${id}s)`} transform={`rotate(${L.rot} 400 320)`}>
        {p.emoji}
      </text>
      <text x="110" y="470" fontSize="44" fill="#fff" opacity=".9">✦</text>
      <text x="690" y="170" fontSize="56" fill="#fff" opacity=".9">✦</text>
      <text x="640" y="450" fontSize="30" fill="#fff" opacity=".8">✦</text>
    </svg>
  );
}
