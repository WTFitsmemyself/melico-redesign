"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { products, type InsuranceProduct, type ProductKind } from "@/lib/api";
import { cn } from "@/lib/cn";
import { faNum } from "@/lib/format";
import { Icon } from "@/components/ui/icons";
import { Badge, DemoTag, IconBubble } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

const KINDS: { value: ProductKind | "all"; label: string }[] = [
  { value: "all", label: "همه طرح‌ها" },
  { value: "savings", label: "اندوخته‌دار" },
  { value: "protection", label: "پوشش محض" },
  { value: "annuity", label: "مستمری" },
  { value: "linked", label: "متصل به دارایی" },
];

const kindLabel = (k: ProductKind) => KINDS.find((x) => x.value === k)?.label ?? k;

export function InsuranceCatalog() {
  const [kind, setKind] = useState<ProductKind | "all">("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const s = q.trim();
    return products.filter((p) => {
      const kindOk = kind === "all" || p.kind === kind;
      const textOk = !s || (p.title + p.en + p.tagline + p.summary).toLowerCase().includes(s.toLowerCase());
      return kindOk && textOk;
    });
  }, [kind, q]);

  return (
    <div className="container-x section-y">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="فیلتر نوع طرح" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {KINDS.map((k) => {
            const count = k.value === "all" ? products.length : products.filter((p) => p.kind === k.value).length;
            const active = kind === k.value;
            return (
              <button
                key={k.value}
                type="button"
                aria-pressed={active}
                onClick={() => setKind(k.value)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[0.8rem] font-semibold transition duration-200 ease-sun",
                  active
                    ? "border-ink bg-ink text-canvas"
                    : "border-line bg-surface/60 text-muted hover:border-ink/25 hover:text-ink",
                )}
              >
                {k.label}
                <span className={cn("tnum text-[0.68rem]", active ? "text-canvas/60" : "text-muted/60")}>{faNum(count)}</span>
              </button>
            );
          })}
        </div>

        <label className="relative block w-full lg:w-72">
          <span className="sr-only">جستجو در طرح‌ها</span>
          <Icon name="search" className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو: طلا، بازنشستگی…"
            className="h-11 w-full rounded-full border border-line bg-surface/70 ps-9 pe-4 text-[0.85rem] outline-none transition focus:border-sun-deep/50 focus:ring-4 focus:ring-sun/15"
          />
        </label>
      </div>

      <p className="mt-5 text-[0.75rem] text-muted" aria-live="polite">
        {faNum(list.length)} طرح از {faNum(products.length)} طرح موجود
        <span className="ms-2">·</span>
        <span className="ms-2">سن و قیمت هر طرح، پیش از خرید نهایی می‌شود.</span>
      </p>

      {list.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line bg-surface/50 px-6 py-16 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-sun/12 text-sun-deep">
            <Icon name="search" className="size-6" />
          </span>
          <h2 className="text-[1.05rem] font-bold text-ink">چیزی با این فیلتر پیدا نشد</h2>
          <p className="max-w-sm text-[0.85rem] leading-6 text-muted">
            شماره استعلامت را پاک کن یا فیلتر را بردار؛ بعد دوباره نگاه کن.
          </p>
          <button
            type="button"
            onClick={() => {
              setKind("all");
              setQ("");
            }}
            className="mt-1 rounded-full bg-elevated px-4 py-2 text-[0.8rem] font-semibold text-ink"
          >
            پاک کردن فیلترها
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <li key={p.slug} data-reveal style={{ ["--reveal-delay" as string]: `${Math.min(i, 5) * 60}ms` }}>
              <ProductCard p={p} featured={i === 0 && kind === "all" && !q} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-12 grid gap-4 rounded-3xl border border-line bg-sun/8 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="flex items-start gap-3">
          <Icon name="alert" className="mt-0.5 size-5 shrink-0 text-sun-deep" />
          <p className="text-[0.82rem] leading-6 text-sun-deep">
            بیمه زندگی خاورمیانه فقط بیمه‌های زندگی و طرح‌های اندوخته‌محور می‌فروشد؛ بیمه خودرو، بدنه و درمان
            تکمیلی در سبد ما نیست. اگر دنبال آن‌ها هستی، ما صادقانه بهت می‌گوییم اینجا نیست.
          </p>
        </div>
        <DemoTag label="قیمت‌ها نمایشی" />
      </div>
    </div>
  );
}

function ProductCard({ p, featured }: { p: InsuranceProduct; featured?: boolean }) {
  return (
    <Link
      href={`/insurance/${p.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-5 shadow-lift transition duration-300 ease-sun hover:-translate-y-1 hover:border-sun-deep/30 hover:shadow-lift-lg",
        featured && "sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-6",
      )}
    >
      <span
        className="pointer-events-none absolute -end-10 -top-10 size-32 rounded-full bg-sun/12 blur-2xl transition duration-500 group-hover:bg-sun/25"
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-3">
        <IconBubble name={p.icon} tone={featured ? "ink" : "sun"} />
        <div className="flex items-center gap-1.5">
          {p.featured && <Badge tone="sun">پیشنهاد ما</Badge>}
          <Badge tone="outline">{kindLabel(p.kind)}</Badge>
        </div>
      </div>

      <h3 className={cn("relative mt-5 font-extrabold text-ink", featured ? "text-[1.45rem] leading-8" : "text-[1.08rem]")}>
        {p.title}
      </h3>
      <p className="relative mt-1 text-[0.68rem] font-medium tracking-wide text-muted/70" dir="ltr">
        {p.en}
      </p>
      <p className={cn("relative mt-3 text-muted", featured ? "text-[0.92rem] leading-7" : "text-[0.84rem] leading-6")}>
        {p.tagline}
      </p>

      {featured && <p className="relative mt-3 line-clamp-3 text-[0.84rem] leading-6 text-muted/90">{p.summary}</p>}

      <ul className="relative mt-4 space-y-1.5">
        {p.bullets.slice(0, featured ? 3 : 2).map((b) => (
          <li key={b} className="flex items-start gap-2 text-[0.78rem] leading-6 text-muted">
            <Icon name="check" className="mt-1 size-3.5 shrink-0 text-pos" />
            <span className="line-clamp-1">{b}</span>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto flex items-end justify-between gap-3 pt-6">
        <div>
          <p className="text-[0.65rem] text-muted">سن قابل پذیرش</p>
          <p className="tnum mt-0.5 text-[0.8rem] font-bold text-ink">
            {faNum(p.ageRange[0])} تا {faNum(p.ageRange[1])} سال
          </p>
        </div>
        <span className="flex items-center gap-1 text-[0.78rem] font-bold text-sun-deep">
          جزئیات
          <Icon name="arrow" className="size-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/** Used on the product page CTA so the compare table has a single source. */
export function CompareLink({ slug }: { slug: string }) {
  return <ButtonLink href={`/insurance/quote?product=${slug}`} variant="sun">استعلام همین طرح</ButtonLink>;
}
