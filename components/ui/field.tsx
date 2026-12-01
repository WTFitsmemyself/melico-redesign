"use client";

import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icons";

const shell =
  "h-12 w-full rounded-xl border bg-surface px-4 text-[0.95rem] text-ink shadow-sm outline-none transition duration-200 ease-sun placeholder:text-muted/60 focus:border-sun-deep/60 focus:ring-4 focus:ring-sun/15 disabled:opacity-50";

type Base = {
  label: string;
  hint?: string;
  error?: string;
  suffix?: ReactNode;
  className?: string;
};

export const Field = forwardRef<HTMLInputElement, Base & InputHTMLAttributes<HTMLInputElement>>(
  function Field({ label, hint, error, suffix, className, id, ...rest }, ref) {
    const auto = useId();
    const inputId = id ?? auto;
    const describedBy = error ? `${inputId}-err` : hint ? `${inputId}-hint` : undefined;
    return (
      <div className={cn("space-y-1.5", className)}>
        <label htmlFor={inputId} className="block text-[0.8rem] font-semibold text-ink">
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(shell, suffix ? "pe-16" : "", error ? "border-neg/60 focus:border-neg focus:ring-neg/15" : "border-line")}
            {...rest}
          />
          {suffix && (
            <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-[0.78rem] text-muted">
              {suffix}
            </span>
          )}
        </div>
        {error ? (
          <p id={`${inputId}-err`} role="alert" className="flex items-center gap-1 text-[0.75rem] font-medium text-neg">
            <Icon name="alert" className="size-3.5" />
            {error}
          </p>
        ) : hint ? (
          <p id={`${inputId}-hint`} className="text-[0.75rem] text-muted">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

export const Select = forwardRef<HTMLSelectElement, Base & SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ label, hint, error, className, id, children, ...rest }, ref) {
    const auto = useId();
    const selectId = id ?? auto;
    return (
      <div className={cn("space-y-1.5", className)}>
        <label htmlFor={selectId} className="block text-[0.8rem] font-semibold text-ink">
          {label}
        </label>
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={error ? true : undefined}
            className={cn(shell, "appearance-none pe-10", error ? "border-neg/60" : "border-line")}
            {...rest}
          >
            {children}
          </select>
          <Icon
            name="chevronDown"
            className="pointer-events-none absolute inset-y-0 end-3 my-auto size-4 text-muted"
          />
        </div>
        {error && (
          <p role="alert" className="text-[0.75rem] font-medium text-neg">
            {error}
          </p>
        )}
        {!error && hint && <p className="text-[0.75rem] text-muted">{hint}</p>}
      </div>
    );
  },
);
