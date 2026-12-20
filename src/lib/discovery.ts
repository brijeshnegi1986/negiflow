// Discovery form schema, shared by the client form and the /api/discovery
// route so the field names, options and limits can't drift apart.

import { EMAIL_PATTERN, validateFields } from "./form-validation";

export const FREQUENCY_OPTIONS = [
  "Several times a day",
  "Daily",
  "A few times a week",
  "Weekly",
  "Monthly or less",
  "Not sure",
];

export const TEAM_SIZE_OPTIONS = ["Just me", "2–5 people", "6–20 people", "More than 20 people", "Not sure"];

export type DiscoveryField = {
  name: DiscoveryFieldName;
  label: string;
  required: boolean;
  maxLength: number;
};

export type DiscoveryFieldName =
  | "name"
  | "businessName"
  | "email"
  | "businessDescription"
  | "process"
  | "currentProcess"
  | "frequency"
  | "teamSize"
  | "interest"
  | "additional";

export const DISCOVERY_FIELDS: DiscoveryField[] = [
  { name: "name", label: "Name", required: true, maxLength: 120 },
  { name: "businessName", label: "Business name", required: true, maxLength: 160 },
  { name: "email", label: "Work email", required: true, maxLength: 254 },
  { name: "businessDescription", label: "What does your business do?", required: true, maxLength: 1000 },
  { name: "process", label: "What process would you like to automate?", required: true, maxLength: 3000 },
  { name: "currentProcess", label: "How is it handled today?", required: true, maxLength: 3000 },
  { name: "frequency", label: "How often does it happen?", required: true, maxLength: 60 },
  { name: "teamSize", label: "Approximate number of people involved", required: true, maxLength: 60 },
  { name: "interest", label: "Interested in", required: false, maxLength: 80 },
  { name: "additional", label: "Additional information", required: false, maxLength: 3000 },
];

export type DiscoveryPayload = Record<DiscoveryFieldName, string>;

const REQUIRED = new Set(DISCOVERY_FIELDS.filter((f) => f.required).map((f) => f.name));

/**
 * Validates and normalises an untrusted request body. `isKnownInterest`
 * checks the optional "Interested in" answer against the catalogue. Returns
 * the cleaned payload, or the name of the first invalid field.
 */
export function parseDiscoveryPayload(
  body: unknown,
  isKnownInterest: (name: string) => boolean = () => true,
): { ok: true; data: DiscoveryPayload } | { ok: false; field: DiscoveryFieldName } {
  const result = validateFields(body, DISCOVERY_FIELDS, (name) => REQUIRED.has(name));
  if (!result.ok) return result;
  const data = result.data;

  if (!EMAIL_PATTERN.test(data.email)) return { ok: false, field: "email" };
  if (data.interest && !isKnownInterest(data.interest)) return { ok: false, field: "interest" };

  return { ok: true, data };
}
