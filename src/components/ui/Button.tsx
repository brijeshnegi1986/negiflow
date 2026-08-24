import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./icons";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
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
          "flex size-6 items-center justify-center rounded-full transition-all duration-300 ease-out",
          variant === "primary" && "bg-paper/15 group-hover:bg-paper/25",
          variant === "outline" &&
            "bg-transparent group-hover:bg-paper/10",
          variant === "secondary" && "size-4",
        )}
      >
        <ArrowUpRight className="size-3.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );

  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center gap-2.5 whitespace-nowrap",
        variant === "primary" &&
          "rounded-full bg-blue py-1.5 pl-6 pr-1.5 text-[0.9375rem] font-medium text-paper transition-colors duration-300 hover:bg-blue-ink",
        variant === "outline" &&
          "rounded-full border border-ink/15 py-1.5 pl-6 pr-1.5 text-[0.9375rem] font-medium text-ink transition-colors duration-300 hover:border-ink/40",
        variant === "secondary" &&
          "text-[0.9375rem] font-medium text-ink hover:text-blue-ink",
        className,
      )}
    >
      {content}
    </Link>
  );
}
