"use client";

import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaThreads,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/* The channels, in their own brand marks. Live ones are shown in colour;
 * the ones still being built are greyed and carry a "Soon" label, because
 * a row of logos is read as "it posts to these" and three of them cannot
 * yet. The label is the only thing stopping that from being a false claim,
 * so it is never decorative.
 *
 * Marks come from react-icons, the same set the app uses, so a channel
 * looks identical on the website and inside the product. */

type Channel = { name: string; Icon: IconType; hex: string; live: boolean };

const CHANNELS: Channel[] = [
  { name: "LinkedIn", Icon: FaLinkedinIn, hex: "#0A66C2", live: true },
  { name: "Facebook", Icon: FaFacebookF, hex: "#0866FF", live: true },
  { name: "Instagram", Icon: FaInstagram, hex: "#E1306C", live: true },
  { name: "Threads", Icon: FaThreads, hex: "#FFFFFF", live: true },
  { name: "Pinterest", Icon: FaPinterestP, hex: "#E60023", live: true },
  { name: "YouTube", Icon: FaYoutube, hex: "#FF0000", live: false },
  { name: "TikTok", Icon: FaTiktok, hex: "#FFFFFF", live: false },
  { name: "X", Icon: FaXTwitter, hex: "#FFFFFF", live: false },
];

export function ChannelRail({ className }: { className?: string }) {
  const still = usePrefersReducedMotion();

  return (
    <div className={cn("flex flex-col items-center gap-5", className)}>
      <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {CHANNELS.map((channel, i) => {
          const Tile = (
            <div
              className={cn(
                "glass relative flex size-12 items-center justify-center rounded-2xl border transition-colors duration-300 sm:size-14",
                channel.live
                  ? "border-white/12 hover:border-white/25"
                  : "border-white/8 grayscale",
              )}
              style={{ opacity: channel.live ? 1 : 0.45 }}
            >
              <channel.Icon
                aria-hidden
                className="size-5 sm:size-6"
                style={{ color: channel.hex }}
              />
            </div>
          );

          return (
            <li key={channel.name} className="flex flex-col items-center gap-1.5">
              {still ? (
                Tile
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.45 + i * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {/* A slow, offset drift so the row feels alive without
                      anything appearing to load or demand attention. */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 4.5 + i * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.25,
                    }}
                  >
                    {Tile}
                  </motion.div>
                </motion.div>
              )}
              <span
                className={cn(
                  "text-[0.6875rem] leading-none font-medium",
                  channel.live ? "text-ink-3" : "text-ink-4",
                )}
              >
                {channel.live ? channel.name : `${channel.name} · Soon`}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-ink-3">
        Live on the first five. The greyed three are still being built.
      </p>
    </div>
  );
}
