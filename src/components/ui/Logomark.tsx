import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logomark({
  className,
  variant = "dark",
}: {
  className?: string;
  /** Text colour of the wordmark: "dark" for light backgrounds, "light" for dark ones. */
  variant?: "dark" | "light";
}) {
  return (
    <Image
      src={variant === "dark" ? "/brand/logo-dark.png" : "/brand/logo-light.png"}
      alt="NegiFlow"
      width={855}
      height={184}
      priority
      className={cn("h-8 w-auto sm:h-9", className)}
    />
  );
}
