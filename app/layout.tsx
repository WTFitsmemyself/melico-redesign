import type { Metadata, Viewport } from "next";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { CommandPalette } from "@/components/site/command-palette";
import { RevealObserver } from "@/components/site/reveal-observer";
import { themeScript } from "@/components/site/theme-toggle";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ملیکو | بیمه زندگی خاورمیانه",
    template: "%s | ملیکو",
  },
  description:
    "بیمه‌های زندگی خاورمیانه با پشتوانه بانک خاورمیانه: بازنشستگی تکمیلی، عمر زمانی، تمام عمر و طرح‌های متصل به طلا و نقره. استعلام قیمت آنلاین و مدیریت بیمه‌نامه‌ها.",
  applicationName: "ملیکو",
  keywords: ["بیمه عمر", "بیمه زندگی", "ملیکو", "بیمه خاورمیانه", "بازنشستگی تکمیلی", "سرمایه‌گذاری"],
  openGraph: {
    title: "ملیکو | بیمه زندگی خاورمیانه",
    description: "پوشش زندگی، اندوخته و سرمایه‌گذاری — با پشتوانه بانک خاورمیانه.",
    locale: "fa_IR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ee" },
    { media: "(prefers-color-scheme: dark)", color: "#050b1c" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preload" href="/fonts/Vazirmatn.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-canvas"
        >
          رفتن به محتوای اصلی
        </a>
        <Header />
        <main id="main" className="pt-[var(--nav-h)]">
          {children}
        </main>
        <Footer />
        <CommandPalette />
        <RevealObserver />
      </body>
    </html>
  );
}
