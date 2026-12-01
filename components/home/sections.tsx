import Link from "next/link";
import { faqs } from "@/lib/api";
import { Icon } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/button";
import { SectionHead } from "@/components/ui/section";

export function HowItWorks() {
  const steps = [
    { n: "۰۱", title: "طرح را انتخاب کن", body: "از بین ۱۱ طرح زندگی، آن‌که به امروزت می‌خورد را پیدا کن. راهنمای هر طرح کنارش هست." },
    { n: "۰۲", title: "استعلام بگیر", body: "سن و سرمایه فوتت را وارد کن؛ قیمت تقریبی همان لحظه نمایش داده می‌شود." },
    { n: "۰۳", title: "تأیید و صدور", body: "کارشناس ما شرایط را نهایی می‌کند و بیمه‌نامه‌ات صادر می‌شود — بخشی از مسیر کاملاً آنلاین است." },
  ];

  return (
    <section className="section-y border-y border-line bg-surface/50" aria-labelledby="how-title">
      <div className="container-x">
        <SectionHead
          eyebrow="مسیر خرید"
          title={<span id="how-title">سه قدم، بدون کاغذبازی</span>}
          lead="هر مرحله را می‌شود نیمه‌کاره رها کرد و بعد برگشت. هیچ‌چیز از دست نمی‌رود."
        />
        <ol className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {steps.map((s, i) => (
            <li key={s.n} className="relative" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
              <div className="flex items-center gap-3">
                <span className="tnum grid size-11 place-items-center rounded-2xl border border-line bg-canvas text-[0.85rem] font-extrabold text-sun-deep">
                  {s.n}
                </span>
                {i < steps.length - 1 && (
                  <span className="hidden h-px flex-1 bg-gradient-to-l from-line to-transparent sm:block" aria-hidden />
                )}
              </div>
              <h3 className="mt-5 text-[1.05rem] font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-[0.86rem] leading-7 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-canvas/70 p-4">
          <Icon name="bolt" className="size-5 text-sun-deep" />
          <p className="flex-1 text-[0.84rem] text-muted">
            عجله داری؟ استعلام سریع صفحه اول، در کمتر از ۳۰ ثانیه قیمت تقریبی می‌دهد.
          </p>
          <Link href="/insurance/quote" className="text-[0.82rem] font-bold text-sun-deep hover:underline">
            همین حالا
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="section-y" aria-labelledby="faq-title">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">سوالات متداول</p>
          <h2 id="faq-title" className="mt-3 text-display-m text-ink">
            چیزهایی که بیشتر از ما می‌پرسند
          </h2>
          <p className="mt-3 text-[0.92rem] leading-7 text-muted">
            جواب سوالت اینجا نبود؟ پشتیبانی انسانی، شنبه تا چهارشنبه ۸ تا ۱۶.
          </p>
          <ButtonLink href="/support" variant="outline" size="sm" className="mt-5">
            تماس با پشتیبانی
          </ButtonLink>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.slice(0, 5).map((f) => (
            <details key={f.q} className="group py-4" name="faq">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.92rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition duration-300 group-open:rotate-45 group-open:border-sun-deep/40 group-open:text-sun-deep">
                  <Icon name="plus" className="size-4" />
                </span>
              </summary>
              <p className="mt-3 max-w-[62ch] text-[0.86rem] leading-7 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="container-x section-y">
      <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-ink px-6 py-14 text-canvas sm:px-12">
        <div className="pointer-events-none absolute -end-24 -top-24 size-72 rounded-full bg-sun/25 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-32 start-1/4 size-80 rounded-full bg-sun/10 blur-3xl" aria-hidden />
        <div className="grain absolute inset-0" aria-hidden />
        <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[0.75rem] font-semibold text-sun">قدم بعدی</p>
            <h2 className="mt-3 text-display-m text-canvas">قیمتت را بدان، بعد تصمیم بگیر.</h2>
            <p className="mt-3 text-[0.92rem] leading-7 text-canvas/70">
              استعلام گرفتن هیچ تعهدی ایجاد نمی‌کند. عدد را ببین، مقایسه کن، و اگر مناسب بود ادامه بده.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/insurance/quote" variant="sun" size="lg">
              استعلام قیمت
            </ButtonLink>
            <ButtonLink href="/account" variant="outline" size="lg" className="border-canvas/25 bg-transparent text-canvas hover:bg-canvas/10">
              ورود به حساب
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
