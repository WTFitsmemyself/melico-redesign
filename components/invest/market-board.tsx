"use client";

import { useEffect, useMemo, useState } from "react";
import { api, type AssetKind, type Instrument } from "@/lib/api";
import { compactToman, faNum, toman } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Badge, ChangePill, DemoTag, RiskLabel } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icons";
import { Skeleton, SkeletonRows } from "@/components/ui/skeleton";
import { RiskNotice } from "@/components/ui/section";
import { Sparkline } from "./sparkline";
import { PriceChart } from "./price-chart";
import { OrderPanel } from "./order-panel";
import { Portfolio } from "./portfolio";

const FILTERS: { key: AssetKind | "all"; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "stock", label: "سهام" },
  { key: "fund", label: "صندوق سهامی" },
  { key: "fixed", label: "درآمد ثابت" },
  { key: "gold", label: "طلا" },
  { key: "silver", label: "نقره" },
];

const STAR_KEY = "melico:watchlist";

export function MarketBoard() {
  const [list, setList] = useState<Instrument[] | null>(null);
  const [filter, setFilter] = useState<AssetKind | "all">("all");
  const [selected, setSelected] = useState("طلا مهر");
  const [stars, setStars] = useState<string[]>([]);

  useEffect(() => {
    let live = true;
    api.getInstruments().then((data) => live && setList(data));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STAR_KEY);
      if (saved) setStars(JSON.parse(saved) as string[]);
    } catch {
      /* first visit or blocked storage — watchlist just starts empty */
    }
  }, []);

  function toggleStar(symbol: string) {
    setStars((prev) => {
      const next = prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol];
      try {
        localStorage.setItem(STAR_KEY, JSON.stringify(next));
      } catch {
        /* storage blocked: keep session-only watchlist */
      }
      return next;
    });
  }

  const rows = useMemo(() => (list ?? []).filter((i) => filter === "all" || i.kind === filter), [list, filter]);
  const watched = (list ?? []).filter((i) => stars.includes(i.symbol));
  const active = (list ?? []).find((i) => i.symbol === selected) ?? null;

  return (
    <div className="container-x pb-20">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* market list */}
        <div className="space-y-6 lg:col-span-7">
          <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lift" aria-labelledby="market-title">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
              <div>
                <h2 id="market-title" className="flex items-center gap-2 text-[0.95rem] font-bold text-ink">
                  بازار امروز <DemoTag />
                </h2>
                <p className="mt-1 text-[0.68rem] text-muted">شاخص کل و قیمت‌ها ساختگی‌اند — فقط برای نمایش رابط.</p>
              </div>
              <div className="text-start">
                <p dir="ltr" className="tnum text-[1.15rem] font-extrabold text-ink">{faNum(2480312)}</p>
                <p className="mt-0.5 text-[0.7rem] font-bold text-pos">+۰٫۶۲٪</p>
              </div>
            </div>

            <div className="no-scrollbar flex gap-1.5 overflow-x-auto p-3" role="tablist" aria-label="دسته دارایی">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1.5 text-[0.74rem] font-semibold transition",
                    filter === f.key ? "bg-ink text-canvas" : "bg-elevated text-muted hover:text-ink",
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {!list ? (
              <div className="p-5">
                <SkeletonRows rows={5} />
              </div>
            ) : rows.length === 0 ? (
              <div className="grid place-items-center gap-2 p-10 text-center">
                <Icon name="filter" className="size-7 text-muted" />
                <p className="text-[0.85rem] font-semibold text-ink">در این دسته چیزی نیست</p>
                <button type="button" onClick={() => setFilter("all")} className="text-[0.75rem] font-bold text-sun-deep hover:underline">
                  نمایش همه
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {rows.map((i) => (
                  <li key={i.symbol}>
                    <div
                      className={cn(
                        "group flex items-center gap-3 p-3.5 transition-colors",
                        selected === i.symbol ? "bg-sun/6" : "hover:bg-elevated/40",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => toggleStar(i.symbol)}
                        aria-pressed={stars.includes(i.symbol)}
                        aria-label={`${stars.includes(i.symbol) ? "حذف از" : "افزودن به"} واچ‌لیست ${i.name}`}
                        className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-full transition",
                          stars.includes(i.symbol) ? "text-sun-deep" : "text-muted/50 hover:text-sun-deep",
                        )}
                      >
                        <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
                          <path
                            d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6L3.2 9.5l6.1-.9L12 3Z"
                            fill={stars.includes(i.symbol) ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth={1.6}
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelected(i.symbol)}
                        className="min-w-0 flex-1 text-start"
                        aria-current={selected === i.symbol ? "true" : undefined}
                      >
                        <p className="truncate text-[0.85rem] font-bold text-ink">{i.name}</p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[0.65rem] text-muted">
                          <span dir="ltr">{i.symbol}</span>
                          <RiskLabel risk={i.risk} className="scale-90" />
                        </p>
                      </button>

                      <div className="hidden w-20 sm:block">
                        <Sparkline id={`row-${i.symbol}`} series={i.series} up={i.changePct >= 0} />
                      </div>
                      <div className="w-24 text-end">
                        <p className="tnum text-[0.82rem] font-bold text-ink">{compactToman(i.price)}</p>
                        <ChangePill value={i.changePct} className="mt-1 scale-90" />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <p className="border-t border-line px-4 py-2.5 text-[0.66rem] text-muted">
              نمایش {faNum(rows.length)} از {faNum((list ?? []).length)} نماد · پیشنهاد خرید نیست
            </p>
          </section>

          <Portfolio />

          <section aria-labelledby="how-title" className="grid gap-3 sm:grid-cols-3">
            <h2 id="how-title" className="sr-only">چطور سفارش بدهیم</h2>
            {[
              ["user", "۱. حساب بساز", "با شماره موبایل، در چند ثانیه."],
              ["wallet", "۲. پول واریز کن", "آزادسازی وجه، فقط پس از تأیید."],
              ["chart", "۳. سفارش بده", "خرید یا فروش، با دیدن ریسک."],
            ].map(([icon, title, text]) => (
              <div key={title} className="rounded-2xl border border-line bg-surface p-4">
                <Icon name={icon as "user"} className="size-5 text-sun-deep" />
                <p className="mt-2 text-[0.82rem] font-bold text-ink">{title}</p>
                <p className="mt-1 text-[0.72rem] leading-5 text-muted">{text}</p>
              </div>
            ))}
          </section>
        </div>

        {/* ticket */}
        <div className="space-y-5 lg:col-span-5 lg:sticky lg:top-[calc(var(--nav-h)+1rem)]">
          <section className="rounded-2xl border border-line bg-surface p-5 shadow-lift" aria-label="جزئیات نماد">
            {!active ? (
              <div className="space-y-3">
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-40 w-full rounded-xl" />
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[0.95rem] font-bold text-ink">{active.name}</p>
                    <p className="mt-1 flex items-center gap-2 text-[0.7rem] text-muted">
                      <span dir="ltr">{active.symbol}</span> · {active.note}
                    </p>
                  </div>
                  <div className="text-end">
                    <p className="tnum text-[1.2rem] font-extrabold text-ink">{toman(active.price)}</p>
                    <ChangePill value={active.changePct} className="mt-1" />
                  </div>
                </div>
                <div className="mt-4">
                  <PriceChart series={active.series} up={active.changePct >= 0} label={active.name} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3 text-[0.72rem]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted">حجم</dt>
                    <dd className="tnum font-semibold text-ink">{compactToman(active.volume)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted">دسته</dt>
                    <dd className="font-semibold text-ink">
                      <Badge tone="outline">{FILTERS.find((f) => f.key === active.kind)?.label ?? "—"}</Badge>
                    </dd>
                  </div>
                </dl>
              </>
            )}
          </section>

          {active ? (
            <OrderPanel key={active.symbol} instrument={active} />
          ) : (
            <Skeleton className="h-64 w-full rounded-2xl" />
          )}

          <Watchlist
            items={watched}
            loading={!list}
            onPick={setSelected}
            onStar={toggleStar}
          />
        </div>
      </div>

      <RiskNotice className="mt-8" />
    </div>
  );
}

function Watchlist({
  items,
  loading,
  onPick,
  onStar,
}: {
  items: Instrument[];
  loading: boolean;
  onPick: (s: string) => void;
  onStar: (s: string) => void;
}) {
  return (
    <section aria-labelledby="watch-title" className="rounded-2xl border border-line bg-surface p-4">
      <h2 id="watch-title" className="text-[0.85rem] font-bold text-ink">
        واچ‌لیست من
      </h2>
      {loading ? (
        <div className="mt-3 space-y-2">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
      ) : items.length === 0 ? (
        <div className="mt-3 grid place-items-center gap-1 rounded-xl border border-dashed border-line p-5 text-center">
          <span className="grid size-9 place-items-center rounded-full bg-elevated text-muted">
            <Icon name="sparkle" className="size-4" />
          </span>
          <p className="text-[0.78rem] font-semibold text-ink">هنوز چیزی نشان نکردی</p>
          <p className="text-[0.7rem] text-muted">روی ستاره کنار هر نماد بزن تا اینجا بیاید.</p>
        </div>
      ) : (
        <ul className="mt-2 divide-y divide-line">
          {items.map((i) => (
            <li key={i.symbol} className="flex items-center gap-2 py-2">
              <button type="button" onClick={() => onPick(i.symbol)} className="min-w-0 flex-1 text-start">
                <p className="truncate text-[0.78rem] font-semibold text-ink">{i.name}</p>
                <p className="tnum text-[0.66rem] text-muted">{toman(i.price)}</p>
              </button>
              <ChangePill value={i.changePct} className="scale-90" />
              <button
                type="button"
                onClick={() => onStar(i.symbol)}
                aria-label={`حذف ${i.name} از واچ‌لیست`}
                className="grid size-7 place-items-center rounded-full text-sun-deep hover:bg-elevated"
              >
                <Icon name="close" className="size-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
