import "server-only";
import { createDecipheriv } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { brotliDecompressSync } from "node:zlib";
import { z } from "zod";
import { verifyRecruiterSession } from "./recruiterAccess";

const interview = z.object({
  employer: z.string(),
  question: z.string(),
  artifactTitle: z.string(),
  cover: z.string().startsWith("data:image/svg+xml;base64,"),
  slides: z.string().startsWith("<!doctype html>"),
  artifact: z.string().startsWith("<!doctype html>"),
}).strict();

// The public repository contains only sealed audience materials. Both HTML
// documents are served by the gated handler, never as static files or client props.
export async function readRecruiterInterview(session: string | undefined) {
  const secret = process.env.RECRUITER_INTERVIEW_KEY;
  if (!secret || !verifyRecruiterSession(session)) return null;
  try {
    const bytes = await readFile(join(process.cwd(), "private", "recruiter-interview.bin"));
    // AES-256-GCM. Layout: 12 byte nonce, authenticated Brotli payload, 16 byte tag.
    const decipher = createDecipheriv("aes-256-gcm", Buffer.from(secret, "base64"), bytes.subarray(0, 12));
    decipher.setAuthTag(bytes.subarray(-16));
    const compressed = Buffer.concat([decipher.update(bytes.subarray(12, -16)), decipher.final()]);
    const data = interview.parse(JSON.parse(brotliDecompressSync(compressed).toString("utf8")));
    const employer = JSON.parse(process.env.RECRUITER_WALKTHROUGH ?? "{}").employer;
    return data.employer === employer ? data : null;
  } catch {
    console.error("Recruiter interview materials unavailable");
    return null;
  }
}
