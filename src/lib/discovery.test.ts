import { describe, expect, it } from "vitest";
import { parseDiscoveryPayload } from "./discovery";

const valid = {
  name: "Alex",
  businessName: "Harbour Physio",
  email: "alex@example.com",
  businessDescription: "Physiotherapy clinic",
  process: "Booking emails",
  currentProcess: "Read each email, check calendar, reply",
  frequency: "Daily",
  teamSize: "2–5 people",
};

describe("parseDiscoveryPayload", () => {
  it("accepts a complete payload, trims values and defaults optional fields", () => {
    const result = parseDiscoveryPayload({ ...valid, name: "  Alex  " });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.name).toBe("Alex");
      expect(result.data.interest).toBe("");
      expect(result.data.additional).toBe("");
    }
  });

  it("rejects a missing required field", () => {
    const { process: _omit, ...rest } = valid;
    void _omit;
    expect(parseDiscoveryPayload(rest)).toEqual({ ok: false, field: "process" });
  });

  it("rejects an invalid email", () => {
    expect(parseDiscoveryPayload({ ...valid, email: "not-an-email" })).toEqual({ ok: false, field: "email" });
  });

  it("rejects over-long values", () => {
    expect(parseDiscoveryPayload({ ...valid, name: "x".repeat(500) })).toEqual({ ok: false, field: "name" });
  });

  it("rejects non-object bodies", () => {
    expect(parseDiscoveryPayload(null).ok).toBe(false);
  });

  it("checks the optional interest against the catalogue", () => {
    const known = (name: string) => name === "Lead Follow-up";
    expect(parseDiscoveryPayload({ ...valid, interest: "Lead Follow-up" }, known).ok).toBe(true);
    expect(parseDiscoveryPayload({ ...valid, interest: "Made up" }, known)).toEqual({ ok: false, field: "interest" });
    expect(parseDiscoveryPayload({ ...valid, interest: "" }, known).ok).toBe(true);
  });
});
