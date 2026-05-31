/**
 * In-memory store mapping a short-lived token to a fully-extracted checklist.
 *
 * Tokens expire after 30 minutes. The checklist is not sent to the client
 * until the lead is captured and the token is exchanged via /api/rfp/checklist.
 *
 * LIMITATION: Per-process only. On Vercel serverless, concurrent cold starts
 * will not share state. Acceptable at current scale; upgrade to Upstash KV
 * if cold-start misses become a problem.
 */

import { RFPChecklist } from "./schema";
import { randomBytes } from "crypto";

interface StoredSession {
  checklist: RFPChecklist;
  expiresAt: number;
  leadCaptured: boolean;
}

const TTL_MS = 30 * 60 * 1_000; // 30 minutes
const store = new Map<string, StoredSession>();

/** Generate a URL-safe token and store the checklist. Returns the token. */
export function storeChecklist(checklist: RFPChecklist): string {
  const token = randomBytes(24).toString("hex");
  store.set(token, {
    checklist,
    expiresAt: Date.now() + TTL_MS,
    leadCaptured: false,
  });
  return token;
}

/** Mark a token as having a captured lead. Called after /api/rfp/leads succeeds. */
export function markLeadCaptured(token: string): boolean {
  const session = store.get(token);
  if (!session || Date.now() > session.expiresAt) return false;
  session.leadCaptured = true;
  return true;
}

/**
 * Retrieve the checklist only if the lead has been captured.
 * Returns null if token is missing, expired, or lead not yet captured.
 */
export function getChecklist(token: string): RFPChecklist | null {
  const session = store.get(token);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    store.delete(token);
    return null;
  }
  if (!session.leadCaptured) return null;
  return session.checklist;
}

function evictExpired(): void {
  const now = Date.now();
  store.forEach((value, key) => {
    if (now > value.expiresAt) store.delete(key);
  });
}

let writeCount = 0;
const _originalSet = store.set.bind(store);
// Patch the store's set method for eviction (Map subclassing not available in all targets)
// biome-ignore: intentional any cast for map method patch
(store as unknown as { set: (k: string, v: StoredSession) => void }).set = (key: string, value: StoredSession) => {
  writeCount++;
  if (writeCount % 100 === 0) evictExpired();
  return _originalSet(key, value);
};
