import type { NextRequest } from "next/server";
import { RECRUITER_COOKIE, verifyRecruiterSession } from "@/lib/recruiterAccess";
import { isInterviewItem } from "@/lib/recruiterCases";
import { readRecruiterInterview } from "@/lib/recruiterInterview";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const privacy = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  Vary: "Cookie",
};

export async function GET(request: NextRequest, { params }: { params: Promise<{ item: string }> }) {
  const { item } = await params;
  if (!isInterviewItem(item)) return new Response(null, { status: 404, headers: privacy });

  const session = request.cookies.get(RECRUITER_COOKIE)?.value;
  if (!verifyRecruiterSession(session)) {
    const query = new URLSearchParams({ open: item });
    const status = request.nextUrl.searchParams.get("status");
    if (status && ["invalid", "unavailable", "wait"].includes(status)) query.set("status", status);
    return new Response(null, {
      status: 303, headers: { ...privacy, Location: "/recruiter?" + query },
    });
  }
  const materials = await readRecruiterInterview(session);
  if (!materials) return new Response(null, { status: 404, headers: privacy });

  return new Response(materials[item], {
    headers: {
      ...privacy,
      "Content-Type": "text/html; charset=utf-8",
      // Self-contained HTML, inline styles, embedded fonts and a srcdoc worksheet.
      "Content-Security-Policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data:; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; connect-src 'none'",
    },
  });
}
