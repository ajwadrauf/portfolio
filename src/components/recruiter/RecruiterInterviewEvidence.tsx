"use client";

import { useState } from "react";
import styles from "./recruiter-showcase.module.css";

export function ModelReleaseEvidence() {
  return (
    <div className={styles.releaseEvidence}>
      <p className={styles.label}>Production release</p>
      <h3>Changing the photo check</h3>
      <dl className={styles.releaseList}>
        <div><dt><b>6</b> fixed images</dt><dd>I ran both Gemini models on the same photos, including a face crop, layered clothing and a photo without a person.</dd></div>
        <div><dt><b>4</b> regression tests</dt><dd>I checked that saved analyses still worked and the other review routes accepted the same requests.</dd></div>
        <div><dt><b>9</b> live API paths</dt><dd>I staged the change, kept a rollback ready and checked these paths after release.</dd></div>
      </dl>
    </div>
  );
}

export function QACoaching() {
  const [stage, setStage] = useState(0);
  return (
    <div className={styles.splitProof}>
      <div className={styles.qaSample}>
        <p className={styles.label}>Link review · Illustrative example</p>
        <h3>“Shop the weekend edit”</h3>
        <div className={styles.urlRow}><span>Brief</span><code>/weekend</code></div>
        <div className={styles.urlRow}><span>Email</span><code>{stage === 0 ? "Link in HTML" : "/last-week"}</code></div>
        <p role="status">{[
          "The button text looks right. Where does it send the shopper?",
          "The link points to last week’s page. The tester checks the brief before deciding what to do.",
          "Sent back in this example. The tester will check the corrected link before sign-off.",
        ][stage]}</p>
        <button className={styles.fix} type="button" onClick={() => setStage((stage + 1) % 3)}>{["Inspect the link", "Request a correction", "Reset example"][stage]}</button>
      </div>
      <dl className={styles.coaching}>
        <div><dt>The tester’s expertise</dt><dd>They already knew which parts of an email needed a closer look. We started with their HTML and link checklist.</dd></div>
        <div><dt>My contribution</dt><dd>I helped turn those checks into reusable instructions for a ChatGPT Enterprise assistant.</dd></div>
        <div><dt>What changed</dt><dd>The tester now runs it independently. They investigate flags and make the final QA decision.</dd></div>
      </dl>
    </div>
  );
}

export function WorkDecisions() {
  return (
    <div className={styles.decisions}>
      <article>
        <p className={styles.label}>01 / Rollout</p>
        <h3>What could the team use now?</h3>
        <p>A hosted version of BadgeForge needed an owner for day-to-day support. I documented access, data handling and the support it would need.</p>
        <p><b>My call</b> I built the local version the team adopted. I kept the hosting decision separate.</p>
        <a href="#campaign-production">View BadgeForge ↑</a>
      </article>
      <article>
        <p className={styles.label}>02 / Migration</p>
        <h3>What could hold up launch?</h3>
        <p>During an email and SMS platform migration, teams depended on each other’s releases. I used Coda to map ownership, severity and dependencies.</p>
        <p><b>My call</b> I put blockers for critical journeys first and took phasing options to our directors.</p>
      </article>
      <article>
        <p className={styles.label}>03 / Vendor review</p>
        <h3>What needed a clearer answer?</h3>
        <p>I represented production in an AI vendor platform assessment. I reviewed the web app, API and connector separately.</p>
        <p><b>My call</b> I flagged where we needed written answers on asset retention, training use and rights to finished work.</p>
      </article>
    </div>
  );
}
