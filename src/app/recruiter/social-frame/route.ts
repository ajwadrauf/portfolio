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

  const image = process.env.RECRUITER_SOCIAL_FRAME;
  if (!image) return new Response(null, { status: 404, headers });
  return new Response(new Uint8Array(Buffer.from(image, "base64")), {
    headers: { ...headers, "Content-Type": "image/jpeg" },
  });
}
