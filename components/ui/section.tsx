import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./icons";

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = "start",
  action,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  align?: "start" | "center";
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl space-y-3", align === "center" && "mx-auto")}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="text-display-m text-ink">{title}</h2>
        {lead && <p className="text-[0.98rem] leading-7 text-muted">{lead}</p>}
      </div>
      {action}
    </div>
  );
}

export function Feature({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <div className="group space-y-3">
      <span className="grid size-11 place-items-center rounded-2xl bg-sun/12 text-sun-deep transition duration-300 ease-sun group-hover:bg-sun group-hover:text-[hsl(227_100%_15%)]">
        <Icon name={icon} className="size-5" />
      </span>
      <h3 className="text-[1.02rem] font-bold text-ink">{title}</h3>
      <p className="text-[0.88rem] leading-6 text-muted">{children}</p>
    </div>
  );
}

/** Standard investment-risk sentence. Required near every trading surface. */
export function RiskNotice({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 rounded-xl border border-sun-deep/25 bg-sun/8 p-3 text-[0.75rem] leading-5 text-sun-deep",
        className,
      )}
    >
      <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
      <span>
        سرمایه‌گذاری در بازار سرمایه با ریسک همراه است. ارزش دارایی می‌تواند کاهش یابد و بازدهی هیچ طرحی
        تضمین‌شده نیست. این صفحه مشاوره سرمایه‌گذاری نیست.
      </span>
    </p>
  );
}
