import type { MetadataRoute } from "next";
import { articles, products } from "@/lib/api";

const BASE = "https://melico.example";

/** Replace BASE with the production domain before launch. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/insurance", "/insurance/quote", "/invest", "/learn", "/account", "/support"];
  return [
    ...pages.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...products.map((p) => ({ url: `${BASE}/insurance/${p.slug}`, priority: 0.6 })),
    ...articles.map((a) => ({ url: `${BASE}/learn/${a.slug}`, lastModified: a.date, priority: 0.5 })),
  ];
}
