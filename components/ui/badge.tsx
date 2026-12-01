import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Risk } from "@/lib/api";
import { Icon } from "./icons";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "sun" | "pos" | "neg" | "outline";
  className?: string;
}) {
  const tones = {
    neutral: "bg-elevated text-muted",
    sun: "bg-sun/15 text-sun-deep",
    pos: "bg-pos/12 text-pos",
    neg: "bg-neg/12 text-neg",
    outline: "border border-line text-muted",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.72rem] font-semibold leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Compliance: every mock number carries this label. */
export function DemoTag({ label = "نمایشی", className }: { label?: string; className?: string }) {
  return (
    <span
      title="این داده ساختگی است و برای نمایش رابط کاربری به کار می‌رود."
      className={cn(
        "inline-flex select-none items-center gap-1 rounded-md border border-dashed border-sun-deep/45 bg-sun/10 px-1.5 py-0.5 text-[0.65rem] font-bold tracking-wide text-sun-deep",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-sun-deep" aria-hidden />
      {label}
    </span>
  );
}

const riskMap: Record<Risk, { label: string; tone: "pos" | "sun" | "neg" }> = {
  low: { label: "ریسک کم", tone: "pos" },
  medium: { label: "ریسک متوسط", tone: "sun" },
  high: { label: "ریسک بالا", tone: "neg" },
};

export function RiskLabel({ risk, className }: { risk: Risk; className?: string }) {
  const r = riskMap[risk];
  return (
    <Badge tone={r.tone} className={cn("gap-1.5", className)}>
      <Icon name="shield" className="size-3" />
      {r.label}
    </Badge>
  );
}

export function ChangePill({ value, className }: { value: number; className?: string }) {
  const up = value >= 0;
  return (
    <span
      dir="ltr"
      className={cn(
        "tnum inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[0.78rem] font-bold",
        up ? "bg-pos/10 text-pos" : "bg-neg/10 text-neg",
        className,
      )}
    >
      <Icon name={up ? "trendUp" : "trendDown"} className="size-3.5" />
      {up ? "+" : "−"}
      {new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(Math.abs(value))}٪
    </span>
  );
}

export function IconBubble({
  name,
  className,
  tone = "sun",
}: {
  name: Parameters<typeof Icon>[0]["name"];
  className?: string;
  tone?: "sun" | "ink" | "plain";
}) {
  const tones = {
    sun: "bg-sun/15 text-sun-deep",
    ink: "bg-ink text-canvas",
    plain: "bg-elevated text-ink",
  };
  return (
    <span className={cn("grid size-11 place-items-center rounded-2xl", tones[tone], className)}>
      <Icon name={name} className="size-5" />
    </span>
  );
}
