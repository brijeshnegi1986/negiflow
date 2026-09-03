import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./icons";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
  target?: string;
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  target,
}: ButtonProps) {
  const content = (
    <>
      <span
        className={cn(
          variant === "secondary" &&
            "border-b border-current/30 pb-0.5 transition-colors duration-300 group-hover:border-current",
        )}
      >
        {children}
      </span>
      <span
        className={cn(
          "flex size-6 items-center justify-center rounded-md transition-all duration-300 ease-out",
          variant === "primary" && "bg-on-brand/15 group-hover:bg-on-brand/25",
          variant === "outline" && "bg-transparent group-hover:bg-ink/8",
          variant === "secondary" && "size-4 rounded-sm",
        )}
      >
        <ArrowUpRight className="size-3.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );

  return (
    <Link
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={cn(
        "group relative inline-flex items-center gap-2.5 whitespace-nowrap",
        variant === "primary" &&
          "rounded-lg bg-linear-to-r from-blue to-blue-ink py-2.5 pl-6 pr-1.5 text-[0.9375rem] font-semibold text-on-brand transition-[filter] duration-300 hover:brightness-90",
        variant === "outline" &&
          "rounded-lg py-2.5 pl-6 pr-1.5 text-[0.9375rem] font-medium text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_var(--brand-blue)]",
        variant === "secondary" &&
          "text-[0.9375rem] font-medium text-ink hover:text-blue-ink",
        className,
      )}
    >
      {content}
    </Link>
  );
}
