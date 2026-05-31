/**
 * Simple in-memory token-bucket rate limiter keyed by IP.
 * Per-process only. Acceptable at current scale; upgrade to Upstash Redis
 * if cross-instance enforcement becomes necessary.
 *
 * Config: 5 requests per 60-second window per IP.
 */

interface Bucket {
  tokens: number;
  lastRefill: number;
}

const CAPACITY = 5;
const REFILL_MS = 60_000;

const buckets = new Map<string, Bucket>();

function getBucket(ip: string): Bucket {
  const now = Date.now();
  let bucket = buckets.get(ip);
  if (!bucket) {
    bucket = { tokens: CAPACITY, lastRefill: now };
    buckets.set(ip, bucket);
  }
  const elapsed = now - bucket.lastRefill;
  if (elapsed >= REFILL_MS) {
    bucket.tokens = CAPACITY;
    bucket.lastRefill = now;
  }
  return bucket;
}

/** Returns true if the request is allowed (consumes one token). */
export function rateLimit(ip: string): boolean {
  const bucket = getBucket(ip);
  if (bucket.tokens > 0) {
    bucket.tokens -= 1;
    return true;
  }
  return false;
}
