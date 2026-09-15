// Simple in-memory fixed-window limiter. Good enough for a single-instance
// or low-traffic deployment; it resets on cold start and doesn't share state
// across serverless instances. For a production Vercel deployment expecting
// real traffic, swap this for Upstash Redis (needs an Upstash account/token
// this build doesn't have) — the call site in the route handler is the only
// place that would need to change.
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;

const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_REQUESTS_PER_WINDOW;
}
