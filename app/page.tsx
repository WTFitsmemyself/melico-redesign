import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { ProductsBento } from "@/components/home/products-bento";
import { HowItWorks, Faq, CtaBand } from "@/components/home/sections";
import { InvestTeaser } from "@/components/home/invest-teaser";
import { ScrollStory } from "@/components/home/scroll-story";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "بیمه زندگی خاورمیانه",
  description:
    "استعلام قیمت بیمه زندگی در ۳۰ ثانیه، ۱۱ طرح بیمه عمر و سرمایه‌گذاری، و بازار سرمایه در یک حساب. با پشتوانه بانک خاورمیانه.",
};

const strip = [
  "پشتوانه بانک خاورمیانه",
  "پروانه بیمه مرکزی ۶۴۰۳۱/۱۰۰/۹۵",
  "توانگری مالی سطح یک",
  "۱۱ طرح بیمه زندگی",
  "استعلام آنلاین در ۳۰ ثانیه",
  "پشتیبانی ۰۲۱-۴۱۳۶۳۰۰۰",
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="overflow-hidden border-y border-line bg-surface/60 py-3" aria-hidden>
        <div className="flex w-max animate-marquee items-center gap-10 pe-10">
          {[...strip, ...strip].map((s, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap text-[0.72rem] font-medium text-muted">
              <Icon name="sun" className="size-3.5 text-sun" />
              {s}
            </span>
          ))}
        </div>
      </div>

      <ProductsBento />
      <HowItWorks />
      <InvestTeaser />
      <ScrollStory />
      <Faq />
      <CtaBand />
    </>
  );
}
