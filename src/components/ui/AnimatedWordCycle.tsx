"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

const TYPE_MS = 55;
const DELETE_MS = 30;
const HOLD_MS = 1500;
const GAP_MS = 300;

type Phase = "typing" | "deleting";

export function AnimatedWordCycle({
  words,
  className,
}: {
  words: string[];
  className?: string;
}) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    if (shouldReduceMotion || words.length <= 1) return;
    const word = words[wordIndex];

    if (phase === "typing") {
      if (charCount < word.length) {
        const id = setTimeout(() => setCharCount((c) => c + 1), TYPE_MS);
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => setPhase("deleting"), HOLD_MS);
      return () => clearTimeout(id);
    }

    if (charCount > 0) {
      const id = setTimeout(() => setCharCount((c) => c - 1), DELETE_MS);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setWordIndex((i) => (i + 1) % words.length);
      setPhase("typing");
    }, GAP_MS);
    return () => clearTimeout(id);
  }, [charCount, phase, wordIndex, words, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return <span className={cn("text-blue", className)}>{words[0]}</span>;
  }

  // Reserves width for the longest word so the growing/shrinking typed
  // text never reflows the words that follow it on the line.
  const longestWord = words.reduce((a, b) => (b.length > a.length ? b : a));

  return (
    <span className="relative inline-block align-bottom">
      <span aria-hidden="true" className={cn("invisible", "text-blue", className)}>
        {longestWord}
      </span>
      <span
        className={cn(
          "absolute inset-y-0 left-0 inline-flex items-baseline text-blue",
          className,
        )}
      >
        {words[wordIndex].slice(0, charCount)}
        <motion.span
          aria-hidden="true"
          className="ml-[0.05em] inline-block h-[0.8em] w-[0.07em] translate-y-[0.06em] self-center bg-blue"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }}
        />
      </span>
    </span>
  );
}
