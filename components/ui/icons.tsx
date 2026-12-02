import type { SVGProps } from "react";

const paths = {
  sun: "M12 3v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  shield: "M12 3 5 6v6c0 4.2 2.9 7.6 7 8.6 4.1-1 7-4.4 7-8.6V6l-7-3Z",
  sprout: "M12 21v-7m0 0c0-4 3-7 7-7 0 4-3 7-7 7Zm0 0C12 10 9 7 5 7c0 4 3 7 7 7Z",
  leaf: "M20 4C10 4 4 9 4 16c0 2 .7 3.5.7 3.5S8 12 20 9c0 0-2.7 10.2-11 11",
  gold: "M4 9h16v11H4V9Zm2-4h12l2 4H4l2-4Zm5 8v3m4-3v3",
  silver: "M12 3 4 7v10l8 4 8-4V7l-8-4Zm0 0v18m8-14-8 4-8-4",
  family: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6m2-6c3.3 0 6 2.7 6 6",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2",
  arrow: "M5 12h13m0 0-5-5m5 5-5 5",
  arrowUpLeft: "M17 17 7 7m0 0v9m0-9h9",
  check: "m5 13 4 4L19 7",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.5-4.5",
  chart: "M4 20V6m0 14h16M8 16v-5m4 5V8m4 8v-3",
  wallet: "M4 8h16v11H4V8Zm0 0 2.5-4h11L20 8m-4 5h.01",
  book: "M4 5v14a2 2 0 0 0 2 2h14V3H6a2 2 0 0 0-2 2Zm0 12h16",
  headset: "M4 13v-1a8 8 0 0 1 16 0v1m-16 0v3a2 2 0 0 0 2 2h1v-7H5a1 1 0 0 0-1 1Zm16 0v3a2 2 0 0 1-2 2h-1v-7h2a1 1 0 0 1 1 1Z",
  moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  chevron: "m9 6 6 6-6 6",
  chevronDown: "m6 9 6 6 6-6",
  sparkle: "M12 4l1.8 4.7L18.5 10l-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.3L12 4Zm6.5 8.5.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z",
  trendUp: "m4 16 5-5 4 4 7-8m0 0h-5m5 0v5",
  trendDown: "m4 8 5 5 4-4 7 8m0 0h-5m5 0v-5",
  phone: "M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z",
  mail: "M3 6h18v12H3V6Zm0 0 9 7 9-7",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  lock: "M6 11h12v9H6v-9Zm3 0V8a3 3 0 0 1 6 0v3",
  alert: "M12 4 3 20h18L12 4Zm0 5v6m0 3h.01",
  loader: "M12 3a9 9 0 1 0 9 9",
  external: "M14 4h6v6m0-6L10 14M9 5H5v14h14v-4",
  filter: "M4 6h16M7 12h10m-7 6h4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0",
  refresh: "M20 11a8 8 0 1 0-2.3 6M20 5v6h-6",
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z",
  grid: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
  doc: "M6 3h8l4 4v14H6V3Zm8 0v4h4M9 12h6m-6 4h6",
  bolt: "m13 3-8 11h6l-1 7 8-11h-6l1-7Z",
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className = "size-5",
  ...rest
}: { name: IconName; className?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <path d={paths[name]} />
    </svg>
  );
}

/** Melico mark, redrawn as a sun + sprout (not the official logo file). */
const px = (v: number) => Math.round(v * 100) / 100; // stable SSR/CSR attribute strings

export function BrandMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="brandSun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="hsl(var(--sun))" />
          <stop offset="1" stopColor="hsl(var(--sun-deep))" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="11" fill="url(#brandSun)" />
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i * Math.PI * 2) / 10;
        return (
          <line
            key={i}
            x1={px(20 + Math.cos(a) * 13)}
            y1={px(20 + Math.sin(a) * 13)}
            x2={px(20 + Math.cos(a) * 18.5)}
            y2={px(20 + Math.sin(a) * 18.5)}
            stroke="url(#brandSun)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        );
      })}
      <path
        d="M20 27v-6m0 0c0-3 2.2-5.2 5.2-5.2 0 3-2.2 5.2-5.2 5.2Zm0 0c0-3-2.2-5.2-5.2-5.2 0 3 2.2 5.2 5.2 5.2Z"
        stroke="hsl(var(--surface))"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
