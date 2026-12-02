"use client";

import { useState } from "react";
import { api, type Instrument, type Order } from "@/lib/api";
import { digitsEn, faNum, toman } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Badge, DemoTag, RiskLabel } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icons";
import { Segmented } from "@/components/ui/segmented";
import { RiskNotice } from "@/components/ui/section";

const CHIPS = [5_000_000, 20_000_000, 50_000_000];

/**
 * Demo order ticket. Every terminal state is reachable:
 * idle → submitting → success | error, plus the market-closed path.
 */
export function OrderPanel({ instrument }: { instrument: Instrument }) {
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("20000000");
  const [open, setOpen] = useState(true);
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  const value = Number(digitsEn(amount).replace(/[^\d]/g, ""));
  const invalid = !value || value < 100_000;
  const units = value ? value / instrument.price : 0;

  async function submit() {
    if (invalid) {
      setError("حداقل مبلغ سفارش ۱۰۰ هزار تومان است.");
      setState("error");
      return;
    }
    setState("submitting");
    setError("");
    try {
      const res = await api.placeOrder({
        symbol: instrument.symbol,
        side,
        amount: value,
        marketOpen: open,
      });
      setOrder(res);
      setState("success");
    } catch (e) {
      setError(e instanceof Error ? e.message : "سفارش ثبت نشد. دوباره تلاش کن.");
      setState("error");
    }
  }

  const closed = !open;

  return (
    <section
      aria-labelledby="order-title"
      className="relative overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-lift"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="order-title" className="flex items-center gap-2 text-[1rem] font-bold text-ink">
            ثبت سفارش
            <DemoTag />
          </h2>
          <p className="mt-1 text-[0.72rem] text-muted">هیچ سفارش واقعی به بازار ارسال نمی‌شود.</p>
        </div>
        <RiskLabel risk={instrument.risk} />
      </div>

      <div className="mt-4">
        <Segmented
          label="نوع سفارش"
          value={side}
          onChange={(v) => {
            setSide(v);
            setState("idle");
          }}
          options={[
            { value: "buy", label: "خرید" },
            { value: "sell", label: "فروش" },
          ]}
        />
      </div>

      <label htmlFor="order-amount" className="mt-4 block text-[0.8rem] font-semibold text-ink">
        مبلغ سفارش (تومان)
      </label>
      <div className="relative mt-1.5">
        <input
          id="order-amount"
          inputMode="numeric"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            if (state !== "submitting") setState("idle");
          }}
          aria-invalid={state === "error" ? true : undefined}
          aria-describedby="order-hint"
          className={cn(
            "tnum h-12 w-full rounded-xl border bg-canvas px-4 pe-16 text-[1rem] font-bold text-ink outline-none transition focus:ring-4 focus:ring-sun/15",
            state === "error" ? "border-neg/60" : "border-line focus:border-sun-deep/60",
          )}
        />
        <span className="pointer-events-none absolute inset-y-0 end-4 flex items-center text-[0.72rem] text-muted">تومان</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-2" aria-label="مبالغ پیشنهادی">
        {CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setAmount(String(c));
              setState("idle");
            }}
            className="rounded-full border border-line bg-elevated px-2.5 py-1 text-[0.7rem] font-semibold text-muted transition hover:border-ink/25 hover:text-ink"
          >
            {faNum(c / 1_000_000)} میلیون
          </button>
        ))}
      </div>
      <p id="order-hint" className="mt-2 text-[0.72rem] text-muted">
        {invalid ? "حداقل ۱۰۰ هزار تومان" : `معادل ${faNum(units, 2)} واحد ${instrument.symbol} با قیمت ${toman(instrument.price)}`}
      </p>

      <label className="mt-4 flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-elevated/60 px-3 py-2 text-[0.72rem] text-muted">
        <span>وضعیت بازار در این نمایش</span>
        <span className="flex items-center gap-2">
          <span className={cn("font-bold", open ? "text-pos" : "text-neg")}>{open ? "باز" : "بسته"}</span>
          <input
            type="checkbox"
            role="switch"
            checked={open}
            onChange={(e) => {
              setOpen(e.target.checked);
              setState("idle");
            }}
            aria-label="شبیه‌سازی بازار باز"
            className="size-4 accent-[hsl(var(--sun))]"
          />
        </span>
      </label>

      <Button
        variant={side === "buy" ? "sun" : "primary"}
        block
        className="mt-4"
        loading={state === "submitting"}
        disabled={closed}
        onClick={submit}
      >
        {closed ? "بازار بسته است" : state === "submitting" ? "در حال ارسال…" : side === "buy" ? "خرید نمایشی" : "فروش نمایشی"}
      </Button>

      <div aria-live="polite" className="mt-3">
        {closed && (
          <p className="flex items-start gap-2 rounded-xl bg-neg/8 p-3 text-[0.76rem] leading-5 text-neg">
            <Icon name="clock" className="mt-0.5 size-4 shrink-0" />
            بازار سرمایه در این ساعت بسته است. سفارش‌ها شنبه تا چهارشنبه، ۹ تا ۱۲:۳۰ ثبت می‌شوند.
          </p>
        )}
        {state === "error" && (
          <div role="alert" className="flex items-start gap-2 rounded-xl bg-neg/8 p-3 text-[0.76rem] leading-5 text-neg">
            <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
            <span className="flex-1">{error}</span>
            <button type="button" onClick={submit} className="font-bold underline underline-offset-2">
              تلاش دوباره
            </button>
          </div>
        )}
        {state === "success" && order && (
          <div className="rounded-xl border border-pos/25 bg-pos/8 p-3">
            <p className="flex items-center gap-2 text-[0.82rem] font-bold text-pos">
              <span className="grid size-5 place-items-center rounded-full bg-pos text-white">
                <Icon name="check" className="size-3.5" />
              </span>
              {side === "buy" ? "خرید" : "فروش"} نمایشی ثبت شد
            </p>
            <dl className="mt-2 grid grid-cols-2 gap-1 text-[0.72rem] text-muted">
              <dt>شناسه</dt>
              <dd className="tnum text-end font-semibold text-ink" dir="ltr">{order.id}</dd>
              <dt>مبلغ</dt>
              <dd className="text-end font-semibold text-ink">{toman(order.amount)}</dd>
              <dt>وضعیت</dt>
              <dd className="text-end">
                <Badge tone="pos">{order.status === "filled" ? "انجام شد (نمایشی)" : "رد شد"}</Badge>
              </dd>
            </dl>
            <button
              type="button"
              onClick={() => setState("idle")}
              className="mt-2 text-[0.72rem] font-bold text-sun-deep hover:underline"
            >
              سفارش تازه
            </button>
          </div>
        )}
      </div>

      <RiskNotice className="mt-4" />
      <p className="mt-2 text-[0.62rem] text-muted">قیمت‌های نمایشی برای آزمون رابط؛ نرخ واقعی از سرویس کارگزاری می‌آید.</p>
    </section>
  );
}
