import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SocialPostFlow } from "./SocialPostFlow";

let onScreen: (visible: boolean) => void;

function stubMedia(reduced: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduced && query.includes("reduced-motion"),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }));
}

// One full run: the five phase durations in SocialPostFlow.
const RUN_MS = 1300 + 1700 + 1700 + 1500 + 3400;

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: (entries: { isIntersecting: boolean }[]) => void) {
        onScreen = (visible) => cb([{ isIntersecting: visible }]);
      }
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function advance(ms: number) {
  for (let t = 0; t < ms; t += 100) act(() => void vi.advanceTimersByTime(100));
}

describe("SocialPostFlow", () => {
  it("shows the scheduled state straight away under reduced motion", () => {
    stubMedia(true);
    render(<SocialPostFlow />);
    expect(screen.getByText("Scheduled")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Replay animation" })).toBeInTheDocument();
  });

  it("waits until it's on screen, plays twice, then rests on the scheduled state", () => {
    stubMedia(false);
    render(<SocialPostFlow />);
    expect(screen.getByText("Your idea")).toBeInTheDocument();
    advance(3000);
    expect(screen.getByText("Your idea")).toBeInTheDocument();

    act(() => onScreen(true));
    advance(1400);
    expect(screen.getByText("Writing a version for each channel")).toBeInTheDocument();

    advance(RUN_MS * 2);
    expect(screen.getByText("Scheduled")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Replay animation" })).toBeInTheDocument();
    advance(RUN_MS);
    expect(screen.getByText("Scheduled")).toBeInTheDocument();
  });

  it("stops when someone presses Pause", () => {
    stubMedia(false);
    render(<SocialPostFlow />);
    act(() => onScreen(true));
    fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
    advance(RUN_MS);
    expect(screen.getByText("Your idea")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Play animation" })).toBeInTheDocument();
  });
});
