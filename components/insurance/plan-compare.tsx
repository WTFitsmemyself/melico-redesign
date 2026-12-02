"use client";

import { useState } from "react";
import { plans } from "@/lib/api";
import { faNum, toman } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Segmented } from "@/components/ui/segmented";
import { DemoTag } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";

type Pay = "installment" | "cash";

/** Demo pricing: cash = 12 installments less a clearly-labelled 5%. */
const CASH_DISCOUNT = 0.05;

export function PlanCompare({ slug }: { slug: string }) {
  const [pay, setPay] = useState<Pay>("installment");
  const cash = (monthly: number) => monthly * 12 * (1 - CASH_DISCOUNT);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-display-m text-ink">سه سطح، یک انتخاب</h2>
          <DemoTag />
        </div>
        <Segmented
          label="روش پرداخت"
          value={pay}
          onChange={setPay}
          options={[
            { value: "installment", label: "پرداخت ماهانه" },
            { value: "cash", label: "پرداخت یک‌جا" },
          ]}
          className="sm:w-64"
        />
      </div>

      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-lift">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-start">
            <caption className="sr-only">مقایسه سه سطح پوشش، قیمت‌ها نمایشی است</caption>
            <thead>
              <tr className="border-b border-line bg-elevated/60">
                <th scope="col" className="p-4 text-start text-[0.72rem] font-semibold text-muted">
                  سطح
                </th>
                <th scope="col" className="p-4 text-start text-[0.72rem] font-semibold text-muted">
                  سرمایه فوت
                </th>
                <th scope="col" className="p-4 text-start text-[0.72rem] font-semibold text-muted">
                  {pay === "installment" ? "حق بیمه ماهانه" : "پرداخت یک‌جا (سالانه)"}
                </th>
                <th scope="col" className="p-4 text-start text-[0.72rem] font-semibold text-muted">
                  چه چیزی دارد
                </th>
                <th scope="col" className="p-4">
                  <span className="sr-only">انتخاب</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr
                  key={p.id}
                  className={cn(
                    "border-b border-line/70 align-top transition-colors last:border-0 hover:bg-elevated/30",
                    p.recommended && "bg-sun/[0.05]",
                  )}
                >
                  <th scope="row" className="p-4 text-start">
                    <div className="flex items-center gap-2">
                      <span className="text-[0.98rem] font-extrabold text-ink">{p.name}</span>
                      {p.recommended && <span className="rounded-full bg-sun px-2 py-0.5 text-[0.6rem] font-bold text-[hsl(227_100%_15%)]">پیشنهاد</span>}
                    </div>
                    <p className="mt-1 max-w-[18ch] text-[0.72rem] leading-5 text-muted">{p.blurb}</p>
                  </th>
                  <td className="tnum p-4 text-[0.86rem] font-bold text-ink">{toman(p.coverage)}</td>
                  <td className="p-4">
                    <p className="tnum text-[0.98rem] font-extrabold text-ink">
                      {pay === "installment" ? toman(p.monthly) : toman(cash(p.monthly))}
                    </p>
                    <p className="mt-1 text-[0.68rem] text-muted">
                      {pay === "installment"
                        ? `معادل سالانه ${toman(p.monthly * 12)}`
                        : `${faNum(CASH_DISCOUNT * 100)}٪ کمتر از مجموع اقساط`}
                    </p>
                  </td>
                  <td className="p-4">
                    <ul className="space-y-1.5">
                      {p.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-1.5 text-[0.76rem] leading-5 text-muted">
                          <Icon name="check" className="mt-0.5 size-3.5 shrink-0 text-pos" />
                          {perk}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-4 text-center">
                    <ButtonLink
                      href={`/insurance/quote?product=${slug}&plan=${p.id}&pay=${pay}`}
                      variant={p.recommended ? "sun" : "outline"}
                      size="sm"
                    >
                      انتخاب
                    </ButtonLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-[0.72rem] leading-5 text-muted">
        اعداد بالا ساختگی و فقط برای نمایش رابط کاربری است؛ قیمت واقعی پس از ارزیابی سن، سابقه سلامت و شرایط
        صدور اعلام می‌شود. انتخاب سطح، تعهدی ایجاد نمی‌کند.
      </p>
    </div>
  );
}
