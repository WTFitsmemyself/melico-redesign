"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icons";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "روشن‌کردن حالت روز" : "تاریک‌کردن حالت شب"}
      aria-pressed={dark}
      title={dark ? "حالت روز" : "حالت شب"}
      className="group relative grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-ink transition duration-300 ease-sun hover:border-ink/25 hover:bg-surface active:scale-95"
    >
      <span className="transition duration-500 ease-sun group-hover:rotate-45">
        <Icon name={dark ? "sun" : "moon"} className="size-[1.15rem]" />
      </span>
      {!compact && <span className="sr-only">تغییر تم</span>}
    </button>
  );
}

const STORAGE = "melico-theme";
export type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const read = () => {
      const saved = document.documentElement.dataset.theme;
      setTheme(saved === "dark" ? "dark" : "light");
    };
    read();
    const onSet = () => read();
    document.addEventListener("melico:theme", onSet);
    return () => document.removeEventListener("melico:theme", onSet);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE, next);
    } catch {
      /* private mode: theme just won't persist */
    }
    document.dispatchEvent(new Event("melico:theme"));
  };

  return { theme, toggle };
}

/** Runs before paint so the stored theme never flashes. */
export const themeScript = `(function(){document.documentElement.classList.add("js");try{var t=localStorage.getItem("${STORAGE}");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.dataset.theme=t||(d?"dark":"light")}catch(e){}})()`;
