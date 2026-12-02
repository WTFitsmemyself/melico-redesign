import { holdings } from "@/lib/api";
import { compactToman, faNum, toman } from "@/lib/format";
import { ChangePill, DemoTag, RiskLabel } from "@/components/ui/badge";
import type { AssetKind, Risk } from "@/lib/api";

const RISK: Record<AssetKind, Risk> = { stock: "high", fund: "high", fixed: "low", gold: "medium", silver: "medium" };

/** Allocation view — a conic-gradient donut, zero JS. */
export function Portfolio() {
  const total = holdings.reduce((s, h) => s + h.value, 0);
  const change = holdings.reduce((s, h) => s + (h.value * h.changePct) / 100, 0);

  let acc = 0;
  const stops = holdings
    .map((h, i) => {
      const from = acc;
      acc += h.weight;
      const tone = ["hsl(var(--sun))", "hsl(var(--navy))", "hsl(var(--pos))", "hsl(var(--sun-deep))"][i % 4];
      return `${tone} ${from}% ${acc}%`;
    })
    .join(", ");

  return (
    <section aria-labelledby="pf-title" className="rounded-2xl border border-line bg-surface p-5 shadow-lift">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="pf-title" className="flex items-center gap-2 text-[0.95rem] font-bold text-ink">
            سبد نمونه <DemoTag />
          </h2>
          <p className="mt-1 text-[0.72rem] text-muted">دارایی ساختگی برای نمایش نمای تخصیص.</p>
        </div>
        <div className="text-end">
          <p className="tnum text-[1.15rem] font-extrabold text-ink">{toman(total)}</p>
          <p className="mt-1 flex items-center justify-end gap-1.5 text-[0.7rem] text-muted">
            امروز <ChangePill value={(change / total) * 100} className="scale-90" />
          </p>
        </div>
      </div>

      <div className="mt-5 grid items-center gap-5 sm:grid-cols-[132px_1fr]">
        <div
          role="img"
          aria-label={`تخصیص سبد: ${holdings.map((h) => `${h.name} ${faNum(h.weight)} درصد`).join("، ")}`}
          className="relative mx-auto size-32 rounded-full"
          style={{ background: `conic-gradient(${stops})` }}
        >
          <div className="absolute inset-[18%] grid place-items-center rounded-full bg-surface text-center">
            <span className="text-[0.62rem] text-muted">ارزش</span>
            <span className="tnum text-[0.72rem] font-bold text-ink">{compactToman(total)}</span>
          </div>
        </div>

        <ul className="space-y-2.5">
          {holdings.map((h, i) => (
            <li key={h.symbol} className="flex items-center gap-2 text-[0.76rem]">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: ["hsl(var(--sun))", "hsl(var(--navy))", "hsl(var(--pos))", "hsl(var(--sun-deep))"][i % 4] }}
                aria-hidden
              />
              <span className="min-w-0 flex-1 truncate font-semibold text-ink">{h.name}</span>
              <RiskLabel risk={RISK[h.kind]} className="scale-90" />
              <span className="tnum w-9 text-end text-muted">{faNum(h.weight)}٪</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
