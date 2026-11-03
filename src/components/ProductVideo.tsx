"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "./ui/icons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const SRC = "/product/social-post-loop.mp4";
const START = "/product/social-post-loop-start.webp";
const END = "/product/social-post-loop-end.webp";
const PLAYS = 2;

type Status = "waiting" | "playing" | "paused" | "ended";

/* A muted 25-second clip of the app: writing a post, adding an image,
 * scheduling it and finding it on the calendar. Following the motion rules
 * (AGENTS.md): it plays only while on screen, twice at most, then rests on
 * the calendar; Pause, Play and Replay are always there; and under reduced
 * motion it starts on that final frame and waits for Play. Nothing loads
 * until it first plays. */
export function ProductVideo({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = usePrefersReducedMotion();
  const [status, setStatus] = useState<Status>("waiting");
  const plays = useRef(0);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || still || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current && plays.current < PLAYS) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [still]);

  const onEnded = () => {
    plays.current += 1;
    const video = ref.current;
    if (video && plays.current < PLAYS) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      setStatus("ended");
    }
  };

  const onControl = () => {
    const video = ref.current;
    if (!video) return;
    if (status === "playing") {
      userPaused.current = true;
      video.pause();
      return;
    }
    userPaused.current = false;
    if (status === "ended") {
      plays.current = PLAYS - 1;
      video.currentTime = 0;
    }
    video.play().catch(() => {});
  };

  const control =
    status === "playing"
      ? { label: "Pause video", Icon: Pause }
      : status === "ended"
        ? { label: "Replay video", Icon: RotateCcw }
        : { label: "Play video", Icon: Play };

  return (
    <div className="relative">
      <video
        ref={ref}
        src={SRC}
        poster={still ? END : START}
        muted
        playsInline
        preload="none"
        width={1280}
        height={734}
        aria-label={label}
        onPlay={() => setStatus("playing")}
        onPause={(e) => {
          if (!e.currentTarget.ended) setStatus("paused");
        }}
        onEnded={onEnded}
        className="block h-auto w-full"
      />
      <button
        type="button"
        onClick={onControl}
        aria-label={control.label}
        className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
      >
        <control.Icon className="size-4" />
      </button>
    </div>
  );
}
