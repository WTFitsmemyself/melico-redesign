import { instruments, productBySlug } from "./data";
import type { Instrument, Quote, QuoteInput, Order } from "./types";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Mock adapter. Every number here is fabricated for the demo and must be
 * replaced by the real service. Shipping this file unchanged to production
 * would show customers invented prices.
 */
export const mockApi = {
  async getQuote(input: QuoteInput): Promise<Quote> {
    await sleep(650);
    const product = productBySlug(input.productSlug);
    if (!product) throw new Error("محصول پیدا نشد");
    if (input.age < product.ageRange[0] || input.age > product.ageRange[1]) {
      throw new Error(`این طرح برای سن ${product.ageRange[0]} تا ${product.ageRange[1]} سال است`);
    }

    const units = input.coverage / 10_000_000;
    const ageFactor = Math.min(3, 1 + Math.max(0, input.age - 30) * 0.022);
    const termFactor = 0.9 + input.term * 0.012;
    const annual = units * product.baseRate * 1_000_000 * ageFactor * termFactor;
    const accident = input.accident ? annual * 0.18 : 0;
    const issue = annual * 0.03;
    const yearly = annual + accident + issue;

    return {
      id: `Q-${Math.round(input.coverage / 1e6)}-${input.age}-${input.term}`,
      monthly: Math.round((yearly / 12) * 1.04 / 10_000) * 10_000,
      yearly: Math.round(yearly / 10_000) * 10_000,
      single: Math.round((yearly * input.term * 0.9) / 10_000) * 10_000,
      coverage: input.coverage,
      term: input.term,
      validUntil: "2026-12-09",
      breakdown: [
        { label: "پوشش اصلی", amount: Math.round(annual / 10_000) * 10_000 },
        ...(accident ? [{ label: "پوشش حادثه", amount: Math.round(accident / 10_000) * 10_000 }] : []),
        { label: "هزینه صدور", amount: Math.round(issue / 10_000) * 10_000 },
      ],
    };
  },

  async getInstruments(): Promise<Instrument[]> {
    await sleep(450);
    return instruments;
  },

  async placeOrder(req: {
    symbol: string;
    side: "buy" | "sell";
    amount: number;
    marketOpen: boolean;
    failNext?: boolean;
  }): Promise<Order> {
    await sleep(900);
    if (!req.marketOpen) throw new Error("MARKET_CLOSED");
    if (req.failNext) throw new Error("سفارش رد شد: محدودیت اعتبار نمایشی");
    const instrument = instruments.find((i) => i.symbol === req.symbol);
    if (!instrument) throw new Error("نماد پیدا نشد");
    if (req.amount < 100_000) throw new Error("حداقل مبلغ سفارش ۱۰۰ هزار تومان است");
    return {
      id: `O-${Math.round(req.amount / 1000)}`,
      symbol: req.symbol,
      side: req.side,
      amount: req.amount,
      units: Math.round(req.amount / instrument.price),
      price: instrument.price,
      status: "filled",
      createdAt: "2026-12-02T09:42:00Z",
    };
  },
};
