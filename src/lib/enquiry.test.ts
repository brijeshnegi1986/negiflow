import { describe, expect, it } from "vitest";
import { parseEnquiryPayload } from "./enquiry";

const known = (name: string) => name === "Invoice Processing";

const valid = {
  intent: "enquiry",
  name: "Alex",
  businessName: "Harbour Physio",
  email: "alex@example.com",
  website: "harbourphysio.com.au",
  automation: "Invoice Processing",
  requirements: "Invoices arrive by email and get typed into Xero.",
};

describe("parseEnquiryPayload", () => {
  it("accepts a complete enquiry and trims values", () => {
    const parsed = parseEnquiryPayload({ ...valid, name: "  Alex  " }, known);
    expect(parsed).toEqual({ ok: true, data: { ...valid, name: "Alex" } });
  });

  it("requires requirements for an enquiry but not for registering interest", () => {
    expect(parseEnquiryPayload({ ...valid, requirements: "" }, known)).toEqual({ ok: false, field: "requirements" });
    expect(parseEnquiryPayload({ ...valid, intent: "interest", requirements: "" }, known).ok).toBe(true);
  });

  it("treats the website as optional, but checks it when given", () => {
    expect(parseEnquiryPayload({ ...valid, website: "" }, known).ok).toBe(true);
    expect(parseEnquiryPayload({ ...valid, website: "https://www.example.com/about" }, known).ok).toBe(true);
    expect(parseEnquiryPayload({ ...valid, website: "not a site" }, known)).toEqual({ ok: false, field: "website" });
  });

  it("rejects an unknown automation, a bad email and a missing intent", () => {
    expect(parseEnquiryPayload({ ...valid, automation: "Teleporter" }, known)).toEqual({
      ok: false,
      field: "automation",
    });
    expect(parseEnquiryPayload({ ...valid, email: "nope" }, known)).toEqual({ ok: false, field: "email" });
    expect(parseEnquiryPayload({ ...valid, intent: undefined }, known)).toEqual({ ok: false, field: "intent" });
    expect(parseEnquiryPayload(null, known)).toEqual({ ok: false, field: "intent" });
  });

  it("rejects values over the length limit", () => {
    expect(parseEnquiryPayload({ ...valid, requirements: "x".repeat(3001) }, known)).toEqual({
      ok: false,
      field: "requirements",
    });
  });
});
