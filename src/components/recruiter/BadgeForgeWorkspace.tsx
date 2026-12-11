"use client";

import { useState } from "react";
import styles from "./recruiter-full-cases.module.css";

const initialCopy = {
  EN: { headline: "Weekend favourites", cta: "Shop the edit" },
  FR: { headline: "Les favoris du week-end", cta: "Voir la sélection" },
};
const views = ["Create badge", "Review submission", "Production handoff"] as const;
type Language = keyof typeof initialCopy;

export function BadgeForgeWorkspace() {
  const [view, setView] = useState<(typeof views)[number]>("Create badge");
  const [language, setLanguage] = useState<Language>("EN");
  const [copy, setCopy] = useState(initialCopy);
  const [destination, setDestination] = useState("https://example.com/weekend");
  const [subject, setSubject] = useState("20% off sitewide");
  const [tracked, setTracked] = useState(false);
  const [approved, setApproved] = useState(false);
  const selected = copy[language];
  let validUrl = false;
  try { validUrl = new URL(destination).protocol === "https:"; } catch { /* Incomplete URLs are common while typing. */ }

  const validCopy = Object.values(copy).every(({ headline, cta }) => headline.trim().length > 0 && headline.length <= 45 && cta.trim().length > 0 && cta.length <= 24);
  const subjectClear = subject === "20% off selected weekend favourites";
  const ready = validCopy && validUrl && tracked && subjectClear;

  function updateCopy(field: "headline" | "cta", value: string) {
    setCopy(previous => ({ ...previous, [language]: { ...previous[language], [field]: value } }));
    setApproved(false);
  }

  return (
    <main id="recruiter-main" className={styles.badge}>
      <div className={styles.appWrap}>
        <header className={styles.appIntro}>
          <p className={styles.eyebrow}>BadgeForge · Fictional campaign</p>
          <h1>Badge Management Portal</h1>
          <p>A single campaign record gives marketers, reviewers and production the same copy, links and preview.</p>
        </header>
        <div className={styles.workbench}>
          <div className={styles.appBar}><b>Weekend favourites</b><span>{approved ? "Approved for handoff" : "Sample in review"}</span></div>
          <div className={styles.controls} role="group" aria-label="BadgeForge stages">
            {views.map(name => <button type="button" key={name} aria-pressed={view === name} onClick={() => setView(name)}>{name}</button>)}
          </div>
          <div className={styles.badgeGrid} key={view}>
            <div className={styles.formPanel}>
              {view === "Create badge" && (
                <>
                  <h2>Create your badge</h2>
                  <p className={styles.formIntro}>Edit the English and French copy. The related preview updates as you type.</p>
                  <div className={styles.localeControls} role="group" aria-label="Badge language">
                    {(["EN", "FR"] as const).map(locale => (<button type="button" key={locale} aria-pressed={language === locale} onClick={() => setLanguage(locale)}>{locale === "EN" ? "English" : "French"}</button>))}
                  </div>
                  <label>Campaign name<input value="Weekend favourites" readOnly /></label>
                  <label>Headline<input value={selected.headline} onChange={event => updateCopy("headline", event.target.value)} /><small>{selected.headline.length} / 45 characters in this demo</small></label>
                  <label>Button copy<input value={selected.cta} onChange={event => updateCopy("cta", event.target.value)} /><small>{selected.cta.length} / 24 characters in this demo</small></label>
                  <label>Destination URL<input type="url" value={destination} onChange={event => { setDestination(event.target.value); setTracked(false); setApproved(false); }} /></label>
                  <button type="button" className={styles.primaryButton} onClick={() => setView("Review submission")}>Review this badge</button>
                </>
              )}
              {view === "Review submission" && (
                <>
                  <h2>Review submission</h2>
                  <ul className={styles.qaList} aria-label="Submission checks">
                    <li><span>Copy fits in both languages</span><strong>{validCopy ? "Ready" : "Edit both language fields"}</strong></li>
                    <li><span>Destination uses HTTPS</span><strong>{validUrl ? "Ready" : "Check destination"}</strong></li>
                    <li><span>Campaign tracking</span><strong>{tracked ? "Added" : "Missing"}</strong></li>
                  </ul>
                  {!tracked && <button type="button" className={styles.outlineButton} disabled={!validUrl} onClick={() => setTracked(true)}>Add sample tracking</button>}
                  <div className={styles.aiCheck}>
                    <b>AI copy check · example</b><p>{subject}</p>
                    <p>{subjectClear ? "This wording reflects the offer in the brief." : "“Sitewide” overstates an offer for selected items."}</p>
                    {!subjectClear && <button type="button" className={styles.outlineButton} onClick={() => setSubject("20% off selected weekend favourites")}>Use suggested wording</button>}
                  </div>
                  <button type="button" className={styles.primaryButton} disabled={!ready} onClick={() => { setApproved(true); setView("Production handoff"); }}>Approve for handoff</button>
                </>
              )}
              {view === "Production handoff" && (
                <>
                  <h2>Production handoff</h2>
                  {approved ? (
                    <ul className={styles.qaList} aria-label="Sample handoff package">
                      <li><span>Badge template</span><strong>EN and FR</strong></li>
                      <li><span>Tracked destination</span><strong>Verified in demo</strong></li>
                      <li><span>Approval status</span><strong>Approved</strong></li>
                    </ul>
                  ) : <p className={styles.formIntro}>Complete the submission checks and approve the sample to see the production package.</p>}
                  <button type="button" className={styles.outlineButton} onClick={() => setView("Review submission")}>Open review</button>
                </>
              )}
            </div>
            <aside className={styles.badgeSide} aria-label="Email badge preview">
              <p className={styles.eyebrow}>Live preview · {language}</p>
              <div className={styles.badgeArtwork} lang={language.toLowerCase()}>
                <span>{language === "EN" ? "THE WEEKEND EDIT" : "LA SÉLECTION DU WEEK-END"}</span>
                <h3>{selected.headline || (language === "EN" ? "Your headline" : "Votre titre")}</h3>
                <p>{language === "EN" ? "20% off selected items" : "20 % de rabais sur une sélection d’articles"}</p>
                <b>{selected.cta || (language === "EN" ? "Button copy" : "Texte du bouton")}</b>
              </div>
              <dl><div><dt>Format</dt><dd>Email promotion</dd></div><div><dt>Offer window</dt><dd>Friday to Sunday</dd></div><div><dt>Review</dt><dd>{approved ? "Approved" : "Awaiting approval"}</dd></div></dl>
            </aside>
          </div>
        </div>
        <div className={styles.caseFoot}><strong>What changed</strong><p>Teams can catch copy, link and offer issues while the badge is still in review, and people in production receive one consistent handoff.</p></div>
      </div>
    </main>
  );
}
