import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logomark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-light.png"
      alt="NegiFlow"
      width={855}
      height={184}
      priority
      className={cn("h-8 w-auto sm:h-9", className)}
    />
  );
}
