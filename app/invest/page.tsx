import type { Metadata } from "next";
import { PageHero, Breadcrumb } from "@/components/site/page-hero";
import { MarketBoard } from "@/components/invest/market-board";
import { Badge, DemoTag } from "@/components/ui/badge";
import { faNum } from "@/lib/format";

export const metadata: Metadata = {
  title: "سرمایه‌گذاری و بازار",
  description:
    "نمای بازار، واچ‌لیست، نمودار قیمت، خرید و فروش سهام و صندوق‌ها، و سبد دارایی — همه در یک حساب، کنار بیمه‌نامه‌ها.",
};

export default function InvestPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "سرمایه‌گذاری" }]} />
      <PageHero
        eyebrow="بازار سرمایه"
        title={
          <>
            بازار را ببین،
            <br />
            با چشم باز سفارش بده.
          </>
        }
        lead="سهام، صندوق سهامی، درآمد ثابت و طلا و نقره — با برچسب ریسک روی هر محصول و هشدار شفاف. همه داده‌های این صفحه نمایشی‌اند."
        aside={
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-lift">
            <div className="flex items-center justify-between">
              <p className="text-[0.8rem] font-bold text-ink">وضعیت بازار</p>
              <Badge tone="pos">نمایشی باز</Badge>
            </div>
            <dl className="mt-4 space-y-2.5 text-[0.8rem]">
              {[
                ["شاخص کل", faNum(2480312)],
                ["تغییر امروز", "+۰٫۶۲٪"],
                ["نمادهای فعال", "۱۰"],
                ["ساعت معاملات", "۹:۰۰ تا ۱۲:۳۰"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="tnum font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex items-center gap-2 text-[0.66rem] text-muted">
              <DemoTag /> قیمت‌ها ساختگی‌اند و مبنای معامله نیستند.
            </p>
          </div>
        }
      />
      <div className="pt-10">
        <MarketBoard />
      </div>
    </>
  );
}
