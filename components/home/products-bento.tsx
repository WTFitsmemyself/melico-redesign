import Link from "next/link";
import { products } from "@/lib/api";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";

const iconFor = {
  sprout: "sprout",
  shield: "shield",
  sun: "sun",
  leaf: "leaf",
  gold: "gold",
  silver: "silver",
  family: "family",
  clock: "clock",
} as const;

export function ProductsBento() {
  const featured = products.filter((p) => p.featured);
  const rest = products.filter((p) => !p.featured);

  return (
    <section id="products" className="section-y relative" aria-labelledby="products-title">
      <div className="container-x">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">محصولات</p>
            <h2 id="products-title" className="mt-3 text-display-l text-ink">
              هر زندگی، یک طرح.
            </h2>
            <p className="mt-3 max-w-[54ch] text-[0.98rem] leading-7 text-muted">
              ملیکو فقط بیمه زندگی می‌فروشد؛ یعنی در همان کاری تخصص دارد که برایش ساخته شده. طرح‌ها را
              بر اساس چیزی که امروز لازم داری انتخاب کن.
            </p>
          </div>
          <Link
            href="/insurance"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-line px-4 py-2 text-[0.82rem] font-semibold text-ink transition hover:border-ink/30 hover:bg-surface sm:self-auto"
          >
            همه ۱۱ طرح
            <Icon name="arrow" className="size-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {featured.map((p, idx) => (
            <Link
              key={p.slug}
              href={`/insurance/${p.slug}`}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${idx * 80}ms` }}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition duration-500 ease-sun hover:-translate-y-1 hover:shadow-lift-lg",
                idx === 0
                  ? "border-transparent bg-ink text-canvas lg:min-h-[340px]"
                  : "border-line bg-surface text-ink",
              )}
            >
              {idx === 0 && (
                <>
                  <span className="pointer-events-none absolute -end-20 -top-20 size-56 rounded-full bg-sun/30 blur-3xl" aria-hidden />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-sun/60 to-transparent" aria-hidden />
                </>
              )}
              <div className="relative">
                <span
                  className={cn(
                    "grid size-12 place-items-center rounded-2xl transition duration-500 ease-sun group-hover:scale-105",
                    idx === 0 ? "bg-sun text-[hsl(227_100%_15%)]" : "bg-sun/12 text-sun-deep",
                  )}
                >
                  <Icon name={p.icon} className="size-6" />
                </span>
                <p className={cn("mt-5 text-[0.62rem] font-semibold tracking-wide", idx === 0 ? "text-canvas/50" : "text-muted")}>
                  {p.en}
                </p>
                <h3 className="mt-1 text-[1.35rem] font-extrabold">{p.title}</h3>
                <p className={cn("mt-3 max-w-[34ch] text-[0.86rem] leading-6", idx === 0 ? "text-canvas/70" : "text-muted")}>
                  {p.tagline}
                </p>
              </div>
              <div className="relative mt-6 flex items-center justify-between">
                <Badge tone={idx === 0 ? "outline" : "neutral"} className={idx === 0 ? "border-canvas/20 text-canvas/70" : ""}>
                  {p.ageRange[0]} تا {p.ageRange[1]} سال
                </Badge>
                <span className={cn("grid size-9 place-items-center rounded-full transition duration-300", idx === 0 ? "bg-canvas/10 text-canvas group-hover:bg-sun group-hover:text-ink" : "bg-elevated text-ink group-hover:bg-ink group-hover:text-canvas")}>
                  <Icon name="arrow" className="size-4 rotate-180" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((p, i) => (
            <Link
              key={p.slug}
              href={`/insurance/${p.slug}`}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 40}ms` }}
              className="group flex items-center gap-3 rounded-2xl border border-line bg-surface/60 p-3.5 transition duration-300 ease-sun hover:border-sun-deep/40 hover:bg-surface"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-elevated text-ink transition group-hover:bg-sun/15 group-hover:text-sun-deep">
                <Icon name={iconFor[p.icon]} className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.82rem] font-bold text-ink">{p.title}</span>
                <span className="block truncate text-[0.68rem] text-muted">{p.en}</span>
              </span>
              <Icon name="chevron" className="size-3.5 shrink-0 rotate-180 text-muted transition group-hover:-translate-x-0.5 group-hover:text-ink" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
