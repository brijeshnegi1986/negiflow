import Link from "next/link";
import { cn } from "@/lib/utils";
import { isExternal } from "@/lib/site";
import { ArrowRight, ArrowUpRight } from "./icons";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "sm" | "md" | "lg";

// Mirrors the NDS button component: Primary / Secondary / Tertiary
// variants, Large (16×24) / Medium (44px, 12×16) / Small (8×12) sizes, 8px
// radius, body face (Public Sans) Medium 14/20, 20px icons, 8px gap, and
// distinct hover / pressed / disabled states. NDS ships tokens only today;
// when it ships components, replace this with a thin wrapper around NDS's.
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border border-action bg-action text-on-action hover:border-action-hover hover:bg-action-hover active:border-action-pressed active:bg-action-pressed disabled:border-transparent disabled:bg-btn-disabled disabled:text-ink-4",
  secondary:
    "border border-line bg-btn-secondary text-ink-2 hover:border-edge-strong hover:bg-btn-secondary-hover active:border-edge-strong active:bg-btn-secondary-pressed disabled:border-line disabled:bg-btn-disabled disabled:text-ink-4",
  tertiary:
    "border border-transparent text-action-ink hover:text-action-hover active:text-action-pressed disabled:text-ink-4",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3 py-2",
  md: "h-11 px-4 py-3",
  lg: "px-6 py-4",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm leading-5 font-medium transition-colors duration-200 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    variant === "tertiary" && size !== "sm" && "px-2",
    className,
  );
}

type ButtonProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  /** Trailing icon. Defaults on only for external links (up-right arrow). */
  icon?: boolean;
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  icon,
}: ButtonProps) {
  const external = isExternal(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const showIcon = icon ?? external;

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={buttonStyles({ variant, size, className })}
    >
      {children}
      {showIcon && (
        <Icon className="size-5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}
