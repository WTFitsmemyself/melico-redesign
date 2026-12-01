import Link from "next/link";
import { company, products } from "@/lib/api";
import { Icon, BrandMark } from "@/components/ui/icons";

function Placeholder({ children }: { children: string }) {
  return (
    <span className="rounded border border-dashed border-sun-deep/40 bg-sun/8 px-1.5 py-0.5 text-[0.7rem] text-sun-deep" title="این مقدار باید پیش از انتشار جایگزین شود">
      {children}
    </span>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-surface">
      <div className="pointer-events-none absolute -top-40 start-1/4 size-[520px] rounded-full bg-sun/10 blur-3xl" aria-hidden />
      <div className="container-x relative py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <BrandMark className="size-9" />
              <span className="flex flex-col leading-none">
                <span className="text-[1.05rem] font-extrabold text-ink">ملیکو</span>
                <span className="mt-1 text-[0.62rem] text-muted">بیمه زندگی خاورمیانه</span>
              </span>
            </Link>
            <p className="max-w-[28ch] text-[0.85rem] leading-6 text-muted">
              خدمات متفاوت در عرصه بیمه‌های زندگی؛ با پشتوانه {company.bank}.
            </p>
            <div className="flex items-center gap-2 text-[0.72rem] text-muted">
              <Icon name="shield" className="size-4 text-sun-deep" />
              {company.solvency}
            </div>
          </div>

          <nav aria-label="محصولات" className="space-y-3">
            <h2 className="text-[0.8rem] font-bold text-ink">محصولات</h2>
            <ul className="space-y-2">
              {products.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link href={`/insurance/${p.slug}`} className="link-underline text-[0.83rem] text-muted hover:text-ink">
                    {p.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/insurance" className="text-[0.83rem] font-semibold text-sun-deep hover:underline">
                  همه محصولات
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="راهنما" className="space-y-3">
            <h2 className="text-[0.8rem] font-bold text-ink">راهنما</h2>
            <ul className="space-y-2 text-[0.83rem] text-muted">
              {[
                ["/invest", "سرمایه‌گذاری"],
                ["/learn", "آموزش"],
                ["/support", "پشتیبانی"],
                ["/support#claims", "راهنمای خسارت"],
                ["/support#faq", "سوالات متداول"],
                ["/account", "حساب من"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="link-underline hover:text-ink">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <h2 className="text-[0.8rem] font-bold text-ink">ارتباط با ما</h2>
            <ul className="space-y-2.5 text-[0.83rem] text-muted">
              <li>
                <a href={company.phoneHref} className="flex items-center gap-2 hover:text-ink">
                  <Icon name="phone" className="size-4 text-sun-deep" />
                  <span dir="ltr">{company.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-ink">
                  <Icon name="mail" className="size-4 text-sun-deep" />
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2 leading-6">
                <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-sun-deep" />
                {company.address}
              </li>
              <li className="flex items-center gap-2">
                <Icon name="clock" className="size-4 text-sun-deep" />
                {company.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-3 rounded-2xl border border-line bg-canvas/60 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["مجوز بیمه مرکزی", `شماره ${company.licence}`],
            ["کد نمایندگی", "PLACEHOLDER"],
            ["مجوز کارگزاری سازمان بورس", "PLACEHOLDER"],
            ["ای‌نماد / ساماندهی", "PLACEHOLDER"],
          ].map(([label, value]) => (
            <div key={label} className="space-y-1">
              <p className="text-[0.68rem] font-semibold text-muted">{label}</p>
              {value === "PLACEHOLDER" ? (
                <Placeholder>[جایگزین شود]</Placeholder>
              ) : (
                <p className="text-[0.78rem] font-medium text-ink">{value}</p>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 rounded-xl bg-sun/8 p-3 text-[0.72rem] leading-6 text-sun-deep">
          هشدار ریسک: سرمایه‌گذاری در بازار سرمایه و طرح‌های متصل به دارایی با ریسک همراه است؛ ارزش اندوخته
          می‌تواند کاهش یابد و هیچ بازدهی تضمین نمی‌شود. اعداد و قیمت‌های این سایت نمایشی‌اند.
        </p>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[0.72rem] text-muted sm:flex-row sm:items-center">
          <p>© {new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date("2026-12-02"))} بیمه زندگی خاورمیانه. تمام حقوق محفوظ است.</p>
          <p className="flex items-center gap-2">
            <span className="size-1.5 animate-breathe rounded-full bg-pos" aria-hidden />
            نسخه نمایشی رابط کاربری — داده‌ها واقعی نیستند
          </p>
        </div>
      </div>
    </footer>
  );
}
