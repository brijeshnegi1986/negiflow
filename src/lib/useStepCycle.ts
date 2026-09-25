import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export type StepStatus = "waiting" | "active" | "done";

/**
 * Drives a slow, deterministic loop through a workflow's steps so a diagram
 * reads as a system actually running: each step activates in turn, the run
 * holds on "all done", then restarts. Reduced motion (or `paused`) shows the
 * settled end state with no timers. `runKey` restarts the run from step 0.
 */
export function useStepCycle(
  total: number,
  { stepMs = 1100, holdMs = 2600, paused = false, runKey = 0 } = {},
) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const still = prefersReducedMotion || paused;
  const [index, setIndex] = useState(-1);

  useEffect(() => {
    if (still || total === 0) return;

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;
    let i = -1;

    function tick() {
      if (cancelled) return;
      setIndex(i);
      const duration = i === -1 ? 500 : i >= total ? holdMs : stepMs;
      timeoutId = setTimeout(() => {
        i = i >= total ? -1 : i + 1;
        tick();
      }, duration);
    }

    tick();
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [total, still, stepMs, holdMs, runKey]);

  const activeIndex = still ? total : index;

  function statusOf(i: number): StepStatus {
    if (activeIndex >= total || i < activeIndex) return "done";
    if (i === activeIndex) return "active";
    return "waiting";
  }

  return { activeIndex, statusOf };
}
