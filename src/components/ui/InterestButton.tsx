"use client";

import Link from "next/link";
import { announceInterest } from "@/lib/interest";
import { DISCOVERY_FORM_HREF } from "@/lib/site";
import { buttonStyles, type ButtonSize, type ButtonVariant } from "./Button";

/**
 * A CTA that jumps to the discovery form with `interest` pre-selected, so
 * "Get Started" on a specific automation or plan carries that context into
 * the enquiry instead of dropping the visitor on a blank form.
 */
export function InterestButton({
  interest,
  children,
  variant = "primary",
  size = "md",
  className,
  href = DISCOVERY_FORM_HREF,
}: {
  interest: string;
  /** Defaults to the homepage form; pages with their own form pass "#discovery-form". */
  href?: string;
  children: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={() => announceInterest(interest)}
      className={buttonStyles({ variant, size, className })}
      aria-label={`${children} — ${interest}`}
    >
      {children}
    </Link>
  );
}
