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

  it("has no sound toggle unless asked for one", () => {
    stubMedia(false);
    render(<ProductVideo label="A clip" />);
    expect(screen.queryByRole("button", { name: "Turn sound on" })).not.toBeInTheDocument();
  });

  it("plays once when told to, and lets people turn the sound on and off", () => {
    stubMedia(false);
    const { container } = render(
      <ProductVideo label="Intro" src="/video/intro.mp4" poster="/video/end.webp" plays={1} sound />,
    );
    const video = container.querySelector("video")!;
    expect(video.getAttribute("src")).toBe("/video/intro.mp4");
    expect(video.getAttribute("poster")).toBe("/video/end.webp");
    act(() => onScreen(true));
    fireEvent.click(screen.getByRole("button", { name: "Turn sound on" }));
    expect(video.muted).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Turn sound off" }));
    expect(video.muted).toBe(true);
    finish(video);
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Replay video" })).toBeInTheDocument();
  });

  it("keeps looping when plays is Infinity", () => {
    stubMedia(false);
    const { container } = render(<ProductVideo label="Intro" plays={Infinity} />);
    const video = container.querySelector("video")!;
    act(() => onScreen(true));
    for (let i = 0; i < 4; i++) finish(video);
    expect(play).toHaveBeenCalledTimes(5);
    expect(screen.getByRole("button", { name: "Pause video" })).toBeInTheDocument();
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
