import { createHash } from "node:crypto";
import { ALLOWED_FILE_TYPES, MAX_FILE_BYTES, MAX_FILE_LABEL } from "@/lib/validation";

/** Privacy-conscious: store only a salted hash of the IP, never the address itself. */
export function hashIp(ip: string | null) {
  if (!ip) return null;
  return createHash("sha256")
    .update(`${process.env.IP_HASH_SALT || "eliano-default-salt"}:${ip}`)
    .digest("hex");
}

export function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || null;
}

/** Simple in-memory sliding-window rate limiter (per server instance). */
const buckets = new Map<string, number[]>();
export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const hits = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return false;
  }
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) buckets.clear();
  return true;
}

/**
 * Spam checks: honeypot must be empty and the form must have been open
 * for at least 3 seconds (bots usually submit instantly).
 */
export function spamCheck(honeypot: unknown, startedAt: unknown) {
  if (typeof honeypot === "string" && honeypot.trim() !== "") return "Submission rejected.";
  const started = Number(startedAt);
  if (!Number.isFinite(started) || Date.now() - started < 3000)
    return "That was quick! Please take a moment to review your message and submit again.";
  return null;
}

export async function readFile(file: FormDataEntryValue | null) {
  if (!file || typeof file === "string" || file.size === 0) return { ok: true as const, file: null };
  if (file.size > MAX_FILE_BYTES) return { ok: false as const, error: `Attachments must be ${MAX_FILE_LABEL} or smaller.` };
  if (!ALLOWED_FILE_TYPES.includes(file.type))
    return { ok: false as const, error: "Unsupported file type. Use PDF, DOC(X), PNG, JPG or TXT." };
  const data = Buffer.from(await file.arrayBuffer());
  return { ok: true as const, file: { name: file.name.slice(0, 200), type: file.type, size: file.size, data } };
}
