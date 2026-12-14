"use client";

import { useState } from "react";
import base from "./recruiter-full-cases.module.css";
import styles from "./badgeforge-case.module.css";
import { BadgeForgeSystems } from "./BadgeForgeSystems";
import {
  badgeContrast, buildSampleEmail, demoLegal, isHttpsDestination, sampleBrief, sampleCopy, sampledDestinations, sampleImage,
  sampleLinkPlan, sampleSubject, suggestedSubject, trackedDestination, type BadgeType, type Language, type LocalCopy,
} from "./badgeforge-demo";

const stages = ["Campaign brief", "Badge build", "Subject lines", "Review submission", "Email plan"] as const;
type Stage = (typeof stages)[number];
type Review = "Pending review" | "Changes requested" | "Approved";
const languages = ["EN", "FR"] as const;

const outcomeSteps = [
  ["Brief once", "Campaign dates, offer details and the planned send stay together from the first request."],
  ["Review the assembled badge", "Reviewers can compare both languages, confirm the offer and check how the creative will actually render."],
  ["Hand off approved files", "Production receives email HTML and a link-plan CSV from the same approved record."],
] as const;

export function BadgeForgeWorkspace() {
  const [stage, setStage] = useState<Stage>("Campaign brief");
  const [brief, setBrief] = useState(sampleBrief);
  const [briefSaved, setBriefSaved] = useState(false);
  const [type, setType] = useState<BadgeType>("Promo");
  const [language, setLanguage] = useState<Language>("EN");
  const [copy, setCopy] = useState(sampleCopy);
  const [destinations, setDestinations] = useState(sampledDestinations);
  const [parentId, setParentId] = useState("");
  const [background, setBackground] = useState("#fff2df");
  const [foreground, setForeground] = useState("#33231a");
  const [ctaBackground, setCtaBackground] = useState("#e0ba75");
  const [subject, setSubject] = useState(sampleSubject);
  const [subjectChecked, setSubjectChecked] = useState(false);
  const [review, setReview] = useState<Review>("Pending review");
  const [note, setNote] = useState("");

  const current = copy[language];
  const contrast = badgeContrast(foreground, background);
  const ctaContrast = badgeContrast(foreground, ctaBackground);
  const datesReady = Boolean(brief.name.trim() && brief.launch && brief.end && brief.launch <= brief.end);
  const bilingualReady = languages.every(lang => [copy[lang].title, copy[lang].description, copy[lang].cta].every(value => value.trim()));
  const needsLegal = languages.filter(lang => (copy[lang].title + copy[lang].description).includes("*") && !copy[lang].legal.trim());
  const urlsReady = languages.every(lang => isHttpsDestination(destinations[lang]));
  const tracked = { EN: trackedDestination(destinations.EN, parentId, "EN"), FR: trackedDestination(destinations.FR, parentId, "FR") };
  const subjectMatches = Boolean(subject.trim()) && !/\b(sitewide|everything|storewide)\b/i.test(subject);
  const checks = [
    { label: "Campaign brief", passes: datesReady && briefSaved, issue: "Save a brief with valid campaign dates.", stage: "Campaign brief" },
    { label: "English and French copy", passes: bilingualReady, issue: "Complete title, description and CTA in both languages.", stage: "Badge build" },
    { label: "Offer legal text", passes: needsLegal.length === 0, issue: "Add the disclaimer for the asterisk in " + needsLegal.join(" and ") + ".", stage: "Badge build" },
    { label: "Text and CTA contrast", passes: contrast >= 4.5 && ctaContrast >= 4.5, issue: "Choose colours with a contrast ratio of at least 4.5:1.", stage: "Badge build" },
    { label: "Destination and campaign tracking", passes: urlsReady && Boolean(tracked.EN && tracked.FR), issue: "Confirm both HTTPS destinations and set the tracking ID.", stage: "Badge build" },
    { label: "Subject line", passes: subjectChecked && subjectMatches, issue: "Check wording against the brief.", stage: "Subject lines" },
  ] satisfies Array<{ label: string; passes: boolean; issue: string; stage: Stage }>;
  const canApprove = checks.every(check => check.passes);
  const ready = review === "Approved" && canApprove;

  const email = (lang: Language) => buildSampleEmail(copy[lang], lang, type, {
    background, foreground, ctaBackground, destination: tracked[lang] || destinations[lang], imageAlt: "Fictional raspberry chocolate carton",
  });

  function editBrief(field: keyof typeof sampleBrief, value: string) {
    setBrief(previous => ({ ...previous, [field]: value }));
    setBriefSaved(false);
    setReview("Pending review");
  }

  function editCopy(field: keyof LocalCopy, value: string) {
    setCopy(previous => ({ ...previous, [language]: { ...previous[language], [field]: value } }));
    setReview("Pending review");
  }

  function editSubject(value: string) {
    setSubject(value);
    setSubjectChecked(false);
    setReview("Pending review");
  }

  return (
    <main id="recruiter-main" className={base.badge}>
      <div className={styles.hero}>
        <div className={base.appWrap}>
          <p className={styles.kicker}>Campaign production · Interactive case study</p>
          <h1>BadgeForge</h1>
          <p>I built a workflow for briefing, bilingual review and delivery. This interactive reconstruction uses fictional data. My team adopted the local version.</p>
          <nav className={styles.heroLinks} aria-label="BadgeForge sections">
            <a href="#badgeforge-workspace">Try the workspace <span aria-hidden="true">↓</span></a>
            <a href="#badgeforge-notifications">Notifications &amp; tools <span aria-hidden="true">↓</span></a>
            <a href="#badgeforge-mcp">MCP roadmap <span aria-hidden="true">↓</span></a>
          </nav>
        </div>
      </div>
      <div className={base.appWrap}>
        <div className={styles.caseContext}>
          <article><h2>How it started</h2><p>Campaign details lived in spreadsheets, creative folders and email threads. Reviewers and developers had to reconcile changes at the end.</p></article>
          <article><h2>What I built</h2><p>The same record carries dates, bilingual copy, previews, links and review decisions from intake to delivery.</p></article>
          <article><h2>What changed</h2><p>Once inputs were ready, the team could build and check some late requests in about a day. Standard briefs still arrive about two weeks ahead.</p></article>
        </div>

        <section id="badgeforge-workspace" className={styles.workspace} aria-labelledby="badge-workspace-title">
          <header className={styles.workspaceTitle}>
            <div><h2 id="badge-workspace-title">Badge Management Portal</h2><p>Follow a sample from the first brief to the export.</p></div>
            <span>Fictional campaign data</span>
          </header>
          <div className={base.workbench}>
            <div className={base.appBar}><b>{brief.name || "Untitled sample"}</b><span aria-live="polite">{ready ? "Ready for dev" : review}</span></div>
            <div className={base.controls} role="group" aria-label="BadgeForge stages">
              {stages.map(name => <button type="button" key={name} aria-pressed={stage === name} onClick={() => setStage(name)}>{name}</button>)}
            </div>
            <div className={base.badgeGrid}>
              <div className={base.formPanel}>
                {stage === "Campaign brief" && (
                  <>
                    <h3>Submit a new brief</h3>
                    <p className={base.formIntro}>Capture the offer and dates before the build team assembles the badge.</p>
                    <label>Campaign name<input value={brief.name} onChange={event => editBrief("name", event.target.value)} /></label>
                    <label>Submitting team<input value={brief.team} readOnly /></label>
                    <div className={styles.fieldRow}>
                      <label>Campaign launch date<input type="date" value={brief.launch} onChange={event => editBrief("launch", event.target.value)} /></label>
                      <label>Campaign end date<input type="date" value={brief.end} onChange={event => editBrief("end", event.target.value)} /></label>
                    </div>
                    <label>Offer channel<select value={brief.channel} onChange={event => editBrief("channel", event.target.value)}><option>Online &amp; in store</option><option>Online only</option><option>In store only</option></select></label>
                    {!datesReady && <p className={styles.alert}>Enter a campaign name and a date range in order.</p>}
                    <button type="button" className={base.primaryButton} disabled={!datesReady} onClick={() => { setBriefSaved(true); setStage("Badge build"); }}>Save brief and continue</button>
                  </>
                )}

                {stage === "Badge build" && (
                  <>
                    <h3>Complete a badge build</h3>
                    <div className={styles.fieldRow}>
                      <label>Badge type<select value={type} onChange={event => { setType(event.target.value as BadgeType); setReview("Pending review"); }}><option>Promo</option><option>A</option><option>C</option></select></label>
                      <label>Parent ID (UTM)<input value={parentId} onChange={event => { setParentId(event.target.value); setReview("Pending review"); }} placeholder="weekend-edit" /></label>
                    </div>
                    <label>Title ({language})<input value={current.title} onChange={event => editCopy("title", event.target.value)} /></label>
                    <label>Description ({language})<textarea rows={2} value={current.description} onChange={event => editCopy("description", event.target.value)} /></label>
                    <label>CTA text ({language})<input value={current.cta} onChange={event => editCopy("cta", event.target.value)} /></label>
                    <label>CTA destination ({language})<input type="url" value={destinations[language]} onChange={event => { setDestinations(previous => ({ ...previous, [language]: event.target.value })); setReview("Pending review"); }} /></label>
                    <label>Legal text ({language})<textarea rows={2} value={current.legal} onChange={event => editCopy("legal", event.target.value)} /></label>
                    {needsLegal.includes(language) && (
                      <p className={styles.alert}>The asterisk needs a disclaimer. {language === "EN" && <button type="button" className={base.outlineButton} onClick={() => editCopy("legal", demoLegal)}>Use sample disclaimer</button>}</p>
                    )}
                    <details className={styles.colourDetails}>
                      <summary>Badge colours</summary>
                      <div className={styles.colours}>
                        <label>Text background<input type="color" value={background} onChange={event => { setBackground(event.target.value); setReview("Pending review"); }} /></label>
                        <label>Text colour<input type="color" value={foreground} onChange={event => { setForeground(event.target.value); setReview("Pending review"); }} /></label>
                        <label>CTA background<input type="color" value={ctaBackground} onChange={event => { setCtaBackground(event.target.value); setReview("Pending review"); }} /></label>
                      </div>
                    </details>
                    <button type="button" className={base.primaryButton} onClick={() => setStage("Subject lines")}>Continue to subject lines</button>
                  </>
                )}

                {stage === "Subject lines" && (
                  <>
                    <h3>Subject line review</h3>
                    <p className={base.formIntro}>Example AI feedback compares the subject line with the offer in the brief.</p>
                    <label>Subject line<input value={subject} onChange={event => editSubject(event.target.value)} /></label>
                    <div className={base.aiCheck} aria-live="polite">
                      <b>Offer consistency</b>
                      <p>{subjectMatches ? "The sample wording stays within the brief." : "The offer is for selected items. Sitewide wording would overstate it."}</p>
                      {!subjectMatches && <button type="button" className={base.outlineButton} onClick={() => { editSubject(suggestedSubject); setSubjectChecked(true); }}>Use suggested wording</button>}
                    </div>
                    <button type="button" className={base.primaryButton} disabled={!subjectMatches} onClick={() => { setSubjectChecked(true); setStage("Review submission"); }}>Confirm and open review</button>
                  </>
                )}

                {stage === "Review submission" && (
                  <>
                    <h3>Review submission</h3>
                    <ul className={styles.checklist}>
                      {checks.map(check => <li key={check.label}><div><b>{check.label}</b>{!check.passes && <span>{check.issue}</span>}</div>{check.passes ? <small>Pass</small> : <button type="button" className={base.outlineButton} onClick={() => setStage(check.stage)}>Open {check.stage.toLowerCase()}</button>}</li>)}
                    </ul>
                    <label>Reviewer note<textarea rows={2} value={note} onChange={event => setNote(event.target.value)} placeholder="Add a sample change request" /></label>
                    <div className={styles.reviewActions}>
                      <button type="button" className={base.outlineButton} disabled={!note.trim()} onClick={() => setReview("Changes requested")}>Request changes</button>
                      <button type="button" className={base.primaryButton} disabled={!canApprove} onClick={() => { setReview("Approved"); setStage("Email plan"); }}>Approve for handoff</button>
                    </div>
                  </>
                )}

                {stage === "Email plan" && (
                  <>
                    <h3>Email plan</h3>
                    <p className={base.formIntro}>Build the preview and link plan from the same reviewed badge.</p>
                    <ul className={styles.plan}>
                      <li><span>Send window</span><b>{brief.launch} to {brief.end}</b></li>
                      <li><span>Badge</span><b>{type === "Promo" ? "Promo" : "Type " + type}</b></li>
                      <li><span>Languages</span><b>EN and FR</b></li>
                      <li><span>Status</span><b>{ready ? "Ready for dev" : review}</b></li>
                    </ul>
                    {ready ? (
                      <div className={styles.downloads} aria-label="Sample export package">
                        {languages.map(lang => <a key={lang} href={"data:text/html;charset=utf-8," + encodeURIComponent(email(lang))} download={"badgeforge-sample-" + lang.toLowerCase() + ".html"}>Download {lang} HTML</a>)}
                        <a href={"data:text/csv;charset=utf-8," + encodeURIComponent(sampleLinkPlan(brief.name, tracked))} download="badgeforge-sample-link-plan.csv">Download link-plan CSV</a>
                      </div>
                    ) : <button type="button" className={base.outlineButton} onClick={() => setStage("Review submission")}>Open review</button>}
                  </>
                )}
              </div>

              <aside className={base.badgeSide} aria-label="Live badge preview">
                <div className={styles.previewHeading}><h3>Live preview</h3><div className={base.localeControls} role="group" aria-label="Badge language">
                  {languages.map(lang => <button type="button" aria-pressed={language === lang} key={lang} onClick={() => setLanguage(lang)}>{lang === "EN" ? "English" : "French"}</button>)}
                </div></div>
                <div className={styles.previewCard} lang={language.toLowerCase()} data-badge={type} style={{ background, color: foreground }}>
                  {type !== "C" && <img src={sampleImage} alt="Fictional raspberry chocolate carton" width={320} height={320} />}
                  <div>
                    <p>{type === "Promo" ? brief.channel : "Type " + type}</p>
                    <h4>{current.title || "Sample title"}</h4>
                    <p>{current.description}</p>
                    <b style={{ background: ctaBackground }}>{current.cta || "Sample button"}</b>
                  </div>
                  {current.legal && <small>{current.legal}</small>}
                </div>
                <details className={styles.previewDetail} open>
                  <summary>Accessibility check</summary>
                  <dl>
                    <div><dt>Text contrast</dt><dd>{contrast.toFixed(2)}:1 · {contrast >= 4.5 ? "Pass" : "Review"}</dd></div>
                    <div><dt>CTA contrast</dt><dd>{ctaContrast.toFixed(2)}:1 · {ctaContrast >= 4.5 ? "Pass" : "Review"}</dd></div>
                  </dl>
                </details>
                <details className={styles.previewDetail}>
                  <summary>View sample HTML</summary>
                  <pre>{email(language)}</pre>
                </details>
              </aside>
            </div>
          </div>
        </section>
        <BadgeForgeSystems />
        <section className={styles.after} aria-labelledby="badge-handoff-title">
          <h2 id="badge-handoff-title">What production gets</h2>
          <ol>{outcomeSteps.map(([title, detail]) => <li key={title}><b>{title}</b><p>{detail}</p></li>)}</ol>
        </section>
      </div>
    </main>
  );
}
