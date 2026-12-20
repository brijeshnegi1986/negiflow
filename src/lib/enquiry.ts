// Automation enquiry schema, shared by the enquiry form and /api/enquiry so
// the field names and limits can't drift apart. It covers both a custom
// build enquiry and registering interest in a product in development.

import { EMAIL_PATTERN, asRecord, validateFields } from "./form-validation";

export type EnquiryIntent = "enquiry" | "interest";

export type EnquiryFieldName = "name" | "businessName" | "email" | "website" | "automation" | "requirements";

export type EnquiryField = { name: EnquiryFieldName; label: string; maxLength: number };

export const ENQUIRY_FIELDS: EnquiryField[] = [
  { name: "name", label: "Name", maxLength: 120 },
  { name: "businessName", label: "Business name", maxLength: 160 },
  { name: "email", label: "Email", maxLength: 254 },
  { name: "website", label: "Website", maxLength: 200 },
  { name: "automation", label: "Automation", maxLength: 80 },
  { name: "requirements", label: "Requirements", maxLength: 3000 },
];

/** Website is always optional; requirements are optional only when registering interest. */
function isRequired(name: EnquiryFieldName, intent: EnquiryIntent) {
  if (name === "website") return false;
  if (name === "requirements") return intent === "enquiry";
  return true;
}

export type EnquiryPayload = Record<EnquiryFieldName, string> & { intent: EnquiryIntent };

// Loose on purpose: "example.com", "www.example.com.au" and full URLs all pass.
const WEBSITE_PATTERN = /^(https?:\/\/)?[^\s/$.?#]+\.[^\s]+$/i;

/**
 * Validates and normalises an untrusted request body. `isKnownAutomation`
 * checks the selected automation against the catalogue. Returns the cleaned
 * payload, or the name of the first invalid field.
 */
export function parseEnquiryPayload(
  body: unknown,
  isKnownAutomation: (name: string) => boolean,
): { ok: true; data: EnquiryPayload } | { ok: false; field: EnquiryFieldName | "intent" } {
  const intent = asRecord(body).intent;
  if (intent !== "enquiry" && intent !== "interest") return { ok: false, field: "intent" };

  const result = validateFields(body, ENQUIRY_FIELDS, (name) => isRequired(name, intent));
  if (!result.ok) return result;
  const data: EnquiryPayload = { ...result.data, intent };

  if (!EMAIL_PATTERN.test(data.email)) return { ok: false, field: "email" };
  if (data.website && !WEBSITE_PATTERN.test(data.website)) return { ok: false, field: "website" };
  if (!isKnownAutomation(data.automation)) return { ok: false, field: "automation" };

  return { ok: true, data };
}
