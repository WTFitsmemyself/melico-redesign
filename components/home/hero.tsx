"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { company, trustItems } from "@/lib/api";
import { EASE } from "@/lib/motion";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/magnetic";
import { QuickQuote } from "./quick-quote";

const WORDS = ["آرامش", "فردا", "خانواده", "بازنشستگی"];

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      {/* layered background: mesh, sunburst, grain */}
      <div className="mesh pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="grain pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -top-40 -start-40 -z-10 size-[680px] animate-spin-slow opacity-[0.13] text-sun-deep sm:-start-24"
      >
        {Array.from({ length: 36 }).map((_, k) => {
          const a = (k * Math.PI * 2) / 36;
          return (
            <line
              key={k}
              x1={300 + Math.cos(a) * 150}
              y1={300 + Math.sin(a) * 150}
              x2={300 + Math.cos(a) * 290}
              y2={300 + Math.sin(a) * 290}
              stroke="currentColor"
              strokeWidth={k % 3 === 0 ? 10 : 4}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="300" cy="300" r="132" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>

      <div className="container-x grid items-center gap-10 pb-14 pt-10 sm:pt-16 lg:min-h-[calc(100svh-var(--nav-h))] lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:pb-24">
        <div className="relative">
          <p className="eyebrow" data-reveal>
            با پشتوانه {company.bank}
          </p>

          <h1 id="hero-title" className="mt-5 text-display-xl text-ink" data-reveal style={{ ["--reveal-delay" as string]: "60ms" }}>
            بیمه‌ای برای
            <br className="hidden sm:block" />{" "}
            <span className="relative inline-flex h-[1.12em] min-w-[4.6em] items-end overflow-hidden align-bottom">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={WORDS[i]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.62, ease: EASE }}
                  className="text-gradient inline-block whitespace-nowrap"
                >
                  {WORDS[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <p className="mt-6 max-w-[46ch] text-[1.02rem] leading-8 text-muted" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            یازده طرح بیمه زندگی، از عمر زمانی تا طرح‌های متصل به طلا و نقره. با مجوز بیمه مرکزی و
            سطح توانگری مالی یک — انتخابش با تو، پشتوانه‌اش با ما.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3" data-reveal style={{ ["--reveal-delay" as string]: "180ms" }}>
            <Magnetic>
              <ButtonLink href="/insurance/quote" variant="sun" size="lg" icon={<Icon name="sparkle" className="size-4" />}>
                استعلام قیمت
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="/insurance" variant="outline" size="lg">
              دیدن طرح‌ها
            </ButtonLink>
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-4" data-reveal style={{ ["--reveal-delay" as string]: "240ms" }}>
            {trustItems.map((t) => (
              <div key={t.label}>
                <dt className="text-[0.66rem] font-medium text-muted">{t.label}</dt>
                <dd className="mt-1 text-[0.8rem] font-bold text-ink">{t.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative" data-reveal style={{ ["--reveal-delay" as string]: "160ms" }}>
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-sun/10 blur-2xl" aria-hidden />
          <QuickQuote />
          <Link
            href="/invest"
            className="group mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-2 text-[0.72rem] font-medium text-muted backdrop-blur transition hover:border-sun-deep/40 hover:text-ink"
          >
            <span className="size-1.5 animate-breathe rounded-full bg-pos" aria-hidden />
            بازار امروز —{` `}
            <span className="tnum font-bold text-ink">۲٫۴۸ میلیون واحد</span>
            <span className="tnum text-pos">+۰٫۶۲٪</span>
            <span className="rounded bg-elevated px-1 py-0.5 text-[0.6rem]">نمایشی</span>
            <Icon name="chevron" className="size-3 rotate-180 transition group-hover:-translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
