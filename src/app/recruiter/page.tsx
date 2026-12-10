import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { z } from "zod";
import { RecruiterCodeForm } from "@/components/recruiter/RecruiterAccess";
import { RECRUITER_COOKIE, verifyRecruiterSession } from "@/lib/recruiterAccess";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Recruiter walkthrough · Ajwad Rauf",
  description: "A role-specific portfolio walkthrough with recruiter access.",
  robots: { index: false, follow: false, nocache: true },
};

const chapterSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  nav: z.string(),
  category: z.string(),
  title: z.string(),
  intro: z.string(),
  points: z.array(z.object({ title: z.string(), body: z.string() })),
  process: z.array(z.string()).optional(),
  links: z.array(z.object({
    label: z.string(),
    href: z.string().regex(/^(?:\/[a-zA-Z0-9][a-zA-Z0-9/#_-]*|https:\/\/(?:www\.)?persopot\.com\/)$/),
  })).optional(),
  example: z.object({
    title: z.string(),
    context: z.string(),
    columns: z.array(z.string()),
    rows: z.array(z.array(z.string())),
  }).optional(),
});

const walkthroughSchema = z.object({
  employer: z.string(),
  role: z.string(),
  title: z.string(),
  intro: z.string(),
  chapters: z.array(chapterSchema).min(1),
});

function readWalkthrough() {
  const value = process.env.RECRUITER_WALKTHROUGH;
  if (!value) return null;
  try {
    const parsed = walkthroughSchema.safeParse(JSON.parse(value));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export default async function RecruiterPage({ searchParams }: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const jar = await cookies();
  const hasAccess = verifyRecruiterSession(jar.get(RECRUITER_COOKIE)?.value);
  const walkthrough = hasAccess ? readWalkthrough() : null;
  const { status } = await searchParams;
  const initialError = typeof status === "string" ? status : "";

  return (
    <div className="ar-recruiter-page">
      <a className="ar-recruiter-skip" href="#recruiter-main">Skip to content</a>
      <header className="ar-recruiter-header">
        <div className="ar-recruiter-wrap">
          <Link href="/" prefetch={false} className="ar-recruiter-name">ajwad rauf.</Link>
          <Link href="/" prefetch={false} className="ar-recruiter-back">← Portfolio</Link>
        </div>
      </header>
      {!walkthrough ? (
        <main id="recruiter-main" className="ar-recruiter-wrap ar-recruiter-locked">
          <h1>{hasAccess ? "Walkthrough unavailable" : "Have a recruiter code?"}</h1>
          <p>{hasAccess
            ? "The page is temporarily unavailable. Please try again shortly."
            : "Use the code Ajwad shared to open your role-specific walkthrough."}</p>
          {!hasAccess && <RecruiterCodeForm initialError={initialError} />}
        </main>
      ) : (
        <main id="recruiter-main">
          <div className="ar-recruiter-hero">
            <div className="ar-recruiter-wrap">
              <p className="ar-recruiter-kicker">{walkthrough.employer} · {walkthrough.role}</p>
              <h1>{walkthrough.title}</h1>
              <p className="ar-recruiter-intro">{walkthrough.intro}</p>
            </div>
          </div>
          <div className="ar-recruiter-wrap ar-recruiter-reading">
            <nav aria-label="Walkthrough sections" className="ar-recruiter-index">
              {walkthrough.chapters.map(chapter => (
                <a key={chapter.id} href={"#" + chapter.id}>{chapter.nav}</a>
              ))}
            </nav>
            <div className="ar-recruiter-stories">
              {walkthrough.chapters.map(chapter => (
                <section key={chapter.id} id={chapter.id} className="ar-recruiter-story" aria-labelledby={chapter.id + "-heading"}>
                  <p className="ar-recruiter-kicker">{chapter.category}</p>
                  <h2 id={chapter.id + "-heading"}>{chapter.title}</h2>
                  <p className="ar-recruiter-story-intro">{chapter.intro}</p>
                  {chapter.process && (
                    <ol className="ar-recruiter-process" aria-label="Workflow stages">
                      {chapter.process.map(step => <li key={step}>{step}</li>)}
                    </ol>
                  )}
                  <dl className="ar-recruiter-points">
                    {chapter.points.map(point => (
                      <div key={point.title}>
                        <dt>{point.title}</dt>
                        <dd>{point.body}</dd>
                      </div>
                    ))}
                  </dl>
                  {chapter.example && (
                    <details className="ar-recruiter-example">
                      <summary>{chapter.example.title}</summary>
                      <p>{chapter.example.context}</p>
                      <div className="ar-recruiter-table">
                        <table>
                          <thead>
                            <tr>{chapter.example.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr>
                          </thead>
                          <tbody>
                            {chapter.example.rows.map(row => (
                              <tr key={row[0]}>
                                <th scope="row">{row[0]}</th>
                                {row.slice(1).map((cell, index) => <td key={chapter.example?.columns[index + 1]}>{cell}</td>)}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </details>
                  )}
                  {chapter.links && (
                    <div className="ar-recruiter-links">
                      {chapter.links.map(link => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
                      ))}
                    </div>
                  )}
                </section>
              ))}
              <footer className="ar-recruiter-end">
                <a href="mailto:hello@ajwadrauf.com">hello@ajwadrauf.com</a>
                <a href="#recruiter-main">Back to top ↑</a>
              </footer>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
