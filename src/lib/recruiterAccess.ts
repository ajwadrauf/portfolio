import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const RECRUITER_COOKIE = "ar_recruiter";
export const RECRUITER_SESSION_SECONDS = 8 * 60 * 60;

function settings() {
  const code = process.env.RECRUITER_ACCESS_CODE;
  const key = process.env.RECRUITER_SESSION_SECRET;
  return code && key && key.length >= 32 ? { code, key } : null;
}

function equal(a: Buffer, b: Buffer) {
  return a.length === b.length && timingSafeEqual(a, b);
}

export function verifyRecruiterCode(input: string) {
  const config = settings();
  if (!config) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return equal(digest(input), digest(config.code));
}

function signature(expires: string, config: NonNullable<ReturnType<typeof settings>>) {
  return createHmac("sha256", config.key)
    .update(JSON.stringify(["recruiter-v1", config.code, expires]))
    .digest();
}

export function createRecruiterSession(now = Date.now()) {
  const config = settings();
  if (!config) return null;
  const expires = String(Math.floor(now / 1000) + RECRUITER_SESSION_SECONDS);
  return expires + "." + signature(expires, config).toString("base64url");
}

export function verifyRecruiterSession(value: string | undefined, now = Date.now()) {
  const config = settings();
  if (!config || !value) return false;
  const match = /^(\d{10})\.([a-zA-Z0-9_-]{43})$/.exec(value);
  if (!match || Number(match[1]) <= Math.floor(now / 1000)) return false;
  return equal(Buffer.from(match[2], "base64url"), signature(match[1], config));
}
