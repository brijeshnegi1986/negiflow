// A small fixed-window rate limiter for the form endpoints, kept in memory.
// On Vercel each function instance keeps its own counts, so this is a first
// line of defence against one client hammering a warm instance, not a global
// guarantee. The Vercel Firewall rule in scripts/firewall-rate-limit.sh is
// the durable layer (see README, "Deploying").

type Window = { count: number; resetAt: number };

const windows = new Map<string, Window>();
const MAX_TRACKED = 5000;

export type RateLimitResult = { ok: true } | { ok: false; retryAfterSeconds: number };

export function rateLimit(
  key: string,
  { limit, windowMs, now = Date.now() }: { limit: number; windowMs: number; now?: number },
): RateLimitResult {
  const current = windows.get(key);
  if (!current || current.resetAt <= now) {
    // Bound memory: drop expired entries before tracking a new key.
    if (windows.size >= MAX_TRACKED) {
      for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k);
      if (windows.size >= MAX_TRACKED) windows.clear();
    }
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }
  if (current.count >= limit) {
    return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) };
  }
  current.count += 1;
  return { ok: true };
}

/** Test helper: forget every count. */
export function resetRateLimits() {
  windows.clear();
}
