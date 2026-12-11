"use client";

import { useState } from "react";
import styles from "./badgeforge-case.module.css";
import base from "./recruiter-full-cases.module.css";

const handoffs = [
  { name: "New brief", recipient: "Submitter and production team", subject: "Brief received · Badge build due Thursday", detail: "Confirm the request, repeat the build due date, and link to the brief." },
  { name: "Build submitted", recipient: "Submitters and reviewers", subject: "Badge build ready for review", detail: "Send the build to reviewers with a link to the badge they need to check." },
  { name: "Review decision", recipient: "Submitter and QA team", subject: "Badge approved · Campaign tracking is next", detail: "Send the decision and comments to the submitter. Approval prompts QA to add tracking links." },
  { name: "Files ready", recipient: "Team preparing the files", subject: "Tracked links added · HTML and CSV ready", detail: "Confirm the final files are available and point the team to the file viewer." },
  { name: "Weekday follow-up", recipient: "Reviewers and people with open work", subject: "Daily digest · Builds, reviews and tracking", detail: "Summarize open work and remind the relevant people about due builds, missing tracking or changes they still owe." },
] as const;

const stack = [
  { tool: "Next.js + TypeScript", purpose: "The portal, review screens and server routes." },
  { tool: "Firebase Auth + Microsoft Entra ID", purpose: "Company sign-in for the original hosted app." },
  { tool: "Firestore + Cloud Storage", purpose: "Submission records, artwork and generated files." },
  { tool: "SendGrid + Nodemailer", purpose: "Transactional email over SMTP, including weekday reminders." },
  { tool: "Gemini + Genkit", purpose: "Subject-line checks and suggested revisions." },
  { tool: "HTML, CSV + AMPscript", purpose: "Email assets, tracked links and developer handoff." },
] as const;

const questions = [
  { prompt: "What’s waiting for my review?", result: "Weekend favourites is in review. Compare the English and French offer copy before recording your decision." },
  { prompt: "What’s blocking Friday’s send?", result: "The bilingual badge has been approved. Campaign tracking is still open, so the final HTML and CSV are pending." },
] as const;

export function BadgeForgeSystems() {
  const [notification, setNotification] = useState(0);
  const [question, setQuestion] = useState(0);
  const handoff = handoffs[notification];
  const chat = questions[question];

  return (
    <>
      <section className={styles.systemSection} id="badgeforge-notifications" aria-labelledby="badge-notifications-title">
        <header className={styles.systemHeading}>
          <p className={styles.systemTag}>Built into BadgeForge</p>
          <h2 id="badge-notifications-title">How work changes hands</h2>
          <p>I built SendGrid notifications around the stages of a campaign. Each email tells the right people what changed and gives them a way back to the work.</p>
        </header>
        <div className={styles.systemPanel}>
          <div className={base.controls} role="group" aria-label="Notification triggers">
            {handoffs.map(({ name }, i) => <button type="button" key={name} aria-pressed={notification === i} onClick={() => setNotification(i)}>{name}</button>)}
          </div>
          <div className={styles.notificationSample} aria-live="polite">
            <div><span>Example notification</span><b>{handoff.subject}</b></div>
            <div><span>Who gets it</span><b>{handoff.recipient}</b></div>
            <p>{handoff.detail}</p>
          </div>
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
        <div className={styles.systemPanel}>
          <div className={base.controls} role="group" aria-label="Example ChatGPT questions">
            {questions.map(({ prompt }, i) => <button type="button" key={prompt} aria-pressed={question === i} onClick={() => setQuestion(i)}>{prompt}</button>)}
          </div>
          <div className={styles.chatExample} aria-live="polite">
            <b>Example answer · Fictional campaign</b>
            <p>{chat.result}</p>
          </div>
        </div>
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
