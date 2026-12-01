"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon, BrandMark } from "@/components/ui/icons";
import { Button, ButtonLink } from "@/components/ui/button";
import { CommandTrigger } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "/insurance", label: "بیمه‌های زندگی" },
  { href: "/invest", label: "سرمایه‌گذاری" },
  { href: "/learn", label: "آموزش" },
  { href: "/support", label: "پشتیبانی" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-sun",
        scrolled ? "border-b border-line/70 bg-canvas/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="container-x flex h-[var(--nav-h)] items-center gap-3">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="ملیکو، صفحه اصلی">
          <span className="transition duration-500 ease-sun group-hover:rotate-[18deg]">
            <BrandMark className="size-9" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[1.05rem] font-extrabold tracking-tight text-ink">ملیکو</span>
            <span className="mt-1 text-[0.6rem] font-medium text-muted">بیمه زندگی خاورمیانه</span>
          </span>
        </Link>

        <nav aria-label="مسیر اصلی" className="mx-auto hidden items-center gap-1 lg:flex">
          {nav.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition duration-200 ease-sun",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {active && <span className="absolute inset-0 -z-10 rounded-full bg-elevated" />}
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <CommandTrigger />
          <ThemeToggle compact />
          <ButtonLink href="/account" variant="outline" size="sm" className="hidden sm:inline-flex">
            ورود
          </ButtonLink>
          <ButtonLink href="/insurance/quote" variant="sun" size="sm" className="hidden sm:inline-flex">
            استعلام قیمت
          </ButtonLink>

          <Dialog.Root open={menu} onOpenChange={setMenu}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="منو"
                className="grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-ink lg:hidden"
              >
                <Icon name="menu" className="size-5" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-[hsl(227_100%_8%/.4)] backdrop-blur-sm" />
              <Dialog.Content className="fixed inset-x-2 top-2 z-[70] overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-lift-lg data-[state=open]:animate-rise-in">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="flex items-center gap-2 text-[0.9rem] font-bold">
                    <BrandMark className="size-7" /> منوی ملیکو
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button type="button" aria-label="بستن" className="grid size-9 place-items-center rounded-full bg-elevated">
                      <Icon name="close" className="size-4" />
                    </button>
                  </Dialog.Close>
                </div>
                <nav className="mt-5 grid gap-1" aria-label="مسیر موبایل">
                  {[...nav, { href: "/account", label: "حساب من" }].map((n) => (
                    <Link
                      key={n.href}
                      href={n.href}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-elevated"
                    >
                      {n.label}
                      <Icon name="chevron" className="size-4 rotate-180 text-muted" />
                    </Link>
                  ))}
                </nav>
                <div className="mt-5 grid gap-2">
                  <ButtonLink href="/insurance/quote" variant="sun" block>
                    استعلام قیمت
                  </ButtonLink>
                  <Button variant="soft" block onClick={() => window.dispatchEvent(new Event("melico:palette"))}>
                    جستجو (⌘K)
                  </Button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
