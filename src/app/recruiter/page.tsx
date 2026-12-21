import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { z } from "zod";
import { isInterviewItem, interviewHref } from "@/lib/recruiterCases";
import { readRecruiterInterview } from "@/lib/recruiterInterview";
import Interview from "./Interview";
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
  searchParams: Promise<{ status?: string | string[]; open?: string | string[] }>;
}) {
  const jar = await cookies();
  const session = jar.get(RECRUITER_COOKIE)?.value;
  const hasAccess = verifyRecruiterSession(session);
  const { status, open } = await searchParams;
  const destination = isInterviewItem(open) ? interviewHref(open) : undefined;
  const materials = hasAccess ? await readRecruiterInterview(session) : null;
  const labels = readLabels();
  const initialError = typeof status === "string" ? status : "";
  const Showcase = hasAccess ? (await import("@/components/recruiter/RecruiterShowcase")).RecruiterShowcase : null;

  return (
    <div className="ar-recruiter-page">
      <a className="ar-recruiter-skip" href="#recruiter-main">Skip to content</a>
      <header className="ar-recruiter-header">
        <div className={"ar-recruiter-wrap" + (materials ? " ar-interview-nav" : "")}>
          <Link href="/" prefetch={false} className="ar-recruiter-name">ajwad rauf.</Link>
          {materials && <a className="ar-recruiter-back" href="#selected-work">Selected work ↓</a>}
          <Link href="/" prefetch={false} className="ar-recruiter-back">← Portfolio</Link>
        </div>
      </header>
      {Showcase ? (
        <Showcase
          {...labels}
          interview={materials && (
            <Interview
              employer={labels.employer}
              role={labels.role}
              question={materials.question}
              cover={materials.cover}
              artifactTitle={materials.artifactTitle}
            />
          )}
          workplace={readWorkplace()}
          imageAvailable={Boolean(process.env.RECRUITER_SOCIAL_FRAME)}
          graphAvailable={Boolean(process.env.RECRUITER_COMFY_GRAPH)}
        />
      ) : (
        <main id="recruiter-main" className="ar-recruiter-wrap ar-recruiter-locked">
          <h1>Have a recruiter code?</h1>
          <p>Use the code Ajwad shared to open your role-specific walkthrough.</p>
          <RecruiterCodeForm initialError={initialError} returnTo={destination} />
        </main>
      )}
    </div>
  );
}
