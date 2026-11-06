"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SoundOff, SoundOn } from "./ui/icons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Status = "waiting" | "playing" | "paused" | "ended";

const CONTROL =
  "flex size-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action";

type Props = {
  label: string;
  src?: string;
  poster?: string;
  finalFrame?: string;
  width?: number;
  height?: number;
  plays?: number;
  sound?: boolean;
};

/* A muted clip that, following the motion rules (AGENTS.md), plays only
 * while on screen, `plays` times at most, then rests on its final frame;
 * Pause, Play and Replay are always there; and under reduced motion it
 * starts on that final frame and waits for Play. Nothing loads until it
 * first plays. With `sound`, a toggle lets people turn the audio on. The
 * defaults are the 25-second Automated Social Post clip. */
export function ProductVideo({
  label,
  src = "/product/social-post-loop.mp4",
  poster = "/product/social-post-loop-start.webp",
  finalFrame = "/product/social-post-loop-end.webp",
  width = 1280,
  height = 734,
  plays: PLAYS = 2,
  sound = false,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = usePrefersReducedMotion();
  const [status, setStatus] = useState<Status>("waiting");
  const [muted, setMuted] = useState(true);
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
  }, [still, PLAYS]);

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

  const onSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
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
        src={src}
        poster={still ? finalFrame : poster}
        muted
        playsInline
        preload="none"
        width={width}
        height={height}
        aria-label={label}
        onPlay={() => setStatus("playing")}
        onPause={(e) => {
          if (!e.currentTarget.ended) setStatus("paused");
        }}
        onEnded={onEnded}
        className="block h-auto w-full"
      />
      <div className="absolute right-3 bottom-3 flex gap-2">
        {sound && (
          <button
            type="button"
            onClick={onSound}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            className={CONTROL}
          >
            {muted ? <SoundOff className="size-4" /> : <SoundOn className="size-4" />}
          </button>
        )}
        <button type="button" onClick={onControl} aria-label={control.label} className={CONTROL}>
          <control.Icon className="size-4" />
        </button>
      </div>
    </div>
  );
}
