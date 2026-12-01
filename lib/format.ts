const faNF = new Intl.NumberFormat("fa-IR");
const faNF0 = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });

/** Persian digits. */
export const faNum = (n: number, fraction = 0) =>
  (fraction > 0 ? new Intl.NumberFormat("fa-IR", { maximumFractionDigits: fraction }) : faNF).format(n);

/** 1,200,000 -> «۱٫۲۰۰٫۰۰۰ تومان» */
export const toman = (n: number) => `${faNF0.format(Math.round(n))} تومان`;

/** Compact Toman for charts/axes: ۱۲٫۴ میلیون */
export function compactToman(n: number) {
  const abs = Math.abs(n);
  if (abs >= 1_000_000_000) return `${faNum(n / 1_000_000_000, 1)} میلیارد`;
  if (abs >= 1_000_000) return `${faNum(n / 1_000_000, 1)} میلیون`;
  if (abs >= 1_000) return `${faNum(n / 1_000, 0)} هزار`;
  return faNum(n);
}

export const pct = (n: number) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${faNum(Math.abs(n), 2)}٪`;

/** Jalali (Persian) calendar date. */
export function jalali(date: string | Date, opts: Intl.DateTimeFormatOptions = {}) {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    year: "numeric",
    month: "long",
    day: "numeric",
    ...opts,
  }).format(d);
}

export function daysUntil(iso: string) {
  const day = 86_400_000;
  return Math.ceil((new Date(iso).getTime() - new Date("2026-12-02T00:00:00Z").getTime()) / day);
}

/** Mask a mobile number for display: ۰۹۱۲***۴۵۶۷ */
export const maskPhone = (p: string) => `${p.slice(0, 4)}***${p.slice(-4)}`;

export const digitsFa = (s: string) => s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
export const digitsEn = (s: string) => s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
