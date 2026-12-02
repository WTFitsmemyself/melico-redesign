"use client";

import * as Slider from "@radix-ui/react-slider";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { api, productBySlug, type Quote } from "@/lib/api";
import { faNum, toman } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/icons";
import { DemoTag } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const TYPES = [
  { slug: "annuity-insurance", label: "بازنشستگی" },
  { slug: "term-life-insurance", label: "عمر زمانی" },
  { slug: "gold-life-insurance", label: "طرح طلا" },
];

export function QuickQuote({ compact = false, initialSlug }: { compact?: boolean; initialSlug?: string }) {
  const types =
    initialSlug && !TYPES.some((t) => t.slug === initialSlug)
      ? [{ slug: initialSlug, label: productBySlug(initialSlug)?.title ?? "این طرح" }, ...TYPES.slice(0, 2)]
      : TYPES;
  const [slug, setSlug] = useState(initialSlug ?? TYPES[0].slug);
  const [age, setAge] = useState(34);
  const [coverage, setCoverage] = useState(1_000_000_000);
  const range = productBySlug(slug)?.ageRange ?? [18, 70];
  const safeAge = Math.min(Math.max(age, range[0]), range[1]);
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState("");
  const reqId = useRef(0);

  useEffect(() => {
    const id = ++reqId.current;
    setState("loading");
    const t = setTimeout(async () => {
      try {
        const q = await api.getQuote({ productSlug: slug, age: safeAge, coverage, term: 15, frequency: "monthly", accident: true });
        if (id !== reqId.current) return;
        setQuote(q);
        setError("");
        setState("ok");
      } catch (e) {
        if (id !== reqId.current) return;
        setError(e instanceof Error ? e.message : "خطا در محاسبه");
        setState("error");
      }
    }, 450);
    return () => clearTimeout(t);
  }, [slug, safeAge, coverage]);

  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-3xl p-5 shadow-lift-lg",
        compact ? "sm:p-5" : "sm:p-6",
      )}
      aria-labelledby="qq-title"
    >
      <div className="pointer-events-none absolute -end-16 -top-16 size-48 rounded-full bg-sun/20 blur-2xl" aria-hidden />
      <div className="relative flex items-center justify-between gap-2">
        <div>
          <h3 id="qq-title" className="text-[1rem] font-extrabold text-ink">
            استعلام سریع قیمت
          </h3>
          <p className="mt-0.5 text-[0.72rem] text-muted">۳۰ ثانیه، بدون ثبت‌نام</p>
        </div>
        <DemoTag />
      </div>

      <div role="radiogroup" aria-label="نوع بیمه" className="relative mt-4 grid grid-cols-3 gap-1 rounded-full border border-line bg-surface/60 p-1">
        {types.map((t) => (
          <button
            key={t.slug}
            type="button"
            role="radio"
            aria-checked={slug === t.slug}
            onClick={() => setSlug(t.slug)}
            className={cn(
              "h-9 rounded-full text-[0.76rem] font-semibold transition duration-200 ease-sun",
              slug === t.slug ? "bg-ink text-canvas shadow-sm" : "text-muted hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="relative mt-5 space-y-5">
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="qq-age" className="text-[0.78rem] font-semibold text-ink">
              سن
            </label>
            <span className="tnum text-[0.9rem] font-bold text-sun-deep">{faNum(safeAge)} سال</span>
          </div>
          <Slider.Root
            id="qq-age"
            className="relative mt-3 flex h-5 w-full touch-none select-none items-center"
            value={[Math.min(Math.max(age, range[0]), range[1])]}
            min={range[0]}
            max={range[1]}
            step={1}
            onValueChange={([v]) => setAge(v)}
            aria-label="سن"
          >
            <Slider.Track className="relative h-1.5 grow rounded-full bg-line">
              <Slider.Range className="absolute h-full rounded-full bg-sun" />
            </Slider.Track>
            <Slider.Thumb className="block size-5 rounded-full border-2 border-sun bg-surface shadow-md transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun-deep" />
          </Slider.Root>
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <span className="text-[0.78rem] font-semibold text-ink">سرمایه فوت</span>
            <span className="tnum text-[0.9rem] font-bold text-ink">{toman(coverage)}</span>
          </div>
          <Slider.Root
            className="relative mt-3 flex h-5 w-full touch-none select-none items-center"
            value={[coverage]}
            min={200_000_000}
            max={5_000_000_000}
            step={100_000_000}
            onValueChange={([v]) => setCoverage(v)}
            aria-label="سرمایه فوت"
          >
            <Slider.Track className="relative h-1.5 grow rounded-full bg-line">
              <Slider.Range className="absolute h-full rounded-full bg-ink/80" />
            </Slider.Track>
            <Slider.Thumb className="block size-5 rounded-full border-2 border-ink bg-surface shadow-md transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun-deep" />
          </Slider.Root>
        </div>
      </div>

      <div aria-live="polite" className="relative mt-5 rounded-2xl border border-line bg-surface/80 p-4">
        {state === "loading" && (
          <div className="space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-7 w-40" />
          </div>
        )}
        {state === "error" && (
          <p className="flex items-center gap-2 text-[0.8rem] font-medium text-neg">
            <Icon name="alert" className="size-4" /> {error}
          </p>
        )}
        {state === "ok" && quote && (
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[0.72rem] text-muted">حق بیمه ماهانه، تقریبی</p>
              <p className="tnum mt-1 text-[1.5rem] font-extrabold leading-none text-ink">
                <Price value={quote.monthly} />
                <span className="ms-1 text-[0.78rem] font-medium text-muted">تومان</span>
              </p>
            </div>
            <div className="text-end">
              <p className="text-[0.68rem] text-muted">سالانه</p>
              <p className="tnum text-[0.85rem] font-bold text-ink">{toman(quote.yearly)}</p>
            </div>
          </div>
        )}
        {state === "idle" && <p className="text-[0.8rem] text-muted">برای دیدن قیمت، سن و سرمایه را تنظیم کن.</p>}
      </div>

      <Link
        href={`/insurance/quote?product=${slug}&age=${safeAge}&coverage=${coverage}`}
        className="group relative mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-sun text-[0.88rem] font-bold text-[hsl(227_100%_15%)] shadow-sun transition duration-200 ease-sun hover:brightness-105 active:scale-[.98]"
      >
        ادامه استعلام
        <Icon name="arrow" className="size-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
      </Link>
      <p className="relative mt-2 text-center text-[0.65rem] leading-5 text-muted">
        قیمت‌ها نمایشی است و پیش از خرید باید توسط کارشناس تأیید شود.
      </p>
    </div>
  );
}

/** Small count-up so the number feels alive without a library. */
function Price({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    const from = shown;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 420);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(Math.round(from + (value - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <>{faNum(shown)}</>;
}
