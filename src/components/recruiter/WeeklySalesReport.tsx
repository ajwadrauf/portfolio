"use client";

import { useState } from "react";
import { sources } from "./RecruiterSalesCase";
import styles from "./recruiter-full-cases.module.css";

const views = ["One-page update", "Insights", "Team coverage", "Stakeholder memo"] as const;
const memo = "Weekly sales rose 4% from the previous week and offer redemptions rose 12%. The sales export and loyalty recap cover the same period. Validate the offer’s contribution before expanding it. Paid media dates and the store update are still open.";

export function WeeklySalesReport() {
  const [view, setView] = useState<(typeof views)[number]>("One-page update");
  return (
    <main id="recruiter-main" className={styles.weekly}>
      <div className={styles.reportHero}>
        <div className={styles.reportWrap}>
          <div className={styles.heroMeta}><span>AI Hackathon · 2nd Place</span><span>Fictional example · One reporting week</span></div>
          <div className={styles.reportTitle}>
            <div><h1>Weekly Sales Update Assistant</h1><p>We built a ChatGPT plugin to turn updates from 10+ marketing teams into one sales story for leadership.</p></div>
            <div className={styles.folio}><strong>Weekly sales update</strong><span>Sales · Loyalty · Paid media · Store operations</span></div>
          </div>
        </div>
      </div>
      <div className={styles.reportWrap}>
        <div className={styles.reportNav}>
          <div className={styles.controls} role="group" aria-label="Weekly report views">
            {views.map(name => <button key={name} type="button" aria-pressed={view === name} onClick={() => setView(name)}>{name}</button>)}
          </div>
          <button type="button" className={styles.outlineButton} onClick={() => window.print()}>Print view</button>
        </div>
        <div className={styles.reportBody} key={view} aria-label={view}>
          {view === "One-page update" && (
            <>
              <div className={styles.reportHeadline}>
                <p className={styles.eyebrow}>Weekly business headline</p>
                <h2>Sales rose. Find out what drove the lift.</h2>
                <p>Sales and offer redemptions increased in the same week. Validate the offer’s contribution before expanding it.</p>
              </div>
              <div className={styles.salesMetrics}>
                <div><span>Sales</span><strong>+4%</strong><small>vs. previous week · Sales export</small></div>
                <div><span>Offer redemptions</span><strong>+12%</strong><small>vs. previous week · Loyalty recap</small></div>
                <div data-tone="amber"><span>Open source checks</span><strong>2</strong><small>Paid media dates and store update</small></div>
              </div>
              <div className={styles.summaryColumns}>
                <div><h3>Continue</h3><p>Read sales and redemptions together over the next reporting period.</p></div>
                <div><h3>Investigate</h3><p>Separate the offer effect from regular weekly demand before expanding it.</p></div>
                <div><h3>Confirm</h3><p>Ask for the paid media date range and follow up on the store update.</p></div>
              </div>
            </>
          )}
          {view === "Insights" && (
            <div className={styles.evidenceCards}>
              <div><p className={styles.eyebrow}>Confirmed</p><h2>Sales and redemptions moved together.</h2><p>The sales export and loyalty recap cover the same period. Sales rose 4% and offer redemptions rose 12%.</p><strong>Next action</strong><p>Check the offer’s contribution with the sales team before expanding it.</p></div>
              <div><p className={styles.eyebrow}>Reporting gap</p><h2>The channel story is incomplete.</h2><p>The paid media screenshot doesn’t show a date range. The store update is still outstanding.</p><strong>Next action</strong><p>Confirm the reporting dates and store activity before including either in the weekly result.</p></div>
            </div>
          )}
          {view === "Team coverage" && (
            <>
              <h2>What each team provided.</h2>
              <ul className={styles.coverage}>
                {sources.map(source => (
                  <li key={source.name}>
                    <strong>{source.name}</strong><span>{source.sample}</span><span>{source.review}</span><span className={styles.status} data-status={source.status}>{source.status}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {view === "Stakeholder memo" && (
            <div className={styles.memo}><p className={styles.eyebrow}>Stakeholder memo</p><h2>Weekly sales update</h2><p>{memo}</p><b>Review, then share</b><p>The report owner checks the dates, figures and recommended actions with the teams that provided them.</p></div>
          )}
        </div>
        <div className={styles.caseFoot}><strong>How it works</strong><p>Teams upload reports, screenshots and notes. The assistant checks coverage, drafts a source-backed summary and produces a browser-ready HTML report for review.</p></div>
      </div>
    </main>
  );
}
