"use client";

import { useId, useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { compactToman } from "@/lib/format";

/**
 * Dependency-free interactive chart: hover/keyboard crosshair over a mock series.
 * Ranges just slice the demo series — real data arrives per range from the API.
 */
export function PriceChart({
  series,
  up,
  label,
}: {
  series: number[];
  up: boolean;
  label: string;
}) {
  const id = useId().replace(/:/g, "");
  const [range, setRange] = useState<"1d" | "1w" | "1m">("1m");
  const [hover, setHover] = useState<number | null>(null);

  const view = useMemo(() => {
    const n = range === "1d" ? 8 : range === "1w" ? 15 : series.length;
    // RTL time axis: newest point sits at the left edge.
    return series.slice(-n).reverse();
  }, [range, series]);

  const w = 320;
  const h = 130;
  const min = Math.min(...view);
  const max = Math.max(...view);
  const span = max - min || 1;
  const x = (i: number) => (i / (view.length - 1)) * w;
  const y = (v: number) => h - 8 - ((v - min) / span) * (h - 24);
  const pts = view.map((v, i) => `${x(i).toFixed(2)},${y(v).toFixed(2)}`);
  const color = up ? "hsl(var(--pos))" : "hsl(var(--neg))";
  const active = hover ?? view.length - 1;
  const activeValue = view[active];

  return (
    <div className="relative">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex gap-1" role="tablist" aria-label="بازه نمودار">
          {(
            [
              ["1d", "۱ روز"],
              ["1w", "۱ هفته"],
              ["1m", "۱ ماه"],
            ] as const
          ).map(([key, text]) => (
            <button
              key={key}
              role="tab"
              type="button"
              aria-selected={range === key}
              onClick={() => {
                setRange(key);
                setHover(null);
              }}
              className={cn(
                "rounded-full px-2.5 py-1 text-[0.7rem] font-semibold transition-colors",
                range === key ? "bg-elevated text-ink" : "text-muted hover:text-ink",
              )}
            >
              {text}
            </button>
          ))}
        </div>
        <p className="tnum text-[0.8rem] font-bold text-ink">
          {compactToman(activeValue)}
          <span className="ms-1 text-[0.65rem] font-medium text-muted">تومان</span>
        </p>
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="h-40 w-full touch-none"
          role="img"
          aria-label={`نمودار قیمت ${label}، بازه ${range === "1d" ? "یک روز" : range === "1w" ? "یک هفته" : "یک ماه"}، از ${compactToman(min)} تا ${compactToman(max)} تومان`}
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - box.left) / box.width; // left edge is newest
            setHover(Math.min(view.length - 1, Math.max(0, Math.round(ratio * (view.length - 1)))));
          }}
          onPointerLeave={() => setHover(null)}
        >
          <defs>
            <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.24" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((t) => (
            <line
              key={t}
              x1={0}
              x2={w}
              y1={h * t}
              y2={h * t}
              stroke="hsl(var(--line))"
              strokeDasharray="3 5"
            />
          ))}
          <polygon points={`0,${h} ${pts.join(" ")} ${w},${h}`} fill={`url(#fill-${id})`} />
          <polyline
            points={pts.join(" ")}
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <line x1={x(active)} x2={x(active)} y1={0} y2={h} stroke={color} strokeOpacity={0.4} strokeDasharray="3 4" />
          <circle cx={x(active)} cy={y(view[active])} r={3.5} fill={color} stroke="hsl(var(--surface))" strokeWidth={2} />
        </svg>
        <p aria-live="polite" className="mt-1 text-[0.68rem] text-muted">
          {hover === null ? "برای دیدن قیمت هر نقطه، روی نمودار بکش." : `نقطه ${hover + 1} از ${view.length}`}
        </p>
      </div>
    </div>
  );
}
