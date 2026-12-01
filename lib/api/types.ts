/** Contracts the UI codes against. Swap the adapter in lib/api/index.ts for real services. */

export type ProductKind = "savings" | "protection" | "annuity" | "linked";

export interface InsuranceProduct {
  slug: string;
  title: string;
  en: string;
  kind: ProductKind;
  tagline: string;
  summary: string;
  bullets: string[];
  forWho: string[];
  ageRange: [number, number];
  /** base rate per 10M Toman of coverage, per year — mock */
  baseRate: number;
  featured?: boolean;
  icon: "sprout" | "shield" | "sun" | "leaf" | "gold" | "silver" | "family" | "clock";
}

export interface QuoteInput {
  productSlug: string;
  age: number;
  coverage: number; // Toman
  term: number; // years
  frequency: "monthly" | "yearly" | "single";
  accident: boolean;
}

export interface Quote {
  id: string;
  monthly: number;
  yearly: number;
  single: number;
  coverage: number;
  term: number;
  validUntil: string;
  breakdown: { label: string; amount: number }[];
}

export interface Plan {
  id: string;
  name: string;
  blurb: string;
  monthly: number;
  coverage: number;
  perks: string[];
  recommended?: boolean;
}

export type AssetKind = "stock" | "fund" | "gold" | "silver" | "fixed";
export type Risk = "low" | "medium" | "high";

export interface Instrument {
  symbol: string;
  name: string;
  kind: AssetKind;
  price: number;
  changePct: number;
  risk: Risk;
  volume: number;
  series: number[]; // 30 points, mock
  note: string;
}

export interface Order {
  id: string;
  symbol: string;
  side: "buy" | "sell";
  amount: number;
  units: number;
  price: number;
  status: "filled" | "rejected";
  createdAt: string;
}

export type OrderState = "idle" | "submitting" | "success" | "error" | "closed";

export interface Holding {
  symbol: string;
  name: string;
  kind: AssetKind;
  value: number;
  weight: number;
  changePct: number;
}

export interface Policy {
  id: string;
  productSlug: string;
  title: string;
  policyNo: string;
  coverage: number;
  premium: number;
  frequency: "monthly" | "yearly";
  status: "active" | "renewal-due" | "expired";
  expiresAt: string;
  insured: string;
}

export interface Article {
  slug: string;
  title: string;
  category: "بیمه" | "سرمایه‌گذاری" | "سواد مالی";
  minutes: number;
  date: string;
  excerpt: string;
  body: string[];
}

export interface Portfolio {
  total: number;
  changeToday: number;
  changePct: number;
  holdings: Holding[];
}

export interface MarketSnapshot {
  index: number;
  changePct: number;
  open: boolean;
  updatedAt: string;
}
