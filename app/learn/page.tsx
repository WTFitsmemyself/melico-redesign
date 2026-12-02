import type { Metadata } from "next";
import { PageHero, Breadcrumb } from "@/components/site/page-hero";
import { LearnHub } from "@/components/learn/learn-hub";
import { articles } from "@/lib/api";

export const metadata: Metadata = {
  title: "آموزش",
  description: "مقاله‌های کوتاه و روشن درباره بیمه عمر، سرمایه‌گذاری و سواد مالی — بدون اصطلاحات پیچیده.",
};

export default function LearnPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "آموزش" }]} />
      <PageHero
        eyebrow="آموزش"
        title={
          <>
            قبل از تصمیم،
            <br />
            ده دقیقه وقت بگذار.
          </>
        }
        lead="بیمه و سرمایه‌گذاری زبان خودشان را دارند. اینجا همان زبان را ساده می‌کنیم؛ بدون توصیه خرید و بدون وعده سود."
        aside={
          <div className="rounded-2xl border border-line bg-surface/80 p-5 shadow-lift backdrop-blur">
            <p className="text-[0.8rem] font-bold text-ink">از کجا شروع کنم؟</p>
            <ol className="mt-3 space-y-2.5 text-[0.78rem] text-muted">
              {[
                "با «بیمه عمر از صفر» شروع کن.",
                "بعد سرمایه فوتت را حساب کن.",
                "اگر می‌خواهی سرمایه‌گذاری کنی، مقاله ریسک را بخوان.",
              ].map((t, i) => (
                <li key={t} className="flex gap-2">
                  <span className="tnum grid size-5 shrink-0 place-items-center rounded-full bg-sun/15 text-[0.65rem] font-bold text-sun-deep">
                    {["۱", "۲", "۳"][i]}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[0.66rem] text-muted">{articles.length} مقاله، هر کدام کمتر از ۸ دقیقه.</p>
          </div>
        }
      />
      <div className="pt-10">
        <LearnHub />
      </div>
    </>
  );
}
