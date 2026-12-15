const FONT = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';

function Person({ skin, shirt, pants, bag, hair, y = 600, scale = 1.35, dur = 26, delay = 0, rtl = false }) {
  return (
    <g className={`walker ${rtl ? "rtl" : ""}`} style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
      <g transform={`translate(0 ${y}) scale(${rtl ? -scale : scale} ${scale})`}>
        <g className="bob">
          <ellipse cx="0" cy="2" rx="22" ry="5" fill="#14213d" opacity=".18" />
          <rect className="leg l1" x="-11" y="-34" width="10" height="34" rx="5" fill={pants} />
          <rect className="leg l2" x="1" y="-34" width="10" height="34" rx="5" fill={pants} />
          <rect x="-16" y="-80" width="32" height="50" rx="13" fill={shirt} />
          <rect x="-24" y="-74" width="9" height="34" rx="4.5" fill={shirt} />
          {bag && (
            <>
              <path d="M17 -62 q10 -4 12 8" stroke="#14213d" strokeWidth="2" fill="none" />
              <rect x="14" y="-54" width="24" height="28" rx="4" fill={bag} />
            </>
          )}
          <circle cx="0" cy="-96" r="14" fill={skin} />
          <path d={`M-14 -98 a14 14 0 0 1 28 0 q-14 -8 -28 0z`} fill={hair} />
        </g>
      </g>
    </g>
  );
}

export default function HeroScene() {
  const items = [
    ["🛋️", 880], ["🧊", 990], ["📺", 1100], ["💻", 1210], ["🪑", 1320], ["📱", 1420],
  ];
  const stripes = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg className="hero-scene" viewBox="0 0 1600 700" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#fff1d6" />
        </linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a3c" />
          <stop offset="1" stopColor="#ff6b57" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5fdff" />
          <stop offset="1" stopColor="#bfe9f5" />
        </linearGradient>
        <linearGradient id="signg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00b8a9" />
          <stop offset="1" stopColor="#7c5cff" />
        </linearGradient>
      </defs>

      <rect width="1600" height="700" fill="url(#sky)" />
      <circle cx="260" cy="130" r="64" fill="#ffd34d" opacity=".95" />
      <g fill="#fff" opacity=".9">
        <g className="cloud c1"><ellipse cx="500" cy="110" rx="90" ry="28" /><ellipse cx="560" cy="95" rx="60" ry="26" /></g>
        <g className="cloud c2"><ellipse cx="1150" cy="80" rx="100" ry="30" /><ellipse cx="1210" cy="64" rx="64" ry="26" /></g>
      </g>

      {/* far city */}
      <g fill="#b7c9e8" opacity=".6">
        <rect x="40" y="380" width="90" height="190" /><rect x="140" y="330" width="70" height="240" />
        <rect x="230" y="400" width="110" height="170" /><rect x="360" y="350" width="80" height="220" />
        <rect x="470" y="410" width="100" height="160" /><rect x="600" y="370" width="70" height="200" />
      </g>

      {/* ground */}
      <rect y="560" width="1600" height="140" fill="#e9dcc3" />
      <rect y="640" width="1600" height="60" fill="#8b93a7" />
      <g fill="#fff" opacity=".8">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={40 + i * 210} y="666" width="110" height="8" rx="4" />)}</g>

      {/* building */}
      <rect x="760" y="170" width="740" height="395" rx="10" fill="url(#wall)" />
      <rect x="745" y="150" width="770" height="34" rx="8" fill="#14213d" />
      <rect x="880" y="195" width="480" height="96" rx="18" fill="url(#signg)" stroke="#fff" strokeWidth="5" />
      <text x="1120" y="258" textAnchor="middle" fontSize="62" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">UMINI MART</text>
      <text x="1120" y="318" textAnchor="middle" fontSize="19" fontWeight="700" fill="#fff" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="5">GOOD FINDS. BETTER PRICES.</text>
      <text x="830" y="262" fontSize="56" fontFamily={FONT}>🏪</text>
      <text x="1392" y="262" fontSize="56" fontFamily={FONT}>🛍️</text>

      {/* awning */}
      <g>
        {stripes.map((i) => (
          <path key={i} d={`M${775 + i * 52} 340 h52 v34 a26 26 0 0 1 -52 0z`} fill={i % 2 ? "#fff" : "#ff4d8d"} />
        ))}
        <rect x="770" y="326" width="740" height="20" fill="#14213d" opacity=".25" />
      </g>

      {/* storefront */}
      <rect x="800" y="400" width="660" height="165" rx="8" fill="url(#glass)" stroke="#14213d" strokeWidth="5" />
      <rect x="1086" y="400" width="88" height="165" fill="#14213d" opacity=".75" />
      <text x="1130" y="495" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans, sans-serif">OPEN</text>
      <g fontFamily={FONT} fontSize="58" textAnchor="middle">
        {items.map(([e, x], i) => (
          <text key={i} x={i < 3 ? x : x + 20} y="520">{e}</text>
        ))}
      </g>
      <rect x="800" y="528" width="660" height="10" fill="#14213d" opacity=".12" />

      {/* outside display + plants */}
      <g fontFamily={FONT} fontSize="46">
        <rect x="720" y="520" width="70" height="44" rx="6" fill="#c98a4b" /><text x="725" y="522">🪑</text>
        <rect x="1470" y="520" width="70" height="44" rx="6" fill="#c98a4b" /><text x="1475" y="522">🧺</text>
      </g>
      <g>
        <rect x="660" y="500" width="30" height="60" rx="6" fill="#b3541e" /><circle cx="675" cy="480" r="42" fill="#22c55e" /><circle cx="650" cy="500" r="28" fill="#16a34a" />
        <rect x="1545" y="500" width="30" height="60" rx="6" fill="#b3541e" /><circle cx="1560" cy="480" r="42" fill="#22c55e" /><circle cx="1585" cy="500" r="28" fill="#16a34a" />
      </g>

      {/* people walking */}
      <Person skin="#8d5524" shirt="#7c5cff" pants="#14213d" hair="#1b1b1b" bag="#ff4d8d" dur={30} delay={0} />
      <Person skin="#c68642" shirt="#ffc93c" pants="#1f2a44" hair="#3b2314" bag="#00b8a9" dur={36} delay={-12} rtl />
      <Person skin="#5c3a21" shirt="#ff4d8d" pants="#2d3a5c" hair="#111" dur={28} delay={-20} y={618} scale={1.5} />
      <Person skin="#e0ac69" shirt="#00b8a9" pants="#14213d" hair="#5a3825" bag="#ff7a1a" dur={40} delay={-6} y={612} rtl />
      <Person skin="#8d5524" shirt="#ff7a1a" pants="#3a2f6b" hair="#1b1b1b" bag="#7c5cff" dur={33} delay={-25} y={604} scale={1.25} />
      <Person skin="#a86b3c" shirt="#22c55e" pants="#14213d" hair="#222" dur={44} delay={-30} y={624} scale={1.55} rtl />
    </svg>
  );
}
