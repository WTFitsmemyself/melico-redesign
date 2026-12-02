"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { articles } from "@/lib/api";
import { faNum, jalali } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/icons";

const CATEGORIES = ["همه", "بیمه", "سرمایه‌گذاری", "سواد مالی"] as const;

export function LearnHub() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("همه");

  const list = useMemo(() => {
    const needle = q.trim();
    return articles.filter(
      (a) =>
        (cat === "همه" || a.category === cat) &&
        (!needle || `${a.title} ${a.excerpt} ${a.category}`.includes(needle)),
    );
  }, [q, cat]);

  return (
    <div className="container-x pb-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-sm">
          <span className="sr-only">جستجو در مقاله‌ها</span>
          <Icon name="search" className="pointer-events-none absolute inset-y-0 start-4 my-auto size-4 text-muted" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="دنبال چه موضوعی هستی؟"
            className="h-11 w-full rounded-full border border-line bg-surface ps-11 pe-4 text-[0.9rem] text-ink outline-none transition placeholder:text-muted/70 focus:border-sun-deep/60 focus:ring-4 focus:ring-sun/15"
          />
        </label>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto" role="tablist" aria-label="دسته‌بندی">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-2 text-[0.76rem] font-semibold transition",
                cat === c ? "bg-ink text-canvas" : "bg-elevated text-muted hover:text-ink",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[0.74rem] text-muted" aria-live="polite">
        {faNum(list.length)} مقاله
      </p>

      {list.length === 0 ? (
        <div className="mt-10 grid place-items-center gap-2 rounded-2xl border border-dashed border-line p-12 text-center">
          <span className="grid size-11 place-items-center rounded-full bg-elevated text-muted">
            <Icon name="search" className="size-5" />
          </span>
          <p className="text-[0.95rem] font-bold text-ink">چیزی پیدا نشد</p>
          <p className="max-w-[34ch] text-[0.8rem] text-muted">عبارت کوتاه‌تری امتحان کن یا همه دسته‌ها را ببین.</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setCat("همه");
            }}
            className="mt-1 text-[0.78rem] font-bold text-sun-deep hover:underline"
          >
            پاک کردن فیلترها
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a, i) => (
            <li key={a.slug} className={cn(i === 0 && "md:col-span-2 lg:col-span-2")}>
              <Link
                href={`/learn/${a.slug}`}
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-lift transition duration-300 ease-sun hover:-translate-y-1 hover:shadow-lift-lg",
                  i === 0 && "lg:flex-row lg:items-center lg:gap-8 lg:p-8",
                )}
              >
                <div className="pointer-events-none absolute -end-16 -top-16 size-40 rounded-full bg-sun/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 lg:opacity-0" aria-hidden />
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-[0.7rem] text-muted">
                    <span className="rounded-full bg-sun/12 px-2.5 py-1 font-bold text-sun-deep">{a.category}</span>
                    <span>{faNum(a.minutes)} دقیقه مطالعه</span>
                  </div>
                  <h2 className={cn("mt-4 text-[1.05rem] font-bold leading-7 text-ink", i === 0 && "lg:text-display-m lg:leading-tight")}>
                    {a.title}
                  </h2>
                  <p className="mt-2 text-[0.85rem] leading-7 text-muted">{a.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between text-[0.7rem] text-muted">
                    <time dateTime={a.date}>{jalali(a.date, { month: "long", day: "numeric" })}</time>
                    <span className="flex items-center gap-1 font-bold text-sun-deep">
                      بخوان
                      <Icon name="arrow" className="size-3.5 rotate-180 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
