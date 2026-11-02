"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/* An entrance that carries the eye down the page in the order the page
 * should be read: each element lifts a short distance as it fades in, and
 * siblings follow one after another rather than all at once.
 *
 * Only opacity and transform move, so nothing reflows. Under reduced
 * motion the element renders in its final state with no animation at all,
 * rather than a faster version of the same thing. */
export function Rise({
  children,
  delay = 0,
  y = 14,
  className,
  as = "div",
}: {
  children: ReactNode;
  /** Seconds. Stagger siblings by passing 0.06 steps. */
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "span" | "figure";
}) {
  const still = usePrefersReducedMotion();
  const Tag = motion[as];

  if (still) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
