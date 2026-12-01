"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { products } from "@/lib/api";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/icons";
import { useTheme } from "./theme-toggle";

type Item = { id: string; label: string; hint?: string; icon: IconName; href?: string; run?: () => void; group: string };

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const { toggle } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("melico:palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("melico:palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo<Item[]>(
    () => [
      { id: "home", label: "خانه", icon: "home", href: "/", group: "مسیرها" },
      { id: "insurance", label: "بیمه‌های زندگی", icon: "shield", href: "/insurance", group: "مسیرها" },
      { id: "quote", label: "استعلام قیمت", icon: "sparkle", href: "/insurance/quote", group: "مسیرها" },
      { id: "invest", label: "سرمایه‌گذاری و بازار", icon: "chart", href: "/invest", group: "مسیرها" },
      { id: "learn", label: "آموزش", icon: "book", href: "/learn", group: "مسیرها" },
      { id: "account", label: "حساب من", icon: "user", href: "/account", group: "مسیرها" },
      { id: "support", label: "پشتیبانی و خسارت", icon: "headset", href: "/support", group: "مسیرها" },
      ...products.map<Item>((p) => ({
        id: p.slug,
        label: p.title,
        hint: p.tagline,
        icon: "sprout",
        href: `/insurance/${p.slug}`,
        group: "محصولات",
      })),
      {
        id: "theme",
        label: "تغییر حالت روز / شب",
        icon: "moon",
        run: toggle,
        group: "اقدام‌ها",
      },
      {
        id: "call",
        label: "تماس با ۰۲۱-۴۱۳۶۳۰۰۰",
        icon: "phone",
        href: "tel:+982141363000",
        group: "اقدام‌ها",
      },
    ],
    [toggle],
  );

  const filtered = useMemo(() => {
    const s = q.trim();
    if (!s) return items.slice(0, 9);
    return items.filter((i) => (i.label + " " + (i.hint ?? "") + " " + i.group).includes(s)).slice(0, 10);
  }, [items, q]);

  const go = useCallback(
    (item?: Item) => {
      if (!item) return;
      setOpen(false);
      if (item.run) item.run();
      else if (item.href?.startsWith("tel:")) window.location.href = item.href;
      else if (item.href) router.push(item.href);
    },
    [router],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(filtered[active]);
    }
  };

  let lastGroup = "";

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-[hsl(227_100%_8%/.45)] backdrop-blur-md data-[state=open]:animate-[rise-in_.2s_ease-out]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-3 top-[12vh] z-[90] mx-auto max-w-[640px] overflow-hidden rounded-2xl border border-line bg-surface shadow-lift-lg data-[state=open]:animate-rise-in sm:inset-x-0"
        >
          <Dialog.Title className="sr-only">جستجو و دستورها</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-line px-4">
            <Icon name="search" className="size-5 text-muted" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              placeholder="جستجو در ملیکو…"
              aria-label="جستجو"
              className="h-14 flex-1 bg-transparent text-[0.95rem] outline-none placeholder:text-muted/60"
            />
            <kbd className="rounded-md border border-line px-1.5 py-0.5 text-[0.65rem] text-muted">ESC</kbd>
          </div>

          <div className="max-h-[52vh] overflow-y-auto p-2">
            {filtered.length === 0 && (
              <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
                <Icon name="search" className="size-6 text-muted/50" />
                <p className="text-[0.85rem] text-muted">چیزی پیدا نشد. یک عبارت دیگر امتحان کن.</p>
              </div>
            )}
            {filtered.map((item, i) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              return (
                <div key={item.id}>
                  {showGroup && (
                    <p className="px-3 pb-1 pt-3 text-[0.68rem] font-bold tracking-wide text-muted/70">{item.group}</p>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(item)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors",
                      i === active ? "bg-elevated text-ink" : "text-muted hover:bg-elevated/60",
                    )}
                  >
                    <Icon name={item.icon} className="size-4 shrink-0 opacity-70" />
                    <span className="flex-1 truncate text-[0.88rem] font-medium">{item.label}</span>
                    {item.hint && <span className="hidden max-w-[45%] truncate text-[0.72rem] text-muted/70 sm:block">{item.hint}</span>}
                    <Icon name="arrowUpLeft" className={cn("size-3.5 shrink-0", i === active ? "opacity-60" : "opacity-0")} />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-line bg-elevated/50 px-4 py-2 text-[0.68rem] text-muted">
            <span className="flex items-center gap-3">
              <span className="flex items-center gap-1"><kbd className="rounded border border-line px-1">↑</kbd><kbd className="rounded border border-line px-1">↓</kbd> حرکت</span>
              <span className="flex items-center gap-1"><kbd className="rounded border border-line px-1">↵</kbd> انتخاب</span>
            </span>
            <span>میان‌بر: ⌘K</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function CommandTrigger({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("melico:palette"))}
      className={cn(
        "group hidden h-10 items-center gap-2 rounded-full border border-line bg-surface/60 ps-3 pe-2 text-[0.8rem] text-muted transition duration-300 ease-sun hover:border-ink/25 hover:text-ink md:flex",
        className,
      )}
      aria-label="باز کردن جستجو (Ctrl+K)"
    >
      <Icon name="search" className="size-4" />
      <span>جستجو</span>
      <kbd className="rounded border border-line bg-elevated px-1.5 py-0.5 text-[0.62rem]">⌘K</kbd>
    </button>
  );
}
