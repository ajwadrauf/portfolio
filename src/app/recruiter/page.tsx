import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { z } from "zod";
import type { WorkplaceContent } from "@/components/recruiter/RecruiterPortfolioChapters";
import { RecruiterCodeForm } from "@/components/recruiter/RecruiterAccess";
import { RECRUITER_COOKIE, verifyRecruiterSession } from "@/lib/recruiterAccess";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Recruiter walkthrough · Ajwad Rauf",
  description: "A role-specific portfolio walkthrough with recruiter access.",
  robots: { index: false, follow: false, nocache: true },
};

const workplaceSchema = z.object({
  title: z.string(),
  awards: z.array(z.object({ name: z.string(), distinction: z.string(), tone: z.enum(["gold", "silver"]) })),
  examples: z.array(z.object({ title: z.string(), detail: z.string() })),
});

function readWorkplace(): WorkplaceContent {
  const fallback = { title: "AI at work", awards: [], examples: [] };
  try {
    const parsed = workplaceSchema.safeParse(JSON.parse(process.env.RECRUITER_WORKPLACE ?? "{}"));
    return parsed.success ? parsed.data : fallback;
  } catch {
    return fallback;
  }
}

function readLabels() {
  try {
    const old = JSON.parse(process.env.RECRUITER_WALKTHROUGH ?? "{}");
    const labels = JSON.parse(process.env.RECRUITER_PRESENTATION_META ?? "{}");
    return {
      employer: typeof old.employer === "string" ? old.employer : "Portfolio walkthrough",
      role: typeof old.role === "string" ? old.role : "Marketing AI",
      projectName: typeof labels.projectName === "string" ? labels.projectName : "Campaign workflow",
      result: typeof labels.result === "string" ? labels.result : "to prepare selected late requests.",
    };
  } catch {
    return { employer: "Portfolio walkthrough", role: "Marketing AI", projectName: "Campaign workflow", result: "to prepare selected late requests." };
  }
}

export default async function RecruiterPage({ searchParams }: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const jar = await cookies();
  const hasAccess = verifyRecruiterSession(jar.get(RECRUITER_COOKIE)?.value);
  const { status } = await searchParams;
  const initialError = typeof status === "string" ? status : "";
  const Showcase = hasAccess ? (await import("@/components/recruiter/RecruiterShowcase")).RecruiterShowcase : null;

  return (
    <div className="ar-recruiter-page">
      <a className="ar-recruiter-skip" href="#recruiter-main">Skip to content</a>
      <header className="ar-recruiter-header">
        <div className="ar-recruiter-wrap">
          <Link href="/" prefetch={false} className="ar-recruiter-name">ajwad rauf.</Link>
          <Link href="/" prefetch={false} className="ar-recruiter-back">← Portfolio</Link>
        </div>
      </header>
      {Showcase ? (
        <Showcase
          {...readLabels()}
          workplace={readWorkplace()}
          imageAvailable={Boolean(process.env.RECRUITER_SOCIAL_FRAME)}
          graphAvailable={Boolean(process.env.RECRUITER_COMFY_GRAPH)}
        />
      ) : (
        <main id="recruiter-main" className="ar-recruiter-wrap ar-recruiter-locked">
          <h1>Have a recruiter code?</h1>
          <p>Use the code Ajwad shared to open your role-specific walkthrough.</p>
          <RecruiterCodeForm initialError={initialError} />
        </main>
      )}
    </div>
  );
}
