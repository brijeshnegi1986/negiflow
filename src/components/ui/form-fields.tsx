import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClasses =
  "w-full rounded-lg border border-line-strong bg-surface px-3.5 py-2.5 text-[0.9375rem] leading-6 text-ink placeholder:text-ink-4 outline-none transition-colors duration-200 hover:border-edge-strong focus:border-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export function Field({
  id,
  label,
  hint,
  optional,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  optional?: boolean;
  /** Shown under the control as `${id}-error`; point the control's
   *  aria-describedby at it (see useFormSubmit's fieldProps). */
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm leading-5 font-medium text-ink">
        {label}
        {optional && <span className="font-normal text-ink-3"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-0.5 text-xs leading-5 text-ink-3">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm leading-5 text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
