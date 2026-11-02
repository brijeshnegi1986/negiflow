import Image from "next/image";
import { cn } from "@/lib/utils";

/* The mark and wordmark are the app's own SVGs, copied from the platform
 * repo so the site and console.negiflow.com show one logo. Note the file
 * names describe the background they sit on, not the ink: `-light` is the
 * ink cut for light surfaces, `-dark` is the white cut for dark ones. */
const ASSETS = {
  dark: {
    mark: "/brand/logo-mark-light.svg",
    wordmark: "/brand/logo-wordmark-light.svg",
  },
  light: {
    mark: "/brand/logo-mark-dark.svg",
    wordmark: "/brand/logo-wordmark-dark.svg",
  },
} as const;

export function Logomark({
  className,
  variant = "dark",
  preload = false,
}: {
  className?: string;
  /** Text colour of the wordmark: "dark" for light backgrounds, "light" for dark ones. */
  variant?: "dark" | "light";
  /** Preload only where the logo is above the fold (the header), not the footer. */
  preload?: boolean;
}) {
  const { mark, wordmark } = ASSETS[variant];

  return (
    <span
      className={cn("inline-flex h-8 items-center gap-[0.22em] sm:h-9", className)}
    >
      {/* Decorative: the wordmark beside it already carries the name. */}
      <Image
        src={mark}
        alt=""
        width={44}
        height={31}
        preload={preload}
        unoptimized
        className="h-full w-auto"
      />
      {/* Set against the mark's height rather than matching it, so the
          lockup keeps the proportions the brand assets were drawn with. */}
      <Image
        src={wordmark}
        alt="NegiFlow"
        width={105}
        height={26}
        preload={preload}
        unoptimized
        className="h-[72%] w-auto"
      />
    </span>
  );
}
