import Image from "next/image";
import type { CoverVariant, Project } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Project visual. Uses the real cover image when `project.cover` is set,
 * otherwise a project-specific illustrated cover drawn in the brand palette
 * (no unrelated stock photography).
 */
export function ProjectCover({
  project,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  project: Pick<Project, "title" | "cover" | "coverVariant">;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative aspect-[16/10] w-full overflow-hidden bg-[#0b1730]", className)}>
      {project.cover ? (
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <Illustration variant={project.coverVariant} title={project.title} />
      )}
    </div>
  );
}

const NAVY = "#0B1730";
const MID = "#142B4D";
const STEEL = "#3976B9";
const STEEL_L = "#5B93D1";
const W = "#FFFFFF";

function Frame({ children, title, bg = NAVY }: { children: React.ReactNode; title: string; bg?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label={`Illustrated cover for ${title}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
    >
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke={W} strokeOpacity="0.05" />
        </pattern>
        <radialGradient id="glow" cx="75%" cy="20%" r="70%">
          <stop offset="0" stopColor={STEEL} stopOpacity="0.35" />
          <stop offset="1" stopColor={STEEL} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill={bg} />
      <rect width="800" height="500" fill="url(#grid)" />
      <rect width="800" height="500" fill="url(#glow)" />
      {children}
    </svg>
  );
}

function Lines({ x, y, widths, gap = 16, opacity = 0.18 }: { x: number; y: number; widths: number[]; gap?: number; opacity?: number }) {
  return (
    <g>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height="6" rx="3" fill={W} fillOpacity={opacity} />
      ))}
    </g>
  );
}

function Illustration({ variant, title }: { variant: CoverVariant; title: string }) {
  switch (variant) {
    case "invoice":
      return (
        <Frame title={title}>
          {/* invoice */}
          <g transform="translate(110 90) rotate(-4)">
            <rect width="230" height="300" rx="14" fill={MID} stroke={W} strokeOpacity="0.12" />
            <rect x="24" y="26" width="90" height="10" rx="5" fill={W} fillOpacity="0.55" />
            <Lines x={24} y={58} widths={[180, 140, 160]} />
            <rect x="24" y="122" width="182" height="1" fill={W} fillOpacity="0.15" />
            <Lines x={24} y={140} widths={[120, 150, 100, 135]} gap={20} opacity={0.12} />
            <rect x="24" y="236" width="182" height="1" fill={W} fillOpacity="0.15" />
            <rect x="126" y="250" width="80" height="12" rx="6" fill={STEEL_L} fillOpacity="0.8" />
          </g>
          {/* scan beam */}
          <rect x="96" y="210" width="268" height="2" fill={STEEL_L} opacity="0.9" />
          <rect x="96" y="190" width="268" height="40" fill={STEEL} opacity="0.12" />
          {/* flow */}
          <g fill="none" stroke={STEEL_L} strokeWidth="2">
            <path d="M380 240 C 420 240, 430 200, 470 200" strokeDasharray="5 7" />
          </g>
          {/* checks */}
          <g transform="translate(470 120)">
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(0 ${i * 52})`}>
                <rect width="210" height="40" rx="10" fill={W} fillOpacity="0.06" stroke={W} strokeOpacity="0.1" />
                <circle cx="22" cy="20" r="9" fill={STEEL} />
                <path d="M17.5 20l3 3 6-6" stroke={W} strokeWidth="2" fill="none" strokeLinecap="round" />
                <rect x="42" y="17" width={[110, 130, 96][i]} height="6" rx="3" fill={W} fillOpacity="0.35" />
              </g>
            ))}
            {/* voucher */}
            <g transform="translate(0 170)">
              <rect width="210" height="96" rx="12" fill={W} />
              <rect x="18" y="18" width="70" height="8" rx="4" fill={NAVY} />
              <rect x="18" y="36" width="120" height="5" rx="2.5" fill={NAVY} fillOpacity="0.25" />
              <rect x="18" y="62" width="80" height="16" rx="4" fill={STEEL} />
              <rect x="150" y="56" width="42" height="24" rx="4" fill="none" stroke={NAVY} strokeOpacity="0.35" strokeDasharray="3 3" />
            </g>
          </g>
        </Frame>
      );
    case "travel":
      return (
        <Frame title={title}>
          <path
            d="M90 390 C 180 300, 240 400, 330 300 S 470 180, 560 230 S 690 160, 720 110"
            fill="none"
            stroke={STEEL_L}
            strokeWidth="2.5"
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
          {[
            [90, 390],
            [330, 300],
            [560, 230],
            [720, 110],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="16" fill={STEEL} fillOpacity="0.2" />
              <circle cx={cx} cy={cy} r="7" fill={i === 3 ? W : STEEL_L} />
            </g>
          ))}
          {["Day 1", "Day 2", "Day 3"].map((d, i) => (
            <g key={d} transform={`translate(${110 + i * 150} ${70 + (i % 2) * 18})`}>
              <rect width="132" height="118" rx="12" fill={MID} stroke={W} strokeOpacity="0.12" />
              <text x="16" y="28" fill={W} fillOpacity="0.85" fontFamily="monospace" fontSize="13">
                {d.toUpperCase()}
              </text>
              {["AM", "PM", "EVE"].map((t, j) => (
                <g key={t} transform={`translate(16 ${46 + j * 22})`}>
                  <circle cx="4" cy="3" r="4" fill={j === 0 ? STEEL_L : W} fillOpacity={j === 0 ? 1 : 0.3} />
                  <rect x="16" y="0" width={[78, 64, 88][j]} height="6" rx="3" fill={W} fillOpacity="0.22" />
                </g>
              ))}
            </g>
          ))}
        </Frame>
      );
    case "maritime":
      return (
        <Frame title={title}>
          <g transform="translate(560 170)" fill="none" stroke={STEEL_L}>
            {[40, 80, 120, 160].map((r) => (
              <circle key={r} r={r} strokeOpacity={0.5 - r / 400} />
            ))}
            <path d="M0 0 L 150 -60" strokeOpacity="0.8" strokeWidth="2" />
            <circle cx="70" cy="-40" r="5" fill={W} stroke="none" />
            <circle cx="-60" cy="50" r="4" fill={STEEL_L} stroke="none" />
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M0 ${330 + i * 34} Q 100 ${312 + i * 34} 200 ${330 + i * 34} T 400 ${330 + i * 34} T 600 ${330 + i * 34} T 800 ${330 + i * 34}`}
              fill="none"
              stroke={W}
              strokeOpacity={0.22 - i * 0.035}
              strokeWidth="2"
            />
          ))}
          <g transform="translate(150 252)">
            <path d="M0 40 L 260 40 L 236 78 L 22 78 Z" fill={W} />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={36 + i * 40} y={i % 2 ? 6 : 14} width="34" height={i % 2 ? 34 : 26} rx="2" fill={i === 2 ? STEEL : MID} stroke={W} strokeOpacity="0.2" />
            ))}
            <rect x="214" y="0" width="22" height="40" rx="2" fill={W} />
          </g>
        </Frame>
      );
    default:
      return (
        <Frame title={title}>
          <g transform="translate(110 110)">
            <rect width="300" height="280" rx="16" fill={MID} stroke={W} strokeOpacity="0.12" />
            <rect x="24" y="26" width="100" height="10" rx="5" fill={W} fillOpacity="0.55" />
            {[0.45, 0.7, 0.55, 0.9, 0.62, 0.8, 0.5].map((h, i) => (
              <rect key={i} x={28 + i * 38} y={240 - h * 160} width="22" height={h * 160} rx="6" fill={i === 3 ? STEEL_L : W} fillOpacity={i === 3 ? 1 : 0.18} />
            ))}
          </g>
          <g transform="translate(560 200)">
            <circle r="92" fill="none" stroke={W} strokeOpacity="0.1" strokeWidth="16" />
            <circle r="92" fill="none" stroke={STEEL_L} strokeWidth="16" strokeLinecap="round" strokeDasharray="420 600" transform="rotate(-90)" />
            <circle r="62" fill="none" stroke={W} strokeOpacity="0.1" strokeWidth="12" />
            <circle r="62" fill="none" stroke={W} strokeOpacity="0.8" strokeWidth="12" strokeLinecap="round" strokeDasharray="250 400" transform="rotate(-90)" />
          </g>
          <g transform="translate(470 340)">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect key={i} x={i * 28} y="0" width="20" height="20" rx="5" fill={i < 5 ? STEEL : W} fillOpacity={i < 5 ? 0.9 : 0.12} />
            ))}
          </g>
        </Frame>
      );
  }
}
