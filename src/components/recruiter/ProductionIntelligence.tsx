"use client";

import { useState, type ReactNode } from "react";
import { WeeklyCapacity, OpsPlaybook, sampleWeeks } from "./RecruiterOperations";
import styles from "./recruiter-full-cases.module.css";

const views = ["Overview", "Projects & campaigns", "People & capacity", "2027 planning"] as const;
const campaigns = [
  { name: "Weekly offer", start: 0, end: 1 },
  { name: "Seasonal launch", start: 1, end: 3 },
  { name: "Loyalty refresh", start: 3, end: 5 },
] as const;
const roleHours = [
  { name: "Production", planned: 69, logged: 82, available: 76 },
  { name: "Creative", planned: 61, logged: 71, available: 67 },
  { name: "Accounts", planned: 43, logged: 58, available: 49 },
] as const;

function CampaignCalendar() {
  const [selected, setSelected] = useState(1);
  const campaign = campaigns[selected];
  const weeks = sampleWeeks.slice(campaign.start, campaign.end + 1);
  const available = weeks.reduce((total, week) => total + week.capacity, 0);
  const planned = weeks.reduce((total, week) => total + week.planned, 0);
  const loggedWeeks = weeks.filter(week => week.logged !== null);
  const logged = loggedWeeks.reduce((total, week) => total + (week.logged ?? 0), 0);

  return (
    <div className={styles.opsCard}>
      <div className={styles.opsCardTitle}><h2>Campaign timeline</h2><span>Sample campaign windows</span></div>
      <div className={styles.timelineScroll}>
        <div className={styles.timelineGrid}>
          <span>Campaign</span>{sampleWeeks.map((_, i) => <span key={i}>Wk {i + 1}</span>)}
          {campaigns.map((item, index) => (
            <div key={item.name} className={styles.timelineRow}>
              <span>{item.name}</span>
              <button type="button" aria-pressed={index === selected}
                style={{ gridColumn: (item.start + 2) + " / " + (item.end + 3) }}
                onClick={() => setSelected(index)} aria-label={item.name + ", weeks " + (item.start + 1) + " through " + (item.end + 1)}>
                <span aria-hidden="true">Weeks {item.start + 1}–{item.end + 1}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.calendarDetail} aria-live="polite">
        <h3>{campaign.name}</h3>
        <dl>
          <div><dt>Team planned</dt><dd>{planned} h</dd></div>
          <div><dt>Team logged</dt><dd>{logged} h across {loggedWeeks.length} of {weeks.length} weeks</dd></div>
          <div><dt>Available</dt><dd>{available} h</dd></div>
        </dl>
        <p>These are team-wide hours within the selected campaign window. Campaign-level hours require a confirmed source match.</p>
      </div>
    </div>
  );
}

function CapacityBreakdown() {
  return (
    <div className={styles.opsCard}>
      <div className={styles.opsCardTitle}><h2>Capacity by workstream</h2><span>Sample week 3</span></div>
      <div className={styles.tableScroll}>
        <table>
          <thead><tr><th scope="col">Workstream</th><th scope="col">Planned</th><th scope="col">Logged</th><th scope="col">Available</th></tr></thead>
          <tbody>
            {roleHours.map(row => <tr key={row.name}><th scope="row">{row.name}</th><td>{row.planned} h</td><td>{row.logged} h</td><td>{row.available} h</td></tr>)}
          </tbody>
        </table>
      </div>
      <p className={styles.tableNote}>Use the workstream view to find where to ask about workload. The sample names represent teams.</p>
    </div>
  );
}

export function ProductionIntelligence() {
  const [view, setView] = useState<(typeof views)[number]>("Overview");
  let content: ReactNode;
  switch (view) {
    case "Projects & campaigns": content = <CampaignCalendar />; break;
    case "People & capacity": content = <CapacityBreakdown />; break;
    case "2027 planning": content = <WeeklyCapacity initialView="scenario" />; break;
    default: content = (<><WeeklyCapacity /><OpsPlaybook /></>);
  }

  return (
    <main id="recruiter-main" className={styles.ops}>
      <div className={styles.opsWrap}>
        <aside className={styles.opsNav} aria-label="Production Intelligence views">
          <span>Production <br />Intelligence</span>
          <div role="group" aria-label="Dashboard views">
            {views.map(name => <button key={name} type="button" aria-pressed={name === view} onClick={() => setView(name)}>{name}</button>)}
          </div>
        </aside>
        <div className={styles.opsWorkspace}>
          <header className={styles.opsIntro}>
            <p className={styles.eyebrow}>Production operations · Fictional sample data</p>
            <h1>{view === "Overview" ? "Capacity & campaign calendar" : view}</h1>
            <p>Compare workload with available time, then see which weeks need a closer look.</p>
          </header>
          <div className={styles.opsContent} key={view}>{content}</div>
          <div className={styles.caseFoot}><strong>What I built</strong><p>A dashboard and refresh guide for comparing planned and logged hours, recognizing missing data, and exploring staffing assumptions with production leads.</p></div>
        </div>
      </div>
    </main>
  );
}
