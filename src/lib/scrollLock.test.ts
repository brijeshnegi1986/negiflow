import { describe, expect, it } from "vitest";
import { lockScroll } from "./scrollLock";

const overflow = () => document.documentElement.style.overflow;

describe("lockScroll", () => {
  it("keeps the page locked until every lock is released", () => {
    const releaseMenu = lockScroll();
    const releaseDialog = lockScroll();
    expect(overflow()).toBe("hidden");

    releaseMenu();
    expect(overflow()).toBe("hidden");

    releaseDialog();
    expect(overflow()).toBe("");
  });

  it("ignores a second release of the same lock", () => {
    const releaseMenu = lockScroll();
    const releaseDialog = lockScroll();
    releaseMenu();
    releaseMenu();
    expect(overflow()).toBe("hidden");
    releaseDialog();
    expect(overflow()).toBe("");
  });
});
