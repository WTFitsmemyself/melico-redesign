"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api, productBySlug, products, type Quote } from "@/lib/api";
import { cn } from "@/lib/cn";
import { digitsEn, faNum, toman } from "@/lib/format";
import { Field } from "@/components/ui/field";
import { Segmented } from "@/components/ui/segmented";
import { Button, ButtonLink } from "@/components/ui/button";
import { DemoTag } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icons";
import { Skeleton } from "@/components/ui/skeleton";

const schema = z.object({
  productSlug: z.string().min(1, "یک طرح انتخاب کن"),
  age: z
    .number({ invalid_type_error: "سن را وارد کن" })
    .int("سن باید عدد کامل باشد")
    .min(18, "حداقل سن برای این استعلام ۱۸ سال است")
    .max(80, "حداکثر سن قابل پذیرش ۸۰ سال است"),
  coverage: z
    .number({ invalid_type_error: "سرمایه فوت را وارد کن" })
    .min(200_000_000, "حداقل سرمایه ۲۰۰ میلیون تومان است")
    .max(5_000_000_000, "حداکثر سرمایه در این استعلام ۵ میلیارد تومان است"),
  term: z.number().int().min(5).max(30),
  frequency: z.enum(["monthly", "yearly", "single"]),
  accident: z.boolean(),
  name: z.string().min(3, "نامت را کامل بنویس"),
  phone: z.string().regex(/^09\d{9}$/, "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود"),
  consent: z.literal(true, { errorMap: () => ({ message: "برای ادامه، تأیید شرایط را تیک بزن" }) }),
});

type Values = z.infer<typeof schema>;

const STEPS = [
  { key: "plan", label: "طرح و سن" },
  { key: "cover", label: "سرمایه و مدت" },
  { key: "pay", label: "پرداخت" },
  { key: "result", label: "قیمت" },
  { key: "contact", label: "ثبت درخواست" },
] as const;

const FREQ_LABEL = { monthly: "ماهانه", yearly: "سالانه", single: "یک‌جا" } as const;

export function QuoteWizard({ defaults }: { defaults: Partial<Values> }) {
  const [step, setStep] = useState(0);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteState, setQuoteState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [quoteError, setQuoteError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const live = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    getValues,
    setError,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      productSlug: defaults.productSlug ?? products[0].slug,
      age: defaults.age ?? 34,
      coverage: defaults.coverage ?? 1_000_000_000,
      term: defaults.term ?? 15,
      frequency: defaults.frequency ?? "monthly",
      accident: defaults.accident ?? true,
      name: "",
      phone: "",
      consent: false as unknown as true,
    },
  });

  const values = watch();
  const product = productBySlug(values.productSlug);
  const stepFields: (keyof Values)[][] = [
    ["productSlug", "age"],
    ["coverage", "term"],
    ["frequency", "accident"],
    [],
    ["name", "phone", "consent"],
  ];

  const next = async () => {
    const fields = stepFields[step];
    if (fields.length) {
      const ok = await trigger(fields);
      if (!ok) return;
    }
    if (step === 0 && product) {
      const [min, max] = product.ageRange;
      if (values.age < min || values.age > max) {
        setError("age", { message: `این طرح برای سن ${faNum(min)} تا ${faNum(max)} سال است` });
        return;
      }
    }
    if (step === 2) {
      setStep(3);
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  // Quote is fetched only when the visitor reaches the price step.
  useEffect(() => {
    if (step !== 3) return;
    let alive = true;
    setQuoteState("loading");
    setQuoteError("");
    const t = setTimeout(async () => {
      try {
        const v = getValues();
        const q = await api.getQuote({
          productSlug: v.productSlug,
          age: v.age,
          coverage: v.coverage,
          term: v.term,
          frequency: v.frequency,
          accident: v.accident,
        });
        if (!alive) return;
        setQuote(q);
        setQuoteState("ok");
      } catch (e) {
        if (!alive) return;
        setQuoteError(e instanceof Error ? e.message : "محاسبه قیمت ممکن نشد");
        setQuoteState("error");
      }
    }, 500);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [step, getValues]);

  const price = useMemo(() => {
    if (!quote) return 0;
    return values.frequency === "monthly" ? quote.monthly : values.frequency === "yearly" ? quote.yearly : quote.single;
  }, [quote, values.frequency]);

  const submit = async () => {
    const ok = await trigger(["name", "phone", "consent"]);
    if (!ok) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 1100));
    setSending(false);
    setSent(true);
    requestAnimationFrame(() => live.current?.focus());
  };

  if (sent) {
    const v = getValues();
    return (
      <div ref={live} tabIndex={-1} className="container-x section-y outline-none">
        <div className="mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-line bg-surface shadow-lift-lg">
          <div className="relative overflow-hidden bg-ink px-6 py-10 text-canvas sm:px-10">
            <div className="pointer-events-none absolute -end-16 -top-16 size-56 rounded-full bg-sun/25 blur-3xl" aria-hidden />
            <span className="grid size-12 place-items-center rounded-2xl bg-sun text-[hsl(227_100%_15%)]">
              <Icon name="check" className="size-6" />
            </span>
            <h1 className="mt-5 text-[1.6rem] font-extrabold">درخواستت ثبت شد، {v.name.split(" ")[0]}</h1>
            <p className="mt-2 max-w-[46ch] text-[0.9rem] leading-7 text-canvas/75">
              کد پیگیری نمایشی:{" "}
              <span className="tnum font-bold text-sun" dir="ltr">
                M-{String(Math.abs(v.phone.split("").reduce((a, c) => a * 31 + Number(c), 7)) % 900000 + 100000)}
              </span>
              . کارشناس ملیکو در ساعات کاری با شماره {v.phone.replace(/(\d{4})\d{3}(\d{4})/, "$1***$2")} تماس می‌گیرد.
            </p>
          </div>
          <div className="space-y-4 p-6 sm:p-8">
            <Summary values={v} quote={quote} />
            <div className="rounded-2xl border border-dashed border-sun-deep/40 bg-sun/8 p-4 text-[0.78rem] leading-6 text-sun-deep">
              این نسخه نمایشی است: هیچ درخواستی به سامانه ملیکو ارسال نشده و قیمت بالا قطعی نیست. برای صدور واقعی،
              کارشناس شرایط سلامت و مدارک را بررسی می‌کند.
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/account" variant="primary">
                دیدن حساب من
              </ButtonLink>
              <ButtonLink href="/insurance" variant="outline">
                طرح‌های دیگر
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const range = product?.ageRange ?? [18, 80];
  const outOfRange = values.age < range[0] || values.age > range[1];

  return (
    <div className="container-x grid gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:py-14">
      <div>
        {/* progress */}
        <ol className="flex flex-wrap items-center gap-2" aria-label="مراحل استعلام">
          {STEPS.map((s, i) => {
            const state = i < step ? "done" : i === step ? "current" : "todo";
            return (
              <li key={s.key} className="flex items-center gap-2">
                <span
                  aria-current={state === "current" ? "step" : undefined}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.7rem] font-semibold transition",
                    state === "done" && "bg-pos/12 text-pos",
                    state === "current" && "bg-ink text-canvas",
                    state === "todo" && "bg-elevated text-muted",
                  )}
                >
                  {state === "done" ? <Icon name="check" className="size-3.5" /> : <span className="tnum">{faNum(i + 1)}</span>}
                  {s.label}
                </span>
                {i < STEPS.length - 1 && <span className="h-px w-3 bg-line" aria-hidden />}
              </li>
            );
          })}
        </ol>

        <div className="mt-6 rounded-[1.75rem] border border-line bg-surface p-5 shadow-lift sm:p-7">
          <div aria-live="polite" className="min-h-[280px]">
            {step === 0 && (
              <fieldset className="space-y-6">
                <legend className="text-[1.15rem] font-extrabold text-ink">کدام طرح را می‌خواهی؟</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {products.map((p) => {
                    const active = values.productSlug === p.slug;
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setValue("productSlug", p.slug);
                          setValue("age", Math.min(Math.max(values.age, p.ageRange[0]), p.ageRange[1]));
                        }}
                        className={cn(
                          "rounded-2xl border p-3 text-start transition duration-200 ease-sun",
                          active
                            ? "border-sun-deep/60 bg-sun/8 ring-2 ring-sun/20"
                            : "border-line hover:border-ink/25 hover:bg-elevated/40",
                        )}
                      >
                        <span className="flex items-center justify-between">
                          <span className="text-[0.85rem] font-bold text-ink">{p.title}</span>
                          {active && <Icon name="check" className="size-4 text-sun-deep" />}
                        </span>
                        <span className="mt-1 line-clamp-1 block text-[0.7rem] text-muted">{p.tagline}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.productSlug && <p className="text-[0.75rem] text-neg">{errors.productSlug.message}</p>}

                <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                  <Field
                    label="سن بیمه‌شده"
                    type="number"
                    inputMode="numeric"
                    min={range[0]}
                    max={range[1]}
                    hint={`${product?.title ?? "این طرح"} از ${faNum(range[0])} تا ${faNum(range[1])} سال`}
                    error={errors.age?.message ?? (outOfRange ? `این طرح برای سن ${faNum(range[0])} تا ${faNum(range[1])} سال است` : undefined)}
                    suffix="سال"
                    {...register("age", { valueAsNumber: true })}
                  />
                  <button
                    type="button"
                    onClick={() => setValue("age", values.age + 1, { shouldValidate: true })}
                    className="hidden h-12 rounded-xl border border-line px-4 text-[0.78rem] font-semibold text-muted transition hover:text-ink sm:block"
                  >
                    + یک سال
                  </button>
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <fieldset className="space-y-6">
                <legend className="text-[1.15rem] font-extrabold text-ink">چقدر پوشش می‌خواهی؟</legend>
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[0.82rem] font-semibold text-ink">سرمایه فوت</span>
                    <span className="tnum text-[1rem] font-extrabold text-sun-deep">{toman(values.coverage)}</span>
                  </div>
                  <input
                    type="range"
                    min={200_000_000}
                    max={5_000_000_000}
                    step={100_000_000}
                    value={values.coverage}
                    onChange={(e) => setValue("coverage", Number(e.target.value), { shouldValidate: true })}
                    aria-label="سرمایه فوت به تومان"
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-[hsl(var(--sun))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun-deep"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[500_000_000, 1_000_000_000, 2_000_000_000, 3_000_000_000].map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setValue("coverage", amount, { shouldValidate: true })}
                        className={cn(
                          "rounded-full border px-3 py-1 text-[0.7rem] font-semibold transition",
                          values.coverage === amount ? "border-sun-deep bg-sun/10 text-sun-deep" : "border-line text-muted hover:text-ink",
                        )}
                      >
                        {toman(amount)}
                      </button>
                    ))}
                  </div>
                  {errors.coverage && (
                    <p role="alert" className="mt-2 text-[0.75rem] font-medium text-neg">
                      {errors.coverage.message}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-[0.82rem] font-semibold text-ink">مدت بیمه‌نامه</p>
                  <Segmented
                    label="مدت بیمه‌نامه"
                    value={String(values.term)}
                    onChange={(v) => setValue("term", Number(v))}
                    options={["5", "10", "15", "20"].map((t) => ({ value: t, label: `${faNum(Number(t))} سال` }))}
                    className="mt-3"
                  />
                </div>

                <div className="rounded-2xl bg-elevated/60 p-4 text-[0.78rem] leading-6 text-muted">
                  راهنمای سریع: پوشش برابر ۵ تا ۱۰ سال هزینه زندگی خانواده، نقطه شروع معقولی است. می‌توانی بعداً
                  کمش کنی.
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset className="space-y-6">
                <legend className="text-[1.15rem] font-extrabold text-ink">چطور پرداخت کنی؟</legend>
                <div>
                  <p className="text-[0.82rem] font-semibold text-ink">دوره پرداخت</p>
                  <Segmented
                    label="دوره پرداخت"
                    value={values.frequency}
                    onChange={(v) => setValue("frequency", v)}
                    options={[
                      { value: "monthly", label: "ماهانه" },
                      { value: "yearly", label: "سالانه" },
                      { value: "single", label: "یک‌جا" },
                    ]}
                    className="mt-3"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line p-4">
                  <input
                    type="checkbox"
                    className="mt-0.5 size-4 accent-[hsl(var(--sun-deep))]"
                    {...register("accident")}
                  />
                  <span>
                    <span className="block text-[0.85rem] font-semibold text-ink">پوشش حادثه را هم اضافه کن</span>
                    <span className="mt-1 block text-[0.75rem] leading-6 text-muted">
                      سرمایه فوت در اثر حادثه، جدا از پوشش اصلی. حق بیمه بیشتر می‌شود.
                    </span>
                  </span>
                </label>

                <p className="flex items-start gap-2 rounded-xl bg-sun/8 p-3 text-[0.75rem] leading-5 text-sun-deep">
                  <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
                  قیمتی که در قدم بعد می‌بینی تقریبی و نمایشی است. عدد نهایی به ارزیابی سلامت و شرایط صدور بستگی
                  دارد.
                </p>
              </fieldset>
            )}

            {step === 3 && (
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-[1.15rem] font-extrabold text-ink">قیمت تقریبی تو</h2>
                  <DemoTag />
                </div>

                {quoteState === "loading" && (
                  <div className="mt-6 space-y-3">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-12 w-56" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-4/5" />
                  </div>
                )}

                {quoteState === "error" && (
                  <div className="mt-6 rounded-2xl border border-neg/30 bg-neg/8 p-4">
                    <p className="flex items-center gap-2 text-[0.85rem] font-semibold text-neg">
                      <Icon name="alert" className="size-4" /> {quoteError}
                    </p>
                    <Button variant="soft" size="sm" className="mt-3" onClick={() => setStep(0)}>
                      اصلاح اطلاعات
                    </Button>
                  </div>
                )}

                {quoteState === "ok" && quote && (
                  <>
                    <div className="mt-5 rounded-2xl bg-ink p-5 text-canvas">
                      <p className="text-[0.72rem] text-canvas/60">حق بیمه {FREQ_LABEL[values.frequency]}</p>
                      <p className="tnum mt-1 text-[2rem] font-extrabold leading-none">
                        {toman(price)}
                      </p>
                      <p className="mt-2 text-[0.75rem] text-canvas/60">
                        سرمایه فوت {toman(values.coverage)} · مدت {faNum(values.term)} سال
                        {values.accident ? " · با پوشش حادثه" : " · بدون پوشش حادثه"}
                      </p>
                    </div>

                    <ul className="mt-5 divide-y divide-line border-y border-line">
                      {quote.breakdown.map((b) => (
                        <li key={b.label} className="flex items-center justify-between py-2.5 text-[0.8rem]">
                          <span className="text-muted">{b.label}</span>
                          <span className="tnum font-semibold text-ink">{toman(b.amount)}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-3 text-[0.7rem] text-muted">
                      اعتبار این استعلام: تا {new Intl.DateTimeFormat("fa-IR", { calendar: "persian", day: "numeric", month: "long" }).format(new Date(quote.validUntil))}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Button variant="sun" onClick={() => setStep(4)}>
                        ادامه برای ثبت درخواست
                      </Button>
                      <Button variant="ghost" onClick={() => setStep(2)}>
                        تغییر شرایط
                      </Button>
                    </div>
                  </>
                )}
              </div>
            )}

            {step === 4 && (
              <form
                onSubmit={handleSubmit(submit)}
                className="space-y-5"
                noValidate
              >
                <div>
                  <h2 className="text-[1.15rem] font-extrabold text-ink">کجا با تو تماس بگیریم؟</h2>
                  <p className="mt-1 text-[0.8rem] text-muted">فقط برای هماهنگی صدور؛ پیام تبلیغاتی نمی‌فرستیم.</p>
                </div>
                <Field label="نام و نام خانوادگی" placeholder="مثلاً سارا محمدی" autoComplete="name" error={errors.name?.message} {...register("name")} />
                <Field
                  label="شماره موبایل"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  inputMode="tel"
                  autoComplete="tel"
                  dir="ltr"
                  error={errors.phone?.message}
                  hint="۱۱ رقم، با ۰۹ شروع شود"
                  {...register("phone", {
                    onChange: (e) => setValue("phone", digitsEn(e.target.value).replace(/[^\d]/g, "").slice(0, 11)),
                  })}
                />
                <label className="flex cursor-pointer items-start gap-3 text-[0.78rem] leading-6 text-muted">
                  <input type="checkbox" className="mt-1 size-4 accent-[hsl(var(--sun-deep))]" {...register("consent")} />
                  <span>
                    می‌دانم قیمت نمایشی است و با تماس کارشناس نهایی می‌شود. با{" "}
                    <Link href="/support" className="font-semibold text-sun-deep hover:underline">
                      قوانین و حریم خصوصی
                    </Link>{" "}
                    موافقم.
                  </span>
                </label>
                {errors.consent && (
                  <p role="alert" className="text-[0.75rem] font-medium text-neg">
                    {errors.consent.message}
                  </p>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  <Button type="submit" variant="sun" loading={sending}>
                    ثبت درخواست
                  </Button>
                  <Button type="button" variant="ghost" onClick={() => setStep(3)} disabled={sending}>
                    برگشت به قیمت
                  </Button>
                </div>
              </form>
            )}
          </div>

          {step < 3 && (
            <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
              <Button variant="ghost" size="sm" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                قبلی
              </Button>
              <Button variant="sun" onClick={next}>
                {step === 2 ? "دیدن قیمت" : "بعدی"}
                <Icon name="chevron" className="size-4 rotate-180" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* live summary rail */}
      <aside className="lg:sticky lg:top-24">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface p-5 shadow-lift">
          <div className="pointer-events-none absolute -end-10 -top-10 size-32 rounded-full bg-sun/12 blur-2xl" aria-hidden />
          <div className="relative flex items-center justify-between">
            <h2 className="text-[0.78rem] font-bold text-muted">خلاصه استعلام</h2>
            <DemoTag />
          </div>
          <p className="relative mt-3 text-[1.05rem] font-extrabold text-ink">{product?.title ?? "—"}</p>
          <p className="relative mt-1 text-[0.72rem] text-muted">{product?.tagline}</p>
          <dl className="relative mt-5 space-y-2.5 border-t border-line pt-4 text-[0.8rem]">
            <Row label="سن" value={`${faNum(values.age)} سال`} />
            <Row label="سرمایه فوت" value={toman(values.coverage)} />
            <Row label="مدت" value={`${faNum(values.term)} سال`} />
            <Row label="پرداخت" value={FREQ_LABEL[values.frequency]} />
            <Row label="پوشش حادثه" value={values.accident ? "دارد" : "ندارد"} />
          </dl>
          {quoteState === "ok" && quote && step >= 3 && (
            <div className="relative mt-4 rounded-xl bg-sun/10 p-3">
              <p className="text-[0.68rem] text-sun-deep">حق بیمه {FREQ_LABEL[values.frequency]}</p>
              <p className="tnum mt-0.5 text-[1rem] font-extrabold text-ink">{toman(price)}</p>
            </div>
          )}
          <p className="relative mt-4 text-[0.68rem] leading-5 text-muted">
            استعلام گرفتن تعهدی ایجاد نمی‌کند. اطلاعاتت فقط برای همین درخواست استفاده می‌شود.
          </p>
        </div>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="tnum font-semibold text-ink">{value}</dd>
    </div>
  );
}

function Summary({ values, quote }: { values: Values; quote: Quote | null }) {
  return (
    <dl className="grid gap-3 rounded-2xl border border-line bg-canvas/70 p-4 text-[0.8rem] sm:grid-cols-2">
      <Row label="طرح" value={productBySlug(values.productSlug)?.title ?? "—"} />
      <Row label="سن" value={`${faNum(values.age)} سال`} />
      <Row label="سرمایه فوت" value={toman(values.coverage)} />
      <Row label="مدت" value={`${faNum(values.term)} سال`} />
      <Row label="حق بیمه تقریبی" value={quote ? toman(values.frequency === "monthly" ? quote.monthly : values.frequency === "yearly" ? quote.yearly : quote.single) : "—"} />
      <Row label="نام" value={values.name} />
    </dl>
  );
}
