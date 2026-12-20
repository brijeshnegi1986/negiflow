import { describe, expect, it } from "vitest";
import { withAttribution } from "./utm";

const SIGN_UP = "https://console.negiflow.com/login?product=automated-social-posts";

describe("withAttribution", () => {
  it("returns the link unchanged when the page has no UTM parameters", () => {
    expect(withAttribution(SIGN_UP, "")).toBe(SIGN_UP);
    expect(withAttribution(SIGN_UP, "?ref=x&gclid=1")).toBe(SIGN_UP);
  });

  it("carries utm_* parameters and keeps the product", () => {
    const url = new URL(withAttribution(SIGN_UP, "?utm_source=linkedin&utm_campaign=launch&other=1"));
    expect(url.searchParams.get("product")).toBe("automated-social-posts");
    expect(url.searchParams.get("utm_source")).toBe("linkedin");
    expect(url.searchParams.get("utm_campaign")).toBe("launch");
    expect(url.searchParams.has("other")).toBe(false);
  });

  it("never overwrites a parameter already on the link", () => {
    const url = new URL(withAttribution(`${SIGN_UP}&utm_source=site`, "?utm_source=linkedin"));
    expect(url.searchParams.get("utm_source")).toBe("site");
  });
});
