// Validation shared by every form schema (discovery.ts, enquiry.ts), so the
// email rule and the trim/required/length loop live in one place.

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FieldSpec<N extends string> = { name: N; maxLength: number };

export type FieldsResult<N extends string> =
  | { ok: true; data: Record<N, string> }
  | { ok: false; field: N };

/**
 * Reads each field from an untrusted body as a trimmed string, checking it
 * is present when required and within its length limit. Returns the cleaned
 * values, or the name of the first invalid field.
 */
export function validateFields<N extends string>(
  body: unknown,
  fields: readonly FieldSpec<N>[],
  isRequired: (name: N) => boolean,
): FieldsResult<N> {
  const source = asRecord(body);
  const data = {} as Record<N, string>;
  for (const field of fields) {
    const raw = source[field.name];
    const value = typeof raw === "string" ? raw.trim() : "";
    if ((isRequired(field.name) && !value) || value.length > field.maxLength) {
      return { ok: false, field: field.name };
    }
    data[field.name] = value;
  }
  return { ok: true, data };
}

export function asRecord(body: unknown): Record<string, unknown> {
  return (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
}
