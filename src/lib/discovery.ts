// Discovery form schema, shared by the client form and the /api/contact
// route so the field names, options and limits can't drift apart.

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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates and normalises an untrusted request body. Returns the cleaned
 * payload, or the name of the first invalid field.
 */
export function parseDiscoveryPayload(
  body: unknown,
): { ok: true; data: DiscoveryPayload } | { ok: false; field: DiscoveryFieldName } {
  const source = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const data = {} as DiscoveryPayload;

  for (const field of DISCOVERY_FIELDS) {
    const raw = source[field.name];
    const value = typeof raw === "string" ? raw.trim() : "";
    if ((field.required && !value) || value.length > field.maxLength) {
      return { ok: false, field: field.name };
    }
    data[field.name] = value;
  }

  if (!EMAIL_PATTERN.test(data.email)) return { ok: false, field: "email" };

  return { ok: true, data };
}
