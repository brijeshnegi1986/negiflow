import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";
import * as React from "react";

// The consent banner/modal use framer-motion purely for enter/exit polish.
// Real animation timing (rAF-driven exit transitions) makes DOM-presence
// assertions flaky in jsdom, so tests render motion components as their
// plain DOM equivalents and treat AnimatePresence as a passthrough.
vi.mock("motion/react", () => {
  const MOTION_ONLY_PROPS = new Set([
    "initial",
    "animate",
    "exit",
    "transition",
    "layout",
    "layoutId",
    "whileHover",
    "whileTap",
    "whileFocus",
    "whileInView",
    "variants",
  ]);

  function stripMotionProps(props: Record<string, unknown>) {
    const rest: Record<string, unknown> = {};
    for (const key of Object.keys(props)) {
      if (!MOTION_ONLY_PROPS.has(key)) rest[key] = props[key];
    }
    return rest;
  }

  // Cache one component per tag: JSX re-resolves `motion.div` on every
  // render, and a Proxy that minted a fresh component identity each time
  // would make React treat it as a different type and remount the subtree
  // (losing focus/state) on every re-render.
  const cache = new Map<string, React.ForwardRefExoticComponent<Record<string, unknown>>>();
  const motion = new Proxy(
    {},
    {
      get: (_target, tag: string) => {
        const cached = cache.get(tag);
        if (cached) return cached;
        const component = React.forwardRef(function MockMotionComponent(
          props: Record<string, unknown>,
          ref: React.Ref<unknown>,
        ) {
          return React.createElement(tag, { ...stripMotionProps(props), ref });
        });
        cache.set(tag, component);
        return component;
      },
    },
  );

  return {
    motion,
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => children ?? null,
  };
});
