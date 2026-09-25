import type { ReactNode } from "react";

// Sections render in place, without an entrance animation. Motion on the
// page is reserved for the moments that explain the product (the hero
// workflow and the example runs), so these wrappers only keep the markup
// structure and the per-call `as` element. `delay`, `y` and `stagger` are
// accepted for call-site compatibility and intentionally ignored.

export function Reveal({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "span" | "li";
}) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}

export function RevealGroup({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ol" | "ul";
}) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}
