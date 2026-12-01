"use client";

import { useEffect, useRef } from "react";

const STATEMENT =
  "ما فقط یک بیمه‌نامه نمی‌فروشیم؛ یک پشتوانه می‌سازیم. یازده طرح زندگی، یک مجوز نظارتی، و یک بانک پشت آن.";

/** Word-by-word scrub reveal — the only scroll sequence on the page. */
export function ScrollStory() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      gsap.registerPlugin(ScrollTrigger);
      const words = ref.current?.querySelectorAll<HTMLElement>("[data-word]");
      if (!words?.length) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 58%", scrub: 0.6 },
          },
        );
      });
    })();

    return () => ctx?.revert();
  }, []);

  return (
    <section className="relative overflow-hidden border-y border-line bg-canvas py-20 sm:py-28" aria-label="درباره ملیکو">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-64 -translate-y-1/2 bg-gradient-to-b from-transparent via-sun/5 to-transparent" aria-hidden />
      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow justify-center">چرا ملیکو</p>
          <p ref={ref} className="mt-6 text-[clamp(1.35rem,3.1vw,2.35rem)] font-extrabold leading-[1.55] tracking-tight text-ink">
            {STATEMENT.split(" ").map((w, i) => (
              <span key={`${w}-${i}`} data-word className="inline-block">
                {w}&nbsp;
              </span>
            ))}
          </p>
          <div className="mt-10 grid gap-4 text-start sm:grid-cols-3">
            {[
              ["تنها تخصص ما", "بیمه زندگی", "هیچ محصول دیگری نمی‌فروشیم، پس تمرکزمان روی همین است."],
              ["نظارت", "بیمه مرکزی", "پروانه ۶۴۰۳۱/۱۰۰/۹۵ با توانگری مالی سطح یک."],
              ["پشتوانه", "بانک خاورمیانه", "بخشی از گروه مالی بانک، با الزامات گزارش‌گری."],
            ].map(([label, value, note], i) => (
              <div key={label} className="rounded-2xl border border-line bg-surface/60 p-5" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                <p className="text-[0.68rem] font-semibold text-muted">{label}</p>
                <p className="mt-1.5 text-[1rem] font-extrabold text-ink">{value}</p>
                <p className="mt-2 text-[0.76rem] leading-6 text-muted">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
