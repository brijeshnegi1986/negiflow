import Image from "next/image";
import { cn } from "@/lib/utils";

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
  return (
    <Image
      src={variant === "dark" ? "/brand/logo-dark.png" : "/brand/logo-light.png"}
      alt="NegiFlow"
      width={855}
      height={184}
      preload={preload}
      className={cn("h-8 w-auto sm:h-9", className)}
    />
  );
}
