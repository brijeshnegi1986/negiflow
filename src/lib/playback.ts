import { Pause, Play, RotateCcw } from "@/components/ui/icons";

// Shared by ProductVideo and useDemoTimeline, so videos and explainer
// animations follow the same motion rules (AGENTS.md section 15).

/** "waiting" means nobody has used the control yet, so autoplay decides. */
export type PlaybackStatus = "waiting" | "playing" | "paused" | "ended";

/** How many times a clip or animation runs on its own before it rests. */
export const DEFAULT_PLAYS = 2;

/** How much of it must be on screen before it plays. */
export const VISIBLE_THRESHOLD = 0.4;

/** Replay runs it once more, then it rests again. Returns the play count to
 *  restart from. */
export function replayFrom(plays: number) {
  return plays - 1;
}

/** Label and icon for the Pause / Play / Replay control. */
export function playbackControl(status: PlaybackStatus, noun: "video" | "animation") {
  if (status === "playing") return { label: `Pause ${noun}`, Icon: Pause };
  if (status === "ended") return { label: `Replay ${noun}`, Icon: RotateCcw };
  return { label: `Play ${noun}`, Icon: Play };
}
