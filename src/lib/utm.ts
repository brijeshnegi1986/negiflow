/** Query parameters carried from a marketing page to the console, so
 *  campaign attribution survives the move between domains (AGENTS.md 14). */
const CARRIED = /^utm_[a-z_]+$/;

/**
 * Returns `href` with every utm_* parameter from `search` (a page's
 * location.search) added. Parameters already on `href`, such as `product`,
 * are kept and never overwritten.
 */
export function withAttribution(href: string, search: string): string {
  const incoming = new URLSearchParams(search);
  const url = new URL(href);
  let changed = false;
  for (const [key, value] of incoming) {
    if (CARRIED.test(key) && value && !url.searchParams.has(key)) {
      url.searchParams.set(key, value.slice(0, 200));
      changed = true;
    }
  }
  return changed ? url.toString() : href;
}
