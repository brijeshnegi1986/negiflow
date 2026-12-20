"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import {
  DEFAULT_PLAYS as PLAYS,
  VISIBLE_THRESHOLD,
  playbackControl,
  replayFrom,
  type PlaybackStatus,
} from "./playback";

/**
 * Drives an explainer animation through its phases under the motion rules
 * (AGENTS.md section 15): it runs only while on screen, twice at most, then
 * rests on the final phase; the control pauses, plays or replays it; and
 * under reduced motion it starts on the final phase. `durations[i]` is how
 * long phase `i` holds, the last one being the pause before a repeat.
 */
export function useDemoTimeline(durations: number[]) {
  const still = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState(0);
  const [status, setStatus] = useState<PlaybackStatus>("waiting");
  const [visible, setVisible] = useState(false);
  const plays = useRef(0);
  const final = durations.length - 1;

  // Until someone uses the control: reduced motion shows the finished state
  // and everyone else gets autoplay, which only runs while on screen.
  const effective: PlaybackStatus = status === "waiting" ? (still ? "ended" : "playing") : status;
  const shown = status === "waiting" && still ? final : phase;
  const running = effective === "playing" && visible;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: VISIBLE_THRESHOLD,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      if (phase < final) {
        setPhase(phase + 1);
        return;
      }
      plays.current += 1;
      if (plays.current < PLAYS) setPhase(0);
      else setStatus("ended");
    }, durations[phase]);
    return () => clearTimeout(id);
  }, [phase, running, final, durations]);

  function onControl() {
    if (effective === "playing") return setStatus("paused");
    if (effective === "ended") {
      plays.current = replayFrom(PLAYS);
      setPhase(0);
    }
    setStatus("playing");
  }

  const control = playbackControl(effective, "animation");

  return { ref, phase: shown, done: shown === final, control: { ...control, onClick: onControl } };
}
