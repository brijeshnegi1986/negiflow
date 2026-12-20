import { describe, expect, it } from "vitest";
import { turnstileTestKeysIn } from "./env-requirements";

describe("turnstileTestKeysIn", () => {
  it("names each Turnstile variable that holds a Cloudflare test key", () => {
    expect(
      turnstileTestKeysIn({
        NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
        TURNSTILE_SECRET_KEY: "2x0000000000000000000000000000000AA",
      }),
    ).toEqual(["TURNSTILE_SECRET_KEY", "NEXT_PUBLIC_TURNSTILE_SITE_KEY"]);
  });

  it("passes real-looking keys and missing ones", () => {
    expect(
      turnstileTestKeysIn({ NEXT_PUBLIC_TURNSTILE_SITE_KEY: "0x4AAAAAAAexample", TURNSTILE_SECRET_KEY: undefined }),
    ).toEqual([]);
  });
});
