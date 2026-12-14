import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { RecruiterCodeForm } from "@/components/recruiter/RecruiterAccess";
import { RECRUITER_COOKIE, verifyRecruiterSession } from "@/lib/recruiterAccess";
import { isRecruiterCase, recruiterCaseHref } from "@/lib/recruiterCases";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Recruiter case study · Ajwad Rauf",
  description: "A private portfolio case study for recruiters.",
  robots: { index: false, follow: false, nocache: true },
};

export default async function RecruiterCasePage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const { slug } = await params;
  if (!isRecruiterCase(slug)) notFound();

  const chapter = { badgeforge: "campaign-production", "weekly-sales-update": "weekly-sales-update", "production-operations": "loblaw-operations" }[slug];
  const jar = await cookies();
  const hasAccess = verifyRecruiterSession(jar.get(RECRUITER_COOKIE)?.value);
  const { status } = await searchParams;
  const Study = hasAccess ? (await import("@/components/recruiter/RecruiterFullCases")).RecruiterFullCase : null;

  return (
    <div className="ar-recruiter-page">
      <a className="ar-recruiter-skip" href="#recruiter-main">Skip to content</a>
      <header className="ar-recruiter-header">
        <div className="ar-recruiter-wrap">
          <Link href="/" prefetch={false} className="ar-recruiter-name">ajwad rauf.</Link>
          <a href={"/recruiter#" + chapter} className="ar-recruiter-back">← Back to walkthrough</a>
        </div>
      </header>
      {Study ? <Study slug={slug} /> : (
        <main id="recruiter-main" className="ar-recruiter-wrap ar-recruiter-locked">
          <h1>Have a recruiter code?</h1>
          <p>Enter the code Ajwad shared to open this case study.</p>
          <RecruiterCodeForm returnTo={recruiterCaseHref(slug)} initialError={typeof status === "string" ? status : ""} />
        </main>
      )}
    </div>
  );
}
