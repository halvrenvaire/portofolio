/**
 * Stand-in hero images used until the owner's real photos are added.
 * Both share the exact same composition (person at a laptop) so the reveal
 * effect lines up, just like the real photo and its tech version will.
 */

const VB = "0 0 400 500";

/** Shared figure geometry */
const HEAD = { cx: 200, cy: 170, r: 52 };
const BODY = "M92 500 C 96 330, 140 262, 200 262 C 260 262, 304 330, 308 500 Z";
const LAPTOP_LID = "M118 330 L 282 330 L 270 432 L 130 432 Z";
const LAPTOP_BASE = "M96 432 L 304 432 L 318 450 L 82 450 Z";

export function StandInPhoto() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Placeholder for a photo of the owner holding a laptop" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id="sp-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3F6FA" />
          <stop offset="1" stopColor="#E3EDF8" />
        </linearGradient>
        <pattern id="sp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#0B1730" strokeOpacity="0.05" />
        </pattern>
      </defs>
      <rect width="400" height="500" fill="url(#sp-bg)" />
      <rect width="400" height="500" fill="url(#sp-grid)" />
      <path d={BODY} fill="#CBD5E1" />
      <circle {...HEAD} fill="#CBD5E1" />
      <path d={LAPTOP_LID} fill="#94A3B8" />
      <path d={LAPTOP_BASE} fill="#64748B" />
      <circle cx="200" cy="381" r="7" fill="#CBD5E1" />
      <text x="200" y="64" textAnchor="middle" fontFamily="var(--font-jetbrains), monospace" fontSize="12" fill="#64748B">
        PHOTO · public/images/hero-photo.jpg
      </text>
    </svg>
  );
}

export function StandInTech() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs>
        <radialGradient id="st-glow" cx="50%" cy="45%" r="65%">
          <stop offset="0" stopColor="#3976B9" stopOpacity="0.45" />
          <stop offset="1" stopColor="#0B1730" stopOpacity="0" />
        </radialGradient>
        <pattern id="st-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#FFFFFF" strokeOpacity="0.07" />
        </pattern>
      </defs>
      <rect width="400" height="500" fill="#0B1730" />
      <rect width="400" height="500" fill="url(#st-grid)" />
      <rect width="400" height="500" fill="url(#st-glow)" />

      {/* wireframe figure */}
      <g fill="none" stroke="#5B93D1" strokeWidth="1.5">
        <path d={BODY} fill="#142B4D" />
        <circle {...HEAD} fill="#142B4D" />
        {/* face scan lines */}
        {[-30, -15, 0, 15, 30].map((dy) => (
          <path key={dy} d={`M${200 - Math.sqrt(52 * 52 - dy * dy)} ${170 + dy} H ${200 + Math.sqrt(52 * 52 - dy * dy)}`} strokeOpacity="0.35" />
        ))}
        <path d="M200 118 V 222" strokeOpacity="0.35" />
        {/* circuit traces across the torso */}
        <path d="M150 300 V 320 H 120 M250 300 V 318 H 286 M200 262 V 300 M170 285 H 230" strokeOpacity="0.6" />
      </g>
      {[
        [150, 300],
        [250, 300],
        [200, 300],
        [120, 320],
        [286, 318],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={3.5} fill={i === 2 ? "#FFFFFF" : "#5B93D1"} />
      ))}

      {/* laptop with code */}
      <path d={LAPTOP_LID} fill="#0B1730" stroke="#5B93D1" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={138 + (i % 2) * 14} y={346 + i * 15} width={[70, 96, 54, 84, 40][i]} height="5" rx="2.5" fill={i === 2 ? "#5B93D1" : "#FFFFFF"} fillOpacity={i === 2 ? 1 : 0.35} />
      ))}
      <path d={LAPTOP_BASE} fill="#142B4D" stroke="#5B93D1" strokeWidth="1.5" />

      {/* floating panels */}
      <g fontFamily="var(--font-jetbrains), monospace" fontSize="10">
        <g transform="translate(24 96)">
          <rect width="104" height="46" rx="8" fill="#142B4D" stroke="#FFFFFF" strokeOpacity="0.15" />
          <text x="12" y="19" fill="#5B93D1">status</text>
          <text x="12" y="34" fill="#FFFFFF" fillOpacity="0.85">online ●</text>
        </g>
        <g transform="translate(276 210)">
          <rect width="100" height="46" rx="8" fill="#142B4D" stroke="#FFFFFF" strokeOpacity="0.15" />
          <text x="12" y="19" fill="#5B93D1">stack</text>
          <text x="12" y="34" fill="#FFFFFF" fillOpacity="0.85">next · py</text>
        </g>
      </g>
      <text x="200" y="64" textAnchor="middle" fontFamily="var(--font-jetbrains), monospace" fontSize="12" fill="#5B93D1">
        TECH · public/images/hero-tech.jpg
      </text>
    </svg>
  );
}
