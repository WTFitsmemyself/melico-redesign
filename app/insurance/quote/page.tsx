import type { Metadata } from "next";
import { productBySlug } from "@/lib/api";
import { Breadcrumb } from "@/components/site/page-hero";
import { QuoteWizard } from "@/components/insurance/quote-wizard";
import { Icon } from "@/components/ui/icons";
import type { QuoteInput } from "@/lib/api";

export const metadata: Metadata = {
  title: "استعلام قیمت بیمه زندگی",
  description: "در چهار قدم، قیمت تقریبی بیمه زندگی خودت را ببین. بدون ثبت‌نام، بدون تعهد.",
};

const num = (v: string | string[] | undefined, fallback: number) => {
  const n = Number(typeof v === "string" ? v : NaN);
  return Number.isFinite(n) ? n : fallback;
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const slug = typeof sp.product === "string" && productBySlug(sp.product) ? sp.product : undefined;
  const pay = sp.pay === "cash" ? "yearly" : "monthly";

  const defaults: Partial<QuoteInput & { name: string; phone: string; consent: true }> = {
    productSlug: slug,
    age: num(sp.age, 34),
    coverage: num(sp.coverage, 1_000_000_000),
    term: 15,
    frequency: pay,
    accident: true,
  };

  return (
    <>
      <Breadcrumb items={[{ href: "/insurance", label: "بیمه‌های زندگی" }, { label: "استعلام قیمت" }]} />

      <div className="border-b border-line bg-surface/50">
        <div className="container-x flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[1.5rem] font-extrabold text-ink sm:text-[1.8rem]">قیمتت را ببین، بعد تصمیم بگیر</h1>
            <p className="mt-1.5 max-w-[60ch] text-[0.85rem] leading-6 text-muted">
              چهار قدم کوتاه، بدون ثبت‌نام. هر جا خواستی می‌توانی برگردی و شرایط را عوض کنی.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.72rem] text-muted">
            <li className="flex items-center gap-1.5">
              <Icon name="lock" className="size-4 text-sun-deep" /> اطلاعاتت جایی ذخیره نمی‌شود
            </li>
            <li className="flex items-center gap-1.5">
              <Icon name="clock" className="size-4 text-sun-deep" /> حدود ۲ دقیقه
            </li>
            <li className="flex items-center gap-1.5">
              <Icon name="shield" className="size-4 text-sun-deep" /> پشتوانه بانک خاورمیانه
            </li>
          </ul>
        </div>
      </div>

      <QuoteWizard defaults={defaults} />
    </>
  );
}
