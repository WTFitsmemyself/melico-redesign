import { cn } from "@/lib/cn";

/** Dependency-free sparkline. Server-rendered, no JS. */
export function Sparkline({
  series,
  className,
  up = true,
  strokeWidth = 1.8,
  fill = true,
  id,
}: {
  series: number[];
  className?: string;
  up?: boolean;
  strokeWidth?: number;
  fill?: boolean;
  id: string;
}) {
  const w = 100;
  const h = 34;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const pts = series.map((v, i) => {
    const x = (i / (series.length - 1)) * w;
    const y = h - ((v - min) / span) * (h - 4) - 2;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });
  const color = up ? "hsl(var(--pos))" : "hsl(var(--neg))";

  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={cn("h-8 w-full", className)} aria-hidden>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <polygon points={`0,${h} ${pts.join(" ")} ${w},${h}`} fill={`url(#g-${id})`} />}
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
