"use client";

import { useState } from "react";
import styles from "./recruiter-showcase.module.css";

export function ModelReleaseEvidence() {
  return (
    <div className={styles.releaseEvidence}>
      <h3>How I tested the Gemini change</h3>
      <dl className={styles.evidenceRows}>
        <div>
          <dt>Six fixed images</dt>
          <dd>I ran the old and new models against the same inputs, including a face-only crop, a photo with no person, and layered clothing.</dd>
        </div>
        <div>
          <dt>Four new regression tests</dt>
          <dd>I checked that saved analyses made with the old model still worked and that the other review routes kept their existing request format.</dd>
        </div>
        <div>
          <dt>Production release</dt>
          <dd>I staged the change, prepared a compatible rollback, and verified nine live API paths after release.</dd>
        </div>
      </dl>
    </div>
  );
}

export function QACoaching() {
  return (
    <dl className={styles.evidenceRows}>
      <div>
        <dt>Start with their task</dt>
        <dd>Before a campaign goes out, the tester reviews the email HTML and checks the links.</dd>
      </div>
      <div>
        <dt>Build it together</dt>
        <dd>We turned that checklist into a reusable assistant that helps flag what to review.</dd>
      </div>
      <div>
        <dt>Hand it over</dt>
        <dd>They now run the checks independently and make their own QA decision before sign-off.</dd>
      </div>
    </dl>
  );
}

const groups = [
  { message: "Grow your service business", clicks: 1200, firstQuotes: 18 },
  { message: "Send a quote from the field", clicks: 900, firstQuotes: 31 },
] as const;

const views = [
  { key: "clicks", label: "Ad clicks", detail: "The general message gets more clicks in this example." },
  { key: "firstQuotes", label: "First quotes", detail: "Each group has 100 trials. The quoting message has the higher first-quote rate: 31% versus 18%." },
] as const;

export function FirstQuoteExample() {
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  const max = Math.max(...groups.map(group => group[view.key]));

  return (
    <>
      <div className={styles.quoteAnalysis}>
        <header className={styles.quoteTop}>
          <h3>Compare two ad messages</h3>
          <span>Fictional data</span>
        </header>
        <div className={styles.stepRail} role="group" aria-label="Choose a growth measure">
          {views.map(({ key, label }, index) => (
            <button type="button" key={key} aria-pressed={index === selected} onClick={() => setSelected(index)}>{label}</button>
          ))}
        </div>
        <dl className={styles.quoteRows} aria-label={view.label}>
          {groups.map(group => (
            <div key={group.message}>
              <dt>{group.message}</dt>
              <dd aria-hidden="true" className={styles.quoteBar}><span style={{ width: (group[view.key] / max * 100) + "%" }} /></dd>
              <dd><strong>{group[view.key].toLocaleString("en-CA")}</strong></dd>
            </div>
          ))}
        </dl>
        <p className={styles.quoteObservation} role="status">{view.detail}</p>
      </div>
      <div className={styles.quoteNext}>
        <dl className={styles.evidenceRows}>
          <div>
            <dt>Agree on the event</dt>
            <dd>Ask what Jobber uses for activation. If a first quote is the right signal, join approved ad, trial and quote data and compare the same window for each cohort.</dd>
          </div>
          <div>
            <dt>Test the message</dt>
            <dd>Run a controlled test with comparable audiences and spend. Judge the result on first-quote rate and cost per activated trial.</dd>
          </div>
        </dl>
      </div>
    </>
  );
}
