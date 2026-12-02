import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articleBySlug, articles } from "@/lib/api";
import { faNum, jalali } from "@/lib/format";
import { Breadcrumb } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icons";
import { RiskNotice } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articleBySlug(slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.slug !== a.slug && x.category === a.category).slice(0, 2);

  return (
    <article className="pb-20">
      <Breadcrumb items={[{ href: "/learn", label: "آموزش" }, { label: a.title }]} />

      <header className="container-x max-w-[68ch] pt-8">
        <div className="flex flex-wrap items-center gap-2 text-[0.72rem] text-muted">
          <Badge tone="sun">{a.category}</Badge>
          <span>{faNum(a.minutes)} دقیقه مطالعه</span>
          <span aria-hidden>·</span>
          <time dateTime={a.date}>{jalali(a.date, { month: "long", day: "numeric", year: "numeric" })}</time>
        </div>
        <h1 className="mt-4 text-display-l text-ink">{a.title}</h1>
        <p className="mt-4 text-[1.02rem] leading-8 text-muted">{a.excerpt}</p>
      </header>

      <div className="container-x mt-10 max-w-[68ch] space-y-5 border-t border-line pt-8">
        {a.body.map((p, i) => (
          <p key={i} className="text-[0.96rem] leading-9 text-ink/90">
            {p}
          </p>
        ))}

        {a.category === "سرمایه‌گذاری" && <RiskNotice className="mt-6" />}

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-4">
          <Icon name="sparkle" className="size-5 text-sun-deep" />
          <p className="flex-1 text-[0.85rem] text-muted">
            {a.category === "سرمایه‌گذاری" ? "سبد نمونه و بازار را ببین — همه‌چیز نمایشی است." : "استعلام قیمت بیمه زندگی، کمتر از ۳۰ ثانیه."}
          </p>
          <ButtonLink href={a.category === "سرمایه‌گذاری" ? "/invest" : "/insurance/quote"} variant="sun" size="sm">
            {a.category === "سرمایه‌گذاری" ? "دیدن بازار" : "استعلام قیمت"}
          </ButtonLink>
        </div>

        {related.length > 0 && (
          <nav aria-label="مقاله‌های مرتبط" className="mt-10">
            <h2 className="text-[0.85rem] font-bold text-ink">بیشتر بخوان</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/learn/${r.slug}`}
                    className="group block h-full rounded-xl border border-line bg-surface p-4 transition hover:border-ink/20"
                  >
                    <p className="text-[0.86rem] font-bold leading-6 text-ink group-hover:text-sun-deep">{r.title}</p>
                    <p className="mt-2 text-[0.7rem] text-muted">{faNum(r.minutes)} دقیقه مطالعه</p>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <Link href="/learn" className="mt-8 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-sun-deep hover:underline">
          <Icon name="arrow" className="size-3.5" />
          همه مقاله‌ها
        </Link>
      </div>
    </article>
  );
}
