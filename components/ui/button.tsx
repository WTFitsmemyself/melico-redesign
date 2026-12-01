import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icons";

type Variant = "primary" | "sun" | "outline" | "ghost" | "soft";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold transition duration-200 ease-sun active:scale-[.98] disabled:pointer-events-none disabled:opacity-45";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-canvas shadow-lift hover:bg-navy hover:shadow-lift-lg",
  sun: "bg-sun text-[hsl(227_100%_15%)] shadow-sun hover:brightness-105 hover:shadow-lift-lg",
  outline:
    "border border-line bg-surface/60 text-ink hover:border-ink/30 hover:bg-surface",
  ghost: "text-ink hover:bg-elevated",
  soft: "bg-elevated text-ink hover:bg-ink/10",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.82rem]",
  md: "h-11 px-5 text-[0.9rem]",
  lg: "h-13 px-7 text-[0.95rem]",
};

type Common = {
  variant?: Variant;
  size?: Size;
  block?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
};

const Shell = ({ loading, icon, children }: Pick<Common, "loading" | "icon" | "children">) => (
  <>
    {loading ? <Icon name="loader" className="size-4 animate-spin" /> : icon}
    <span>{children}</span>
  </>
);

export function Button({
  variant = "primary",
  size = "md",
  block,
  loading,
  icon,
  children,
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], block && "w-full", className)}
      aria-busy={loading || undefined}
      disabled={rest.disabled || loading}
      {...rest}
    >
      <Shell loading={loading} icon={icon}>
        {children}
      </Shell>
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  block,
  icon,
  children,
  className,
}: Common & { href: string }) {
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const cls = cn(base, variants[variant], sizes[size], block && "w-full", className);
  if (external)
    return (
      <a href={href} className={cls} rel={href.startsWith("http") ? "noreferrer" : undefined}>
        <Shell icon={icon}>{children}</Shell>
        {href.startsWith("http") && <Icon name="external" className="size-3.5 opacity-60" />}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      <Shell icon={icon}>{children}</Shell>
    </Link>
  );
}
