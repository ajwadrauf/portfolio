import { cookies } from "next/headers";
import { RECRUITER_COOKIE, verifyRecruiterSession } from "@/lib/recruiterAccess";

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
};

export async function GET() {
  const jar = await cookies();
  if (!verifyRecruiterSession(jar.get(RECRUITER_COOKIE)?.value)) {
    return new Response(null, { status: 404, headers });
  }

  const graph = process.env.RECRUITER_COMFY_GRAPH;
  if (!graph) return new Response(null, { status: 404, headers });
  return new Response(graph, {
    headers: { ...headers, "Content-Type": "application/json; charset=utf-8", "Content-Disposition": 'attachment; filename="persopot-chalk-oxblood-comfy-api.json"' },
  });
}
