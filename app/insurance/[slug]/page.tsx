import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { faqs, productBySlug, products } from "@/lib/api";
import { faNum } from "@/lib/format";
import { Breadcrumb } from "@/components/site/page-hero";
import { QuickQuote } from "@/components/home/quick-quote";
import { PlanCompare } from "@/components/insurance/plan-compare";
import { Badge, DemoTag, IconBubble } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { RiskNotice } from "@/components/ui/section";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return { title: "طرح پیدا نشد" };
  return { title: p.title, description: p.summary };
}

const kindFa = { savings: "اندوخته‌دار", protection: "پوشش محض", annuity: "مستمری", linked: "متصل به دارایی" };

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();

  const related = products.filter((x) => x.kind === p.kind && x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <Breadcrumb items={[{ href: "/insurance", label: "بیمه‌های زندگی" }, { label: p.title }]} />

      <section className="relative overflow-hidden">
        <div className="mesh pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden />
        <div className="container-x grid gap-10 pb-14 pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:pb-20">
          <div>
            <div className="flex flex-wrap items-center gap-2" data-reveal>
              <Badge tone="sun">{kindFa[p.kind]}</Badge>
              {p.featured && <Badge tone="outline">پیشنهاد ملیکو</Badge>}
              <span className="text-[0.7rem] text-muted" dir="ltr">
                {p.en}
              </span>
            </div>

            <h1 className="mt-5 text-display-l text-ink" data-reveal style={{ ["--reveal-delay" as string]: "60ms" }}>
              {p.title}
            </h1>
            <p className="mt-3 text-[1.1rem] font-medium leading-8 text-sun-deep" data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
              {p.tagline}
            </p>
            <p className="mt-5 max-w-[58ch] text-[0.95rem] leading-8 text-muted" data-reveal style={{ ["--reveal-delay" as string]: "140ms" }}>
              {p.summary}
            </p>

            <dl className="mt-8 grid max-w-lg grid-cols-2 gap-4 border-y border-line py-5 sm:grid-cols-3" data-reveal style={{ ["--reveal-delay" as string]: "180ms" }}>
              <div>
                <dt className="text-[0.68rem] text-muted">سن قابل پذیرش</dt>
                <dd className="tnum mt-1 text-[0.9rem] font-bold text-ink">
                  {faNum(p.ageRange[0])} تا {faNum(p.ageRange[1])} سال
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] text-muted">نوع طرح</dt>
                <dd className="mt-1 text-[0.9rem] font-bold text-ink">{kindFa[p.kind]}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] text-muted">قیمت</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-[0.9rem] font-bold text-ink">
                  استعلام آنی <DemoTag />
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3" data-reveal style={{ ["--reveal-delay" as string]: "220ms" }}>
              <ButtonLink href={`/insurance/quote?product=${p.slug}`} variant="sun" size="lg">
                استعلام قیمت
              </ButtonLink>
              <ButtonLink href="/support" variant="outline" size="lg">
                سؤال دارم
              </ButtonLink>
            </div>
          </div>

          <div className="relative" data-reveal style={{ ["--reveal-delay" as string]: "160ms" }}>
            <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-sun/10 blur-2xl" aria-hidden />
            <QuickQuote initialSlug={p.slug} compact />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/50">
        <div className="container-x section-y grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow">داخل طرح</p>
            <h2 className="mt-3 text-display-m text-ink">چه چیزی به دست می‌آوری</h2>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {p.bullets.map((b, i) => (
                <li
                  key={b}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4"
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}
                >
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-pos/12 text-pos">
                    <Icon name="check" className="size-4" />
                  </span>
                  <span className="text-[0.86rem] leading-6 text-ink">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-line bg-canvas p-5">
              <IconBubble name="family" />
              <h3 className="mt-4 text-[1rem] font-bold text-ink">برای چه کسی مناسب است</h3>
              <ul className="mt-3 space-y-2">
                {p.forWho.map((w) => (
                  <li key={w} className="flex items-start gap-2 text-[0.84rem] leading-6 text-muted">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sun" aria-hidden />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <p className="rounded-2xl border border-dashed border-line p-4 text-[0.74rem] leading-6 text-muted">
              این صفحه خلاصه محصول است، نه متن کامل شرایط بیمه‌نامه. پیش از خرید، شرایط و استثناها را از
              کارشناس بگیر و بخوان.
            </p>
          </aside>
        </div>
      </section>

      <section className="container-x section-y space-y-6">
        <PlanCompare slug={p.slug} />
        {p.kind === "linked" && <RiskNotice />}
      </section>

      <section className="container-x pb-16">
        <div className="grid gap-8 rounded-[2rem] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">سوالات این طرح</p>
            <h2 className="mt-3 text-[1.35rem] font-extrabold text-ink">قبل از تصمیم بدان</h2>
            <p className="mt-2 text-[0.84rem] leading-7 text-muted">
              جوابت اینجا نبود؟{" "}
              <Link href="/support" className="font-semibold text-sun-deep hover:underline">
                با پشتیبانی حرف بزن
              </Link>
              .
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.slice(0, 4).map((f) => (
              <details key={f.q} className="group py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.88rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Icon name="plus" className="size-4 shrink-0 text-muted transition group-open:rotate-45" />
                </summary>
                <p className="mt-2 text-[0.82rem] leading-7 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x pb-20">
          <h2 className="text-[1.1rem] font-extrabold text-ink">طرح‌های نزدیک به این</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/insurance/${r.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4 transition hover:border-sun-deep/30 hover:shadow-lift"
              >
                <div>
                  <p className="text-[0.88rem] font-bold text-ink">{r.title}</p>
                  <p className="mt-1 line-clamp-1 text-[0.74rem] text-muted">{r.tagline}</p>
                </div>
                <Icon name="arrow" className="size-4 rotate-180 text-muted transition group-hover:-translate-x-1 group-hover:text-sun-deep" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
