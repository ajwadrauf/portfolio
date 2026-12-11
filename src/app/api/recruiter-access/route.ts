import { NextResponse } from "next/server";
import { recruiterReturnPath } from "@/lib/recruiterCases";
import {
  RECRUITER_COOKIE,
  RECRUITER_SESSION_SECONDS,
  createRecruiterSession,
  verifyRecruiterCode,
} from "@/lib/recruiterAccess";

const attempts = new Map<string, { count: number; until: number }>();
const windowMs = 10 * 60 * 1000;

function allowAttempt(request: Request) {
  const now = Date.now();
  const ip = request.headers.get("x-vercel-forwarded-for") ?? "local";
  const attempt = attempts.get(ip);
  if (attempt && attempt.until > now) {
    attempt.count += 1;
    return attempt.count <= 10;
  }
  // Vercel may reuse this instance. Bound the local map and expire old entries.
  if (attempts.size >= 2048) {
    for (const [key, record] of attempts) {
      if (record.until <= now) attempts.delete(key);
    }
    if (attempts.size >= 2048) return false;
  }
  attempts.set(ip, { count: 1, until: now + windowMs });
  return true;
}

function response(request: Request, status: number, error?: string, returnTo = "/recruiter") {
  const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };
  if (request.headers.get("accept")?.includes("application/json")) {
    return NextResponse.json(error ? { error } : { ok: true }, { status, headers });
  }
  return new NextResponse(null, {
    status: 303,
    headers: { ...headers, Location: error ? returnTo + "?status=" + encodeURIComponent(error) : returnTo },
  });
}

export async function POST(request: Request) {
  const requestSite = request.headers.get("sec-fetch-site");
  if (requestSite === "cross-site" || requestSite === "same-site") {
    return response(request, 403, "invalid");
  }
  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return response(request, 400, "invalid");
  }
  if (Number(request.headers.get("content-length")) > 1024) return response(request, 413, "invalid");
  if (!allowAttempt(request)) return response(request, 429, "wait");

  const body = await request.text().catch(() => "");
  const form = new URLSearchParams(body);
  const code = form.get("code")?.trim() ?? "";
  const returnTo = recruiterReturnPath(form.get("returnTo"));
  if (body.length > 1024 || !/^[a-zA-Z0-9-]{1,48}$/.test(code) || !verifyRecruiterCode(code)) {
    return response(request, 401, "invalid", returnTo);
  }
  const session = createRecruiterSession();
  if (!session) return response(request, 503, "unavailable", returnTo);

  const unlocked = response(request, 200, undefined, returnTo);
  unlocked.cookies.set(RECRUITER_COOKIE, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/recruiter",
    maxAge: RECRUITER_SESSION_SECONDS,
  });
  return unlocked;
}
