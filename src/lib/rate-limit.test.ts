import { beforeEach, describe, expect, it } from "vitest";
import { rateLimit, resetRateLimits } from "./rate-limit";

const opts = { limit: 3, windowMs: 1000 };

beforeEach(() => resetRateLimits());

describe("rateLimit", () => {
  it("allows up to the limit, then refuses with a retry time", () => {
    const now = 10_000;
    expect([1, 2, 3].map(() => rateLimit("a", { ...opts, now }).ok)).toEqual([true, true, true]);
    expect(rateLimit("a", { ...opts, now: now + 400 })).toEqual({ ok: false, retryAfterSeconds: 1 });
  });

  it("counts each key separately", () => {
    for (let i = 0; i < 3; i++) rateLimit("a", { ...opts, now: 0 });
    expect(rateLimit("b", { ...opts, now: 0 }).ok).toBe(true);
  });

  it("starts a new window once the old one ends", () => {
    for (let i = 0; i < 3; i++) rateLimit("a", { ...opts, now: 0 });
    expect(rateLimit("a", { ...opts, now: 1000 }).ok).toBe(true);
  });
});
