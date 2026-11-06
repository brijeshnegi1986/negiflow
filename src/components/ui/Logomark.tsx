import Image from "next/image";
import { cn } from "@/lib/utils";

/* The lockups from NDS 1.0 in Figma (Branding › Negiflow-logo-on-*),
 * exported whole rather than assembled from a separate mark and wordmark,
 * so the gap between them is the one the file defines.
 *
 * Names follow the Figma file and describe the surface the lockup sits on,
 * not its own ink: `on-dark` and `on-black` are the white cuts, `on-light`
 * is the dark one, and `mono` is the single-colour cut with no orange, for
 * places where the brand colour can't be used. */
export type LogoVariant = "on-dark" | "on-light" | "on-black" | "mono";

const ASSETS: Record<LogoVariant, string> = {
  "on-dark": "/brand/logo-on-dark.svg",
  "on-light": "/brand/logo-on-light.svg",
  "on-black": "/brand/logo-on-black.svg",
  mono: "/brand/logo-mono.svg",
};

const WIDTH = 898;
const HEIGHT = 175;

export function Logomark({
  className,
  variant = "on-dark",
  preload = false,
}: {
  className?: string;
  /** `auto` follows the light/dark switch: the white cut in dark mode, the
      dark cut in light mode. */
  variant?: LogoVariant | "auto";
  /** Preload only where the logo is above the fold (the header), not the footer. */
  preload?: boolean;
}) {
  if (variant === "auto") {
    return (
      <>
        <Logomark variant="on-dark" preload={preload} className={cn("theme-dark-only", className)} />
        <Logomark variant="on-light" preload={preload} className={cn("theme-light-only", className)} />
      </>
    );
  }
  return (
    <Image
      src={ASSETS[variant]}
      alt="NegiFlow"
      width={WIDTH}
      height={HEIGHT}
      preload={preload}
      unoptimized
      className={cn("h-8 w-auto sm:h-9", className)}
      style={{ aspectRatio: WIDTH / HEIGHT }}
    />
  );
}
