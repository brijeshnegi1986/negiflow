/** When each legal page last changed, as ISO dates. The pages show these
 *  and the sitemap reports them, so change the date here when you edit the
 *  page. */
export const LEGAL_LAST_UPDATED = {
  privacy: "2026-11-02",
  terms: "2026-08-24",
} as const;

/** "2026-11-02" → "2 November 2026". */
export function formatLegalDate(iso: string) {
  return new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
