"use client";

import { useState } from "react";
import styles from "./recruiter-showcase.module.css";
import { recruiterCaseHref } from "@/lib/recruiterCases";

export const sampleWeeks = [
  { planned: 142, logged: 156, capacity: 192, forecast: 126 },
  { planned: 162, logged: 171, capacity: 202, forecast: 150 },
  { planned: 173, logged: 211, capacity: 192, forecast: 144 },
  { planned: 156, logged: null, capacity: 194, forecast: 135 },
  { planned: 175, logged: 157, capacity: 200, forecast: 146 },
  { planned: 131, logged: 146, capacity: 184, forecast: 124 },
] as const;

const opsExamples = [
  {
    name: "Intake",
    input: "A project request arrives in email or chat.",
    draft: "Draft a brief and timeline, and surface missing details.",
    team: "Confirm the scope, owner and due date.",
  },
  {
    name: "Approvals",
    input: "Stakeholders leave feedback across different threads.",
    draft: "Group requests and flag comments that conflict.",
    team: "Resolve trade-offs and approve the final creative.",
  },
  {
    name: "Follow-through",
    input: "A meeting or long thread ends with several commitments.",
    draft: "Pull out decisions, owners and due dates.",
    team: "Verify the commitments before sharing the recap.",
  },
  {
    name: "Social & creative",
    input: "Audience insights, a brief and brand guidance.",
    draft: "Explore copy, storyboards and content ideas.",
    team: "Check the sources and decide what fits the brand.",
  },
] as const;

const plotMax = 240;
const scale = (hours: number) => (hours / plotMax * 100) + "%";

export function WeeklyCapacity({ initialView = "history" }: { initialView?: "history" | "scenario" }) {
  const [view, setView] = useState<"history" | "scenario">(initialView);
  const [weekIndex, setWeekIndex] = useState(2);
  const [reserve, setReserve] = useState(25);
  const isScenario = view === "scenario";
  const activeWeek = sampleWeeks[weekIndex];
  const planned = isScenario ? activeWeek.forecast : activeWeek.planned;
  const scenarioHours = (forecast: number) => Math.round(forecast / (1 - reserve / 100));
  const compared = isScenario ? scenarioHours(activeWeek.forecast) : activeWeek.logged;
  const variance = compared === null ? null : compared - activeWeek.capacity;
  const compareLabel = isScenario ? "Projected demand" : "Logged";
  const compareDetail = isScenario ? "projected demand" : "logged hours";

  return (
    <div className={styles.capacityPanel}>
      <div className={styles.tourBar}><b>Capacity planner</b><span>Fictional sample data</span></div>
      <div className={styles.toolRail} role="group" aria-label="Capacity view">
        <button type="button" aria-pressed={!isScenario} onClick={() => setView("history")}>Planned vs. logged</button>
        <button type="button" aria-pressed={isScenario} onClick={() => setView("scenario")}>2027 scenario</button>
      </div>
      {isScenario && (
        <label className={styles.reserve}>
          Unplanned share of total workload
          <select value={reserve} onChange={event => setReserve(Number(event.target.value))}>
            <option value="20">20%</option>
            <option value="25">25%</option>
            <option value="30">30%</option>
            <option value="35">35%</option>
          </select>
        </label>
      )}
      <div className={styles.chartWrap}>
        <div className={styles.chartLegend} aria-label="Chart legend">
          <span data-series="planned">Planned</span>
          <span data-series="compare">{compareLabel}</span>
          <span data-series="capacity">Available capacity</span>
        </div>
        <div className={styles.capacityChart} role="group" aria-label={isScenario ? "Six weeks of forecast hours" : "Six weeks of planned and logged hours"}>
          <div className={styles.hoursAxis} aria-hidden="true"><b>Hours</b><span>240</span><span>180</span><span>120</span><span>60</span><span>0</span></div>
          <div className={styles.chartWeeks}>
            {sampleWeeks.map((week, index) => {
              const weekPlanned = isScenario ? week.forecast : week.planned;
              const otherHours = isScenario ? scenarioHours(week.forecast) : week.logged;
              return (
                <button type="button" key={index} className={styles.chartWeek} aria-pressed={weekIndex === index} onClick={() => setWeekIndex(index)}
                  aria-label={"Week " + (index + 1) + ", " + weekPlanned + " hours planned, " + (otherHours === null ? "no logged hours available" : otherHours + " hours " + (isScenario ? "projected" : "logged")) + ", " + week.capacity + " hours available"}>
                  <span className={styles.chartBars} aria-hidden="true">
                    <i data-series="planned" style={{ height: scale(weekPlanned) }} />
                    {otherHours !== null && <i data-series="compare" style={{ height: scale(otherHours) }} />}
                    <i data-series="capacity" style={{ bottom: scale(week.capacity) }} />
                  </span>
                  <span aria-hidden="true" className={styles.weekLabel}>Wk {index + 1}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className={styles.weekSummary} aria-live="polite">
        <b>Week {weekIndex + 1}</b>
        <dl>
          <div><dt>Planned</dt><dd>{planned} h</dd></div>
          <div><dt>{compareLabel}</dt><dd>{compared === null ? "No data" : compared + " h"}</dd></div>
          <div><dt>Available</dt><dd>{activeWeek.capacity} h</dd></div>
        </dl>
        <p>{variance === null
          ? "This week has no log data."
          : variance > 0
            ? "Available capacity falls " + variance + " h short of " + compareDetail + "."
            : variance === 0
              ? "Available capacity matches " + compareDetail + "."
              : "Available capacity is " + Math.abs(variance) + " h above " + compareDetail + "."}</p>
      </div>
      <details className={styles.capacityNotes}>
        <summary>What the numbers mean</summary>
        <p>Planned hours, logged hours and available hours are tracked separately. Historical bars show team-wide workload for each week. The forecast divides planned hours by the share left after the unplanned reserve.</p>
      </details>
    </div>
  );
}

export function OpsPlaybook() {
  const [selected, setSelected] = useState(0);
  const example = opsExamples[selected];
  return (
    <div className={styles.opsPlaybook}>
      <h4>Where the team uses AI</h4>
      <div className={styles.toolRail} role="group" aria-label="Agency Ops examples">
        {opsExamples.map(({ name }, index) => (
          <button key={name} type="button" aria-pressed={selected === index} aria-controls="ops-example" onClick={() => setSelected(index)}>{name}</button>
        ))}
      </div>
      <div id="ops-example" aria-live="polite">
        <ol key={example.name} className={styles.opsSequence} aria-label={example.name + " workflow"}>
          <li><b>What comes in</b><span>{example.input}</span></li>
          <li><b>AI first pass</b><span>{example.draft}</span></li>
          <li><b>Team decision</b><span>{example.team}</span></li>
        </ol>
      </div>
    </div>
  );
}

export function RecruiterOperations() {
  return (
    <section id="loblaw-operations" className={styles.opsSection} aria-labelledby="loblaw-operations-title">
      <h3 id="loblaw-operations-title">Production operations</h3>
      <p>I built the capacity view so production leads could compare planned and logged hours and test 2027 staffing assumptions. A refresh guide kept the definitions and data checks in one place.</p>
      <a className={styles.fullCaseLink} href={recruiterCaseHref("production-operations")}>Open the full operations dashboard <span aria-hidden="true">↗</span></a>
      <WeeklyCapacity />
      <OpsPlaybook />
    </section>
  );
}
