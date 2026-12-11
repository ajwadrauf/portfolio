"use client";

import { useState } from "react";
import { sources } from "./RecruiterSalesCase";
import styles from "./weekly-sales-report.module.css";

const sectionLinks = [
  ["weekly-update", "Weekly update"],
  ["weekly-insights", "Insights"],
  ["weekly-teams", "Team breakdown"],
  ["weekly-memo", "Stakeholder memo"],
] as const;

const recommendations = [
  ["Start", "Check what drove the offer lift before extending the promotion."],
  ["Stop", "Hold the paid media screenshot until its reporting dates are confirmed."],
  ["Continue", "Track sales and redemptions together over the next reporting period."],
] as const;

const memo = [
  "Sales were up 4% and offer redemptions were up 12% compared with the previous week. Both sources cover the same reporting period.",
  "The two results moved together. Check how much of the sales lift came from the offer before expanding it.",
  "Confirm the date range for the paid media screenshot and follow up on the missing store update before sharing the final readout.",
];

const statusLabels = { Use: "Confirmed", Hold: "Hold for review", Missing: "Missing" } as const;

function SourceStatus({ status }: { status: keyof typeof statusLabels }) {
  return <span className={styles.sourceStatus} data-status={status}>{statusLabels[status]}</span>;
}

export function WeeklySalesReport() {
  const [selected, setSelected] = useState(0);
  const [copyStatus, setCopyStatus] = useState("");
  const source = sources[selected];
  const confirmed = sources.filter(item => item.status === "Use").length;
  const openChecks = sources.length - confirmed;
  const metrics = [
    { title: "Sales", value: "+4%", note: "Sales export" },
    { title: "Offer redemptions", value: "+12%", note: "Loyalty recap" },
    { title: "Confirmed sources", value: confirmed + " / " + sources.length, note: "Same reporting period" },
    { title: "Open checks", value: openChecks, note: "Paid media and store operations" },
  ];

  async function copyMemo() {
    try {
      await navigator.clipboard.writeText(["Weekly sales update · Fictional example", ...memo].join("\n\n"));
      setCopyStatus("Memo copied.");
    } catch {
      setCopyStatus("Select the memo text to copy it.");
    }
  }

  return (
    <main id="recruiter-main" className={styles.report}>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.identity}>
            <h1>Weekly Sales Update Assistant</h1>
            <span>AI Hackathon · 2nd place</span>
          </div>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.sample}>Original report layout · Fictional reporting week</p>
              <p className={styles.headline}>Sales rose. Find out what drove the lift.</p>
              <p className={styles.intro}>We built a ChatGPT plugin to turn updates from 10+ marketing teams into one HTML report that leadership could review and share.</p>
            </div>
            <aside className={styles.intake} aria-labelledby="weekly-intake">
              <h2 id="weekly-intake">Sources at a glance</h2>
              <ul>
                {sources.map(item => <li key={item.name}><span>{item.name}</span><SourceStatus status={item.status} /></li>)}
              </ul>
            </aside>
          </div>
        </div>
      </header>

      <div className={styles.wrap}>
        <div className={styles.reportBar}>
          <nav aria-label="Weekly report sections">
            {sectionLinks.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}
          </nav>
          <button type="button" onClick={() => window.print()}>Print or save as PDF</button>
        </div>

        <section id="weekly-update" className={styles.section} aria-labelledby="weekly-update-title">
          <h2 id="weekly-update-title">Weekly sales update</h2>
          <div className={styles.canvas}>
            <div className={styles.reportBand}>
              <h3 className={styles.bandLabel}>Measures</h3>
              <dl className={styles.metricRow}>
                {metrics.map(item => (
                  <div key={item.title}>
                    <dt>{item.title}</dt>
                    <dd>{item.value}<span>{item.note}</span></dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className={styles.reportBand}>
              <h3 className={styles.bandLabel}>Coverage</h3>
              <ul className={styles.coverage}>
                {sources.map(item => (
                  <li key={item.name}>
                    <b>{item.name}</b><SourceStatus status={item.status} />
                    <p>{item.sample}</p><p>{item.review}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.reportBand}>
              <h3 className={styles.bandLabel}>Outlook</h3>
              <div className={styles.outlook}>
                {recommendations.map(([title, description]) => (
                  <div key={title}><h4>{title}</h4><p>{description}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="weekly-insights" className={styles.section} aria-labelledby="weekly-insights-title">
          <h2 id="weekly-insights-title">What changed and why it matters</h2>
          <div className={styles.insights}>
            <article>
              <h3>Sales and redemptions moved together.</h3>
              <p>The two sources cover the same week. Check how much of the sales lift came from the offer before expanding it.</p>
              <p className={styles.citation}>Sources · Sales export and loyalty recap</p>
            </article>
            <article>
              <h3>Two inputs still need review.</h3>
              <p>The paid media screenshot has no dates and the store update is outstanding. Both need review before making a claim about what drove the result.</p>
              <p className={styles.citation}>Sources · Paid media screenshot and store submission status</p>
            </article>
          </div>
        </section>

        <section id="weekly-teams" className={styles.section} aria-labelledby="weekly-teams-title">
          <h2 id="weekly-teams-title">Weekly meeting content by area</h2>
          <div className={styles.teamPanel}>
            <div className={styles.teamRail} role="group" aria-label="Choose a source">
              {sources.map((item, index) => (
                <button key={item.name} type="button" aria-pressed={index === selected} aria-controls="weekly-team-evidence" onClick={() => setSelected(index)}>
                  {item.area}
                </button>
              ))}
            </div>
            <div id="weekly-team-evidence" className={styles.teamBody} aria-live="polite">
              <div className={styles.teamHeading}><h3>{source.name}</h3><SourceStatus status={source.status} /></div>
              <div className={styles.teamColumns}>
                <div><h4>Evidence provided</h4><p>{source.sample}</p><p>{source.review}.</p></div>
                <div><h4>What to do next</h4><p>{source.action}</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="weekly-memo" className={styles.section} aria-labelledby="weekly-memo-title">
          <h2 id="weekly-memo-title">Stakeholder memo</h2>
          <div className={styles.memo}>
            <h3>Weekly sales update</h3>
            {memo.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <div className={styles.memoActions}>
              <button type="button" onClick={copyMemo}>Copy stakeholder memo</button>
              <span role="status">{copyStatus}</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
