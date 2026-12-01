import Link from "next/link";
import { instruments } from "@/lib/api";
import { faNum, toman } from "@/lib/format";
import { Icon } from "@/components/ui/icons";
import { DemoTag, ChangePill, RiskLabel } from "@/components/ui/badge";
import { RiskNotice } from "@/components/ui/section";
import { Sparkline } from "@/components/invest/sparkline";

export function InvestTeaser() {
  const picks = instruments.filter((i) => ["طلا مهر", "آرام", "فولاد"].includes(i.symbol));

  return (
    <section className="section-y relative overflow-hidden" aria-labelledby="invest-title">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* editorial — deliberately asymmetric: 5 of 12 */}
          <div className="lg:col-span-5">
            <p className="eyebrow">سرمایه‌گذاری</p>
            <h2 id="invest-title" className="mt-3 text-display-l text-ink">
              بیمه‌ات را داشته باش،
              <br />
              پولت هم بیکار نماند.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[0.98rem] leading-8 text-muted">
              از صندوق طلا و درآمد ثابت تا سهام. بازار را ببین، سبدت را بچین و سفارش بده — همه از یک
              حساب، کنار بیمه‌نامه‌هایت.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                ["chart", "نمای زنده بازار و واچ‌لیست شخصی"],
                ["wallet", "سبد متنوع با نمایش سهم هر دارایی"],
                ["shield", "برچسب ریسک روی هر محصول، بدون استثنا"],
              ].map(([icon, text]) => (
                <li key={text} className="flex items-center gap-3 text-[0.88rem] font-medium text-ink">
                  <span className="grid size-8 place-items-center rounded-xl bg-sun/12 text-sun-deep">
                    <Icon name={icon as "chart"} className="size-4" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            <Link
              href="/invest"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[0.86rem] font-bold text-canvas transition hover:bg-navy"
            >
              ورود به بازار
              <Icon name="arrow" className="size-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
            <RiskNotice className="mt-6 max-w-md" />
          </div>

          {/* market card — 7 of 12 */}
          <div className="lg:col-span-7" data-reveal>
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-lift-lg">
              <div className="pointer-events-none absolute -end-20 -top-20 size-56 rounded-full bg-pos/10 blur-3xl" aria-hidden />
              <div className="flex items-center justify-between border-b border-line p-5">
                <div>
                  <p className="text-[0.8rem] font-bold text-ink">بازار امروز</p>
                  <p className="mt-1 flex items-center gap-2 text-[0.68rem] text-muted">
                    <span className="size-1.5 animate-breathe rounded-full bg-pos" /> به‌روزرسانی زنده
                    <DemoTag />
                  </p>
                </div>
                <div className="text-end">
                  <p dir="ltr" className="tnum text-[1.3rem] font-extrabold text-ink">۲,۴۸۰,۳۱۲</p>
                  <p className="mt-1 text-[0.7rem] font-bold text-pos">
                    <span className="tnum">+۰٫۶۲٪</span> شاخص کل
                  </p>
                </div>
              </div>

              <div className="divide-y divide-line">
                {picks.map((i, idx) => (
                  <div key={i.symbol} className="group flex items-center gap-3 p-4 transition-colors hover:bg-elevated/40">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-elevated text-[0.7rem] font-bold text-ink">
                      {i.symbol.slice(0, 2)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[0.85rem] font-bold text-ink">{i.name}</p>
                      <p className="mt-0.5 flex items-center gap-2 text-[0.66rem] text-muted">
                        <span className="tnum">{toman(i.price)}</span>
                        <RiskLabel risk={i.risk} className="scale-90" />
                      </p>
                    </div>
                    <div className="hidden w-24 sm:block">
                      <Sparkline id={`teaser-${idx}`} series={i.series} up={i.changePct >= 0} />
                    </div>
                    <ChangePill value={i.changePct} />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-line p-4 text-[0.72rem] text-muted">
                <span>۱۲ نماد و ۵ صندوق</span>
                <Link href="/invest" className="font-bold text-sun-deep hover:underline">
                  دیدن همه
                </Link>
              </div>
            </div>
            <p className="mt-3 text-center text-[0.65rem] text-muted">
              قیمت‌ها نمایشی است — هیچ سفارش واقعی ثبت نمی‌شود ({faNum(0)} ریال جابه‌جا نمی‌شود).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
