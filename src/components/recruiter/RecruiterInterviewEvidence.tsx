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
