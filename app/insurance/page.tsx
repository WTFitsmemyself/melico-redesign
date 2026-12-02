import type { Metadata } from "next";
import { products, company } from "@/lib/api";
import { PageHero } from "@/components/site/page-hero";
import { InsuranceCatalog } from "@/components/insurance/catalog";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "بیمه‌های زندگی",
  description:
    "یازده طرح بیمه زندگی خاورمیانه: بازنشستگی تکمیلی، عمر زمانی، تمام عمر، مانده بدهکار، مستمری و طرح‌های متصل به طلا و نقره. مقایسه و استعلام آنلاین.",
};

export default function InsurancePage() {
  return (
    <>
      <PageHero
        eyebrow="سبد محصولات"
        title="طرحی که به زندگی امروزت می‌خورد"
        lead="ملیکو فقط بیمه زندگی می‌فروشد؛ از پوشش ساده تا اندوخته‌ای که به طلا و نقره وصل است. هر طرح را با زبان خودش توضیح داده‌ایم، بدون ستاره‌های ریز."
        aside={
          <div className="glass rounded-3xl p-5">
            <p className="text-[0.72rem] font-semibold text-muted">پشتوانه و مجوز</p>
            <p className="mt-2 text-[1rem] font-extrabold text-ink">{company.bank}</p>
            <ul className="mt-4 space-y-2.5 text-[0.8rem] text-muted">
              <li className="flex items-center gap-2">
                <Icon name="shield" className="size-4 text-sun-deep" />
                پروانه بیمه مرکزی {company.licence}
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" className="size-4 text-pos" />
                {company.solvency}
              </li>
              <li className="flex items-center gap-2">
                <Icon name="headset" className="size-4 text-sun-deep" />
                <a href={company.phoneHref} className="hover:text-ink" dir="ltr">
                  {company.phone}
                </a>
              </li>
            </ul>
          </div>
        }
      >
        <ButtonLink href="/insurance/quote" variant="sun" size="lg">
          استعلام قیمت
        </ButtonLink>
        <ButtonLink href="/support#claims" variant="outline" size="lg">
          راهنمای خسارت
        </ButtonLink>
      </PageHero>

      <InsuranceCatalog />

      <section className="container-x pb-20">
        <div className="grid gap-5 rounded-[2rem] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-[1.2rem] font-extrabold text-ink">مطمئن نیستی کدام طرح؟</h2>
            <p className="mt-2 max-w-[55ch] text-[0.86rem] leading-7 text-muted">
              یک سؤال ساده جواب می‌دهد: دنبال پوشش هستی یا ساختن اندوخته؟ اگر هر دو، از بازنشستگی تکمیلی شروع
              کن. اگر فقط پوشش، عمر زمانی ساده‌ترین راه است.
            </p>
          </div>
          <ButtonLink href="/insurance/quote" variant="primary" size="lg">
            راهنمای انتخاب طرح
          </ButtonLink>
        </div>
        <p className="mt-4 text-[0.72rem] text-muted">
          {products.length} طرح فعال · اطلاعات محصولات از وب‌سایت رسمی ملیکو گرفته شده است.
        </p>
      </section>
    </>
  );
}
