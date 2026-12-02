"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { holdings, policies, type Policy } from "@/lib/api";
import { daysUntil, digitsEn, digitsFa, faNum, jalali, maskPhone, toman } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge, ChangePill, DemoTag } from "@/components/ui/badge";
import { Field } from "@/components/ui/field";
import { Icon } from "@/components/ui/icons";
import { RiskNotice } from "@/components/ui/section";

const DEMO_CODE = "12345";
const NAME_KEY = "melico:name";

type Step = "phone" | "code" | "dashboard";

export function AccountView() {
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [resendIn, setResendIn] = useState(0);
  const [name, setName] = useState("سارا");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(NAME_KEY);
      if (saved) setName(saved);
    } catch {
      /* storage blocked — default greeting */
    }
  }, []);

  useEffect(() => {
    if (step !== "code") return;
    setResendIn(30);
    timer.current = setInterval(() => setResendIn((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [step]);

  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault();
    const normalized = digitsEn(phone).replace(/\D/g, "");
    if (!/^09\d{9}$/.test(normalized)) {
      setError("شماره موبایل را با ۰۹ شروع کن و ۱۱ رقم بنویس.");
      return;
    }
    setError("");
    setBusy(true);
    await new Promise((r) => setTimeout(r, 600));
    setBusy(false);
    setStep("code");
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    if (digitsEn(code).replace(/\D/g, "") !== DEMO_CODE) {
      setError("کد درست نیست. برای این نمایش، کد ۱۲۳۴۵ است.");
      return;
    }
    setError("");
    setBusy(true);
    await new Promise((r) => setTimeout(r, 500));
    setBusy(false);
    setStep("dashboard");
  }

  function saveName() {
    const clean = draft.trim().slice(0, 20);
    if (clean) {
      setName(clean);
      try {
        localStorage.setItem(NAME_KEY, clean);
      } catch {
        /* automatic */
      }
    }
    setEditing(false);
  }

  if (step !== "dashboard") {
    return (
      <div className="container-x grid gap-8 pb-24 pt-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-lift">
            <div className="flex items-center gap-2">
              <span className="grid size-10 place-items-center rounded-2xl bg-sun/15 text-sun-deep">
                <Icon name={step === "phone" ? "phone" : "lock"} className="size-5" />
              </span>
              <div>
                <h1 className="text-[1.05rem] font-bold text-ink">
                  {step === "phone" ? "ورود به ملیکو" : "کد تأیید را بزن"}
                </h1>
                <p className="text-[0.72rem] text-muted">ورود با شماره موبایل، بدون رمز.</p>
              </div>
            </div>

            {step === "phone" ? (
              <form onSubmit={sendCode} className="mt-6 space-y-4" noValidate>
                <Field
                  label="شماره موبایل"
                  inputMode="tel"
                  dir="ltr"
                  placeholder="09121234567"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError("");
                  }}
                  error={error || undefined}
                  hint="فقط برای نمایش؛ پیامی ارسال نمی‌شود."
                />
                <Button type="submit" variant="sun" block loading={busy}>
                  دریافت کد
                </Button>
              </form>
            ) : (
              <form onSubmit={verify} className="mt-6 space-y-4" noValidate>
                <p className="rounded-xl bg-elevated/70 p-3 text-[0.76rem] text-muted">
                  کد نمایشی برای <span className="tnum font-bold text-ink">{digitsFa(maskPhone(digitsEn(phone)))}</span>{" "}
                  <DemoTag label="۱۲۳۴۵" />
                </p>
                <Field
                  label="کد ۵ رقمی"
                  inputMode="numeric"
                  dir="ltr"
                  autoComplete="one-time-code"
                  placeholder="- - - - -"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setError("");
                  }}
                  error={error || undefined}
                />
                <Button type="submit" variant="sun" block loading={busy}>
                  ورود
                </Button>
                <div className="flex items-center justify-between text-[0.75rem]">
                  <button type="button" onClick={() => setStep("phone")} className="font-semibold text-muted hover:text-ink">
                    تغییر شماره
                  </button>
                  <button
                    type="button"
                    disabled={resendIn > 0}
                    onClick={() => {
                      setCode("");
                      setError("");
                      setResendIn(30);
                    }}
                    className="font-bold text-sun-deep disabled:text-muted"
                  >
                    {resendIn > 0 ? `ارسال دوباره تا ${faNum(resendIn)} ثانیه` : "ارسال دوباره"}
                  </button>
                </div>
              </form>
            )}
          </div>
          <p className="mt-4 text-center text-[0.7rem] leading-5 text-muted">
            این ورود کاملاً نمایشی است؛ هیچ پیامکی ارسال و هیچ داده‌ای ذخیره نمی‌شود.
          </p>
        </div>

        <aside className="hidden rounded-3xl border border-line bg-surface/60 p-8 lg:block" data-reveal>
          <p className="eyebrow">یک حساب، همه‌چیز</p>
          <h2 className="mt-3 text-display-m text-ink">بیمه‌نامه‌ها و سبدت، کنار هم.</h2>
          <ul className="mt-6 space-y-4 text-[0.86rem] text-muted">
            {[
              ["shield", "همه بیمه‌نامه‌ها با یادآور تمدید"],
              ["chart", "سبد سرمایه‌گذاری و ارزش روز"],
              ["clock", "تاریخ‌های شمسی، مبلغ به تومان"],
            ].map(([icon, text]) => (
              <li key={text} className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-sun/12 text-sun-deep">
                  <Icon name={icon as "shield"} className="size-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    );
  }

  const due = policies.filter((p) => p.status === "renewal-due");
  const total = holdings.reduce((s, h) => s + h.value, 0);
  const change = holdings.reduce((s, h) => s + (h.value * h.changePct) / 100, 0);

  return (
    <div className="container-x space-y-6 pb-24 pt-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[0.75rem] text-muted">خوش برگشتی</p>
          <h1 className="mt-1 flex items-center gap-2 text-display-m text-ink">
            {name} جان
            {!editing ? (
              <button
                type="button"
                onClick={() => {
                  setDraft(name);
                  setEditing(true);
                }}
                aria-label="ویرایش نام نمایشی"
                className="grid size-7 place-items-center rounded-full text-muted transition hover:bg-elevated hover:text-ink"
              >
                <Icon name="sparkle" className="size-3.5" />
              </button>
            ) : (
              <span className="flex items-center gap-1">
                <input
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && saveName()}
                  aria-label="نام نمایشی"
                  className="h-9 w-32 rounded-lg border border-line bg-surface px-2 text-[0.85rem] font-semibold outline-none focus:border-sun-deep/60"
                />
                <button type="button" onClick={saveName} className="text-[0.75rem] font-bold text-sun-deep">
                  ذخیره
                </button>
              </span>
            )}
          </h1>
          <p className="mt-1 text-[0.72rem] text-muted">حساب نمایشی · داده‌ها ساختگی‌اند</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setStep("phone")}>
          خروج
        </Button>
      </header>

      {due.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-sun-deep/25 bg-sun/8 p-4">
          <span className="grid size-10 place-items-center rounded-full bg-sun/20 text-sun-deep">
            <Icon name="clock" className="size-5" />
          </span>
          <p className="flex-1 text-[0.85rem] leading-6 text-ink">
            <strong className="font-bold">{due[0].title}</strong> تا{" "}
            <span className="tnum font-bold">{faNum(daysUntil(due[0].expiresAt))} روز</span> دیگر تمدید می‌شود.
          </p>
          <ButtonLink href={`/insurance/${due[0].productSlug}`} variant="sun" size="sm">
            تمدید کن
          </ButtonLink>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <section aria-labelledby="policies-title" className="space-y-3">
          <h2 id="policies-title" className="text-[0.95rem] font-bold text-ink">
            بیمه‌نامه‌ها <span className="text-[0.72rem] font-medium text-muted">({faNum(policies.length)})</span>
          </h2>
          <ul className="space-y-3">
            {policies.map((p) => (
              <PolicyCard key={p.id} p={p} />
            ))}
          </ul>
        </section>

        <div className="space-y-4">
          <section aria-labelledby="pf-mini-title" className="rounded-2xl border border-line bg-surface p-5 shadow-lift">
            <div className="flex items-start justify-between gap-2">
              <h2 id="pf-mini-title" className="flex items-center gap-2 text-[0.92rem] font-bold text-ink">
                سبد من <DemoTag />
              </h2>
              <ChangePill value={(change / total) * 100} className="scale-90" />
            </div>
            <p className="tnum mt-3 text-[1.35rem] font-extrabold text-ink">{toman(total)}</p>
            <ul className="mt-4 space-y-2">
              {holdings.map((h) => (
                <li key={h.symbol} className="flex items-center justify-between gap-2 text-[0.78rem]">
                  <span className="truncate font-semibold text-ink">{h.name}</span>
                  <span className="tnum shrink-0 text-muted">{faNum(h.weight)}٪</span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/invest" variant="soft" size="sm" block className="mt-4">
              رفتن به بازار
            </ButtonLink>
            <RiskNotice className="mt-4" />
          </section>

          <section className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-[0.9rem] font-bold text-ink">کارهای نزدیک</h2>
            <ul className="mt-3 space-y-2.5 text-[0.8rem]">
              <li className="flex items-start gap-2 text-muted">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sun-deep" />
                تمدید بیمه‌نامه بازنشستگی تا {jalali("2026-12-14")}
              </li>
              <li className="flex items-start gap-2 text-muted">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sun-deep" />
                تکمیل پروفایل سرمایه‌گذاری (نمایشی)
              </li>
            </ul>
            <Link href="/support" className="mt-3 inline-flex items-center gap-1 text-[0.76rem] font-bold text-sun-deep hover:underline">
              کمک می‌خواهی؟
              <Icon name="arrow" className="size-3" />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}

function PolicyCard({ p }: { p: Policy }) {
  const status = {
    active: { label: "فعال", tone: "pos" as const },
    "renewal-due": { label: "نزدیک تمدید", tone: "sun" as const },
    expired: { label: "منقضی", tone: "neg" as const },
  }[p.status];
  const days = daysUntil(p.expiresAt);

  return (
    <li className="rounded-2xl border border-line bg-surface p-4 transition hover:border-ink/15">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[0.9rem] font-bold text-ink">{p.title}</p>
          <p className="mt-1 text-[0.68rem] text-muted">
            بیمه‌شده: {p.insured} · شماره <span className="tnum" dir="ltr">{p.policyNo}</span>
          </p>
        </div>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-[0.7rem]">
        <div>
          <dt className="text-muted">سرمایه</dt>
          <dd className="tnum mt-0.5 font-bold text-ink">{toman(p.coverage)}</dd>
        </div>
        <div>
          <dt className="text-muted">قسط</dt>
          <dd className="tnum mt-0.5 font-bold text-ink">
            {toman(p.premium)}
            <span className="text-[0.62rem] font-medium text-muted"> {p.frequency === "monthly" ? "ماهانه" : "سالانه"}</span>
          </dd>
        </div>
        <div>
          <dt className="text-muted">انقضا</dt>
          <dd className="mt-0.5 font-bold text-ink">{jalali(p.expiresAt)}</dd>
        </div>
      </dl>
      <p className={cn("mt-2 text-[0.68rem]", days <= 30 ? "font-semibold text-sun-deep" : "text-muted")}>
        {days > 0 ? `${faNum(days)} روز تا پایان پوشش` : "پوشش تمام شده"}
      </p>
    </li>
  );
}
