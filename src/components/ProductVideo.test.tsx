import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ProductVideo } from "./ProductVideo";

let onScreen: (visible: boolean) => void;
let play: ReturnType<typeof vi.fn>;

function stubMedia(reduced: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduced && query.includes("reduced-motion"),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }));
}

beforeEach(() => {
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
  // jsdom has no playback: play and pause fire the events a browser would.
  play = vi.fn(function (this: HTMLVideoElement) {
    Object.defineProperty(this, "paused", { value: false, configurable: true });
    this.dispatchEvent(new Event("play"));
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play as never);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function (this: HTMLVideoElement) {
    Object.defineProperty(this, "paused", { value: true, configurable: true });
    this.dispatchEvent(new Event("pause"));
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function finish(video: HTMLVideoElement) {
  Object.defineProperty(video, "ended", { value: true, configurable: true });
  act(() => {
    video.dispatchEvent(new Event("ended"));
  });
}

describe("ProductVideo", () => {
  it("is muted, loads nothing up front, and plays only once it's on screen", () => {
    stubMedia(false);
    const { container } = render(<ProductVideo label="A clip" />);
    const video = container.querySelector("video")!;
    expect(video.muted).toBe(true);
    expect(video.getAttribute("preload")).toBe("none");
    expect(video.getAttribute("poster")).toBe("/product/social-post-loop-start.webp");
    expect(play).not.toHaveBeenCalled();
    act(() => onScreen(true));
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Pause video" })).toBeInTheDocument();
  });

  it("plays twice at most, then rests on the last frame with Replay", () => {
    stubMedia(false);
    const { container } = render(<ProductVideo label="A clip" />);
    const video = container.querySelector("video")!;
    act(() => onScreen(true));
    finish(video);
    expect(play).toHaveBeenCalledTimes(2);
    finish(video);
    expect(play).toHaveBeenCalledTimes(2);
    fireEvent.click(screen.getByRole("button", { name: "Replay video" }));
    expect(play).toHaveBeenCalledTimes(3);
  });

  it("pauses when someone presses Pause, and stays paused when it scrolls back in", () => {
    stubMedia(false);
    render(<ProductVideo label="A clip" />);
    act(() => onScreen(true));
    fireEvent.click(screen.getByRole("button", { name: "Pause video" }));
    expect(screen.getByRole("button", { name: "Play video" })).toBeInTheDocument();
    act(() => onScreen(false));
    act(() => onScreen(true));
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("shows the final frame under reduced motion and waits for Play", () => {
    stubMedia(true);
    const { container } = render(<ProductVideo label="A clip" />);
    expect(container.querySelector("video")!.getAttribute("poster")).toBe("/product/social-post-loop-end.webp");
    expect(play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Play video" }));
    expect(play).toHaveBeenCalledTimes(1);
  });
});
