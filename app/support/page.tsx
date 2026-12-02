import type { Metadata } from "next";
import { PageHero, Breadcrumb } from "@/components/site/page-hero";
import { Faq } from "@/components/home/sections";
import { company } from "@/lib/api";
import { Icon } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/button";
import { Badge, DemoTag } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "پشتیبانی و خسارت",
  description: "تماس با ملیکو، راهنمای قدم‌به‌قدم دریافت خسارت و پاسخ سوالات متداول بیمه زندگی.",
};

const CLAIM_STEPS = [
  { n: "۱", title: "خبر بده", body: "هرچه زودتر با پشتیبانی تماس بگیر یا فرم خسارت را پر کن. شماره بیمه‌نامه و تاریخ حادثه را آماده داشته باش." },
  { n: "۲", title: "مدارک را بفرست", body: "گواهی فوت یا گزارش پزشکی قانونی، مدارک هویتی ذی‌نفع و اصل بیمه‌نامه. برای پوشش حادثه، گزارش نیروی انتظامی هم لازم است." },
  { n: "۳", title: "بررسی پرونده", body: "کارشناس پرونده را بررسی می‌کند و اگر چیزی کم باشد، یک‌بار و کامل اعلام می‌کند — نه تکه‌تکه." },
  { n: "۴", title: "پرداخت", body: "پس از تأیید، سرمایه بیمه‌نامه به ذی‌نفع پرداخت می‌شود. شماره پیگیری را نگه دار." },
];

export default function SupportPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "پشتیبانی" }]} />
      <PageHero
        eyebrow="پشتیبانی"
        title={
          <>
            یک آدم واقعی،
            <br />
            پشت هر تماس.
          </>
        }
        lead="برای سوال درباره بیمه‌نامه، تمدید یا خسارت، راه‌های زیر سریع‌ترین‌اند. ساعات پاسخ‌گویی، شنبه تا چهارشنبه."
        aside={
          <div className="rounded-2xl border border-line bg-surface/80 p-5 shadow-lift backdrop-blur">
            <p className="text-[0.8rem] font-bold text-ink">تماس مستقیم</p>
            <a href={company.phoneHref} dir="ltr" className="tnum mt-2 block text-[1.4rem] font-extrabold text-ink hover:text-sun-deep">
              {company.phone}
            </a>
            <p className="mt-1 text-[0.72rem] text-muted">{company.hours}</p>
            <div className="mt-4 grid gap-2">
              <ButtonLink href={company.phoneHref} variant="sun" size="sm" block>
                تماس تلفنی
              </ButtonLink>
              <ButtonLink href={`mailto:${company.email}`} variant="outline" size="sm" block>
                ارسال ایمیل
              </ButtonLink>
            </div>
          </div>
        }
      />

      <div className="container-x space-y-14 py-12">
        <section aria-labelledby="contact-title">
          <h2 id="contact-title" className="text-display-m text-ink">
            راه‌های ارتباط
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "phone", title: "تلفن", value: company.phone, href: company.phoneHref, ltr: true },
              { icon: "mail", title: "ایمیل", value: company.email, href: `mailto:${company.email}` },
              { icon: "pin", title: "نشانی", value: company.address },
              { icon: "clock", title: "ساعات کاری", value: company.hours },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-line bg-surface p-4">
                <span className="grid size-9 place-items-center rounded-xl bg-sun/12 text-sun-deep">
                  <Icon name={c.icon as "phone"} className="size-4" />
                </span>
                <p className="mt-3 text-[0.72rem] text-muted">{c.title}</p>
                {c.href ? (
                  <a href={c.href} dir={c.ltr ? "ltr" : undefined} className="mt-1 block text-[0.82rem] font-bold leading-6 text-ink hover:text-sun-deep">
                    {c.value}
                  </a>
                ) : (
                  <p className="mt-1 text-[0.82rem] font-semibold leading-6 text-ink">{c.value}</p>
                )}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[0.72rem] text-muted">
            کد پستی: <span className="tnum">{company.postal}</span> · فکس: <span className="tnum" dir="ltr">{company.fax}</span>
          </p>
        </section>

        <section id="claims" aria-labelledby="claims-title" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">راهنمای خسارت</p>
              <h2 id="claims-title" className="mt-3 text-display-m text-ink">
                چهار قدم تا دریافت خسارت
              </h2>
            </div>
            <Badge tone="outline">پرونده کامل، پرداخت سریع‌تر</Badge>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {CLAIM_STEPS.map((s) => (
              <li key={s.n} className="relative rounded-2xl border border-line bg-surface p-5">
                <span className="tnum grid size-9 place-items-center rounded-xl bg-ink text-[0.8rem] font-extrabold text-canvas">
                  {s.n}
                </span>
                <h3 className="mt-4 text-[0.92rem] font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-[0.8rem] leading-6 text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5 rounded-2xl bg-elevated/70 p-4 text-[0.8rem] leading-7 text-muted">
            <strong className="font-bold text-ink">مدارک پرونده فوت:</strong> گواهی فوت، مدارک هویتی ذی‌نفع، اصل بیمه‌نامه.
            برای نقص عضو، گزارش پزشکی قانونی تعیین‌کننده است. یک کپی از همه مدارک برای خودت نگه دار.
          </div>
        </section>

        <section className="rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-display-m text-ink">هنوز سوالی مانده؟</h2>
              <p className="mt-2 text-[0.88rem] text-muted">استعلام قیمت بگیر یا با کارشناس حرف بزن — هر دو راه باز است.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ButtonLink href="/insurance/quote" variant="sun">
                استعلام قیمت
              </ButtonLink>
              <ButtonLink href={company.phoneHref} variant="outline">
                تماس با کارشناس
              </ButtonLink>
            </div>
          </div>
        </section>
      </div>

      <Faq />

      <p className="container-x pb-16 text-[0.7rem] text-muted">
        نمونه پاسخ‌ها و زمان‌های نمایشی‌اند. <DemoTag /> پیش از انتشار، متن‌ها با رویه رسمی شرکت تطبیق داده شود.
      </p>
    </>
  );
}
