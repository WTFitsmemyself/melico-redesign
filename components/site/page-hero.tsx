import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/icons";

/** Shared opening for inner pages: one eyebrow, one promise, optional aside. */
const px = (v: number) => Math.round(v * 100) / 100; // stable SSR/CSR attribute strings

export function PageHero({
  eyebrow,
  title,
  lead,
  aside,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-line", className)}>
      <div className="mesh pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div className="grain pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="container-x relative grid gap-8 pb-12 pt-10 sm:pb-16 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-20">
        <div>
          <p className="eyebrow" data-reveal>
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-[24ch] text-display-l text-ink" data-reveal style={{ ["--reveal-delay" as string]: "60ms" }}>
            {title}
          </h1>
          <p className="mt-5 max-w-[52ch] text-[0.98rem] leading-8 text-muted" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            {lead}
          </p>
          {children && (
            <div className="mt-7 flex flex-wrap items-center gap-3" data-reveal style={{ ["--reveal-delay" as string]: "180ms" }}>
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div className="relative" data-reveal style={{ ["--reveal-delay" as string]: "160ms" }}>
            {aside}
          </div>
        )}
      </div>
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -bottom-24 -end-16 -z-10 size-72 animate-spin-slow text-sun-deep opacity-[0.12]"
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 24;
          return (
            <line
              key={i}
              x1={px(100 + Math.cos(a) * 58)}
              y1={px(100 + Math.sin(a) * 58)}
              x2={px(100 + Math.cos(a) * 96)}
              y2={px(100 + Math.sin(a) * 96)}
              stroke="currentColor"
              strokeWidth={i % 3 === 0 ? 5 : 2}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    </section>
  );
}

export function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="container-x flex flex-wrap items-center gap-1.5 pt-5 text-[0.75rem] text-muted">
      <Link href="/" className="hover:text-ink">
        خانه
      </Link>
      {items.map((it) => (
        <span key={it.label} className="flex items-center gap-1.5">
          <Icon name="chevron" className="size-3 rotate-180 opacity-50" />
          {it.href ? (
            <Link href={it.href} className="hover:text-ink">
              {it.label}
            </Link>
          ) : (
            <span aria-current="page" className="font-medium text-ink">
              {it.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
