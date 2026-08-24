import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logomark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/wordmark-light.png"
      alt="NegiFlow"
      width={694}
      height={193}
      priority
      className={cn("h-6 w-auto sm:h-[1.6rem]", className)}
    />
  );
}
