"use client";

import { useState } from "react";
import styles from "./badgeforge-case.module.css";
import { BadgeForgeChatPreview } from "./BadgeForgeChatPreview";

const handoffs = [
  { name: "New brief", recipient: "Submitter and production team", subject: "Brief received · Badge build due Thursday", detail: "We received your Weekend Favourites brief. Your badge build is due Thursday. You can open the brief in BadgeForge to check the offer and artwork." },
  { name: "Build submitted", recipient: "Submitters and reviewers", subject: "Badge build ready for review", detail: "Weekend Favourites is ready for review. Open the badge in BadgeForge and check the offer copy, artwork and call to action before recording your decision." },
  { name: "Review decision", recipient: "Submitter and QA team", subject: "Badge approved · Campaign tracking is next", detail: "The Weekend Favourites badge has been approved. QA can now add the campaign tracking links in BadgeForge." },
  { name: "Files ready", recipient: "Team preparing the files", subject: "Tracked links added · HTML and CSV ready", detail: "Tracking is in place for Weekend Favourites. Open the file viewer to download the final HTML and CSV for handoff." },
  { name: "Weekday follow-up", recipient: "Reviewers and people with open work", subject: "Daily digest · Builds, reviews and tracking", detail: "Two items need your attention today. Weekend Favourites is ready for review and Friday Pantry Picks still needs tracking links." },
] as const;

const stack = [
  { tool: "Next.js + TypeScript", purpose: "The portal, review screens and server routes." },
  { tool: "Firebase Auth + Microsoft Entra ID", purpose: "Company sign-in for the original hosted app." },
  { tool: "Firestore + Cloud Storage", purpose: "Submission records, artwork and generated files." },
  { tool: "SendGrid + Nodemailer", purpose: "Transactional email over SMTP, including weekday reminders." },
  { tool: "Gemini + Genkit", purpose: "Subject-line checks and suggested revisions." },
  { tool: "HTML, CSV + AMPscript", purpose: "Email assets, tracked links and developer handoff." },
] as const;

export function BadgeForgeSystems() {
  const [notification, setNotification] = useState(0);
  const handoff = handoffs[notification];

  return (
    <>
      <section className={styles.systemSection} id="badgeforge-notifications" aria-labelledby="badge-notifications-title">
        <header className={styles.systemHeading}>
          <p className={styles.systemTag}>Built into BadgeForge</p>
          <h2 id="badge-notifications-title">How work changes hands</h2>
          <p>I built SendGrid notifications around the stages of a campaign. Each email tells the right people what changed and gives them a way back to the work.</p>
        </header>
        <div className={styles.handoffPreview}>
          <div className={styles.handoffIndex} role="group" aria-label="Notification triggers">
            {handoffs.map(({ name }, index) => (
              <button type="button" key={name} aria-pressed={notification === index} onClick={() => setNotification(index)}>
                {name}<span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <article className={styles.notificationSample} aria-label="Example email" aria-live="polite">
            <header>
              <span>Sample email</span>
              <h3>{handoff.subject}</h3>
            </header>
            <dl>
              <div><dt>From</dt><dd>BadgeForge via SendGrid</dd></div>
              <div><dt>To</dt><dd>{handoff.recipient}</dd></div>
            </dl>
            <p>{handoff.detail}</p>
          </article>
        </div>
        <h3 className={styles.stackHeading}>Tools it works with</h3>
        <dl className={styles.systemStack}>
          {stack.map(({ tool, purpose }) => <div key={tool}><dt>{tool}</dt><dd>{purpose}</dd></div>)}
        </dl>
      </section>

      <section className={styles.systemSection} id="badgeforge-mcp" aria-labelledby="badge-mcp-title">
        <header className={styles.systemHeading}>
          <p className={styles.systemTag}>MCP roadmap · In the works</p>
          <h2 id="badge-mcp-title">Ask BadgeForge from ChatGPT</h2>
          <p>Give authorized teammates a way to check the status of their work in ChatGPT, using the same access they have in BadgeForge.</p>
        </header>
        <BadgeForgeChatPreview />
        <h3 className={styles.stackHeading}>How I would secure it</h3>
        <ol className={styles.securitySteps}>
          <li><b>Use company sign-in</b><p>Connect over HTTPS with OAuth 2.1 and PKCE. Verify each token’s signature, issuer, audience, expiry and scopes.</p></li>
          <li><b>Start with read-only tools</b><p>Use scoped BadgeForge APIs and check team and record permissions on every call. Return just the status and next action. Keep credentials on the server.</p></li>
          <li><b>Keep approvals with people</b><p>Log the caller, action and record. If write tools are added, confirm the exact change and apply the existing approval rules before it happens.</p></li>
        </ol>
      </section>
    </>
  );
}
