"use client";

import { useState } from "react";
import styles from "./recruiter-showcase.module.css";
import { recruiterCaseHref } from "@/lib/recruiterCases";

export const weeklySalesCaseId = "weekly-sales-update";

const views = ["Source inputs", "Evidence check", "Leadership readout"] as const;

export const sources = [
  { area: "Sales", name: "Sales export", sample: "Sales +4% vs. previous week", review: "Reporting period confirmed", status: "Use", action: "Check the offer’s contribution with the sales team before expanding it." },
  { area: "Loyalty", name: "Loyalty recap", sample: "Offer redemptions +12% vs. previous week", review: "Reporting period confirmed", status: "Use", action: "Read redemptions alongside sales over the next reporting period." },
  { area: "Paid media", name: "Paid media screenshot", sample: "2,400 clicks listed", review: "Date range is missing", status: "Hold", action: "Ask for a dated export before comparing clicks against sales or redemptions." },
  { area: "Stores", name: "Store update", sample: "Awaiting submission", review: "No source received", status: "Missing", action: "Request the store update before drawing conclusions about store activity." },
] as const;

export function RecruiterSalesCase() {
  const [step, setStep] = useState(0);

  return (
    <section id={weeklySalesCaseId} className={styles.salesCase} aria-labelledby="weekly-sales-title">
      <p className={styles.label}>Hackathon case study</p>
      <h3 id="weekly-sales-title">Weekly Sales Update Assistant</h3>
      <p>We built a ChatGPT plugin to turn weekly inputs from 10+ teams into one sales update leadership could act on.</p>
      <a className={styles.fullCaseLink} href={recruiterCaseHref("weekly-sales-update")}>Open the full weekly report <span aria-hidden="true">↗</span></a>

      <div className={styles.salesDemo}>
        <div className={styles.tourBar}>
          <b>Weekly reporting walkthrough</b>
          <span>Fictional sample data</span>
        </div>
        <div className={styles.toolRail} role="group" aria-label="Weekly sales case study stages">
          {views.map((name, index) => (
            <button key={name} type="button" aria-pressed={index === step} aria-controls="weekly-sales-example" onClick={() => setStep(index)}>
              {name}
            </button>
          ))}
        </div>
        <div id="weekly-sales-example" aria-live="polite" aria-atomic="true">
          <div key={step} className={styles.salesExample}>
            {step < 2 ? (
              <ul className={styles.salesSources} aria-label={step === 0 ? "Sample inputs" : "Evidence decisions"}>
                {sources.map(({ name, sample, review, status }) => (
                  <li key={name}>
                    <b>{name}</b>
                    <span>{step === 0 ? sample : review}</span>
                    {step === 1 && <span className={styles.salesStatus} data-status={status}>{status}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <div className={styles.salesReadout}>
                <h4>Sales rose. Find out what drove the lift.</h4>
                <dl>
                  <div><dt>Weekly sales</dt><dd>+4%</dd><span>Sales export</span></div>
                  <div><dt>Offer redemptions</dt><dd>+12%</dd><span>Loyalty recap</span></div>
                </dl>
                <p><b>Next decision</b> Confirm the offer’s contribution before expanding it.</p>
                <p><b>Still open</b> Confirm the paid media dates and get the store update.</p>
              </div>
            )}
          </div>
        </div>
        <p className={styles.salesReview}>The plugin drafts a browser-ready report. A reviewer checks the numbers, interpretation and next actions before sharing.</p>
      </div>
    </section>
  );
}
