"use client";

import { useEffect, useState } from "react";
import styles from "./badgeforge-chat-preview.module.css";

const reviewer = {
  name: "Jamie",
  team: "Retail Campaigns",
  scope: "campaigns:read",
} as const;

const questions = [
  {
    prompt: "What’s waiting for my review?",
    tool: "list_my_reviews",
    scope: "campaigns:read",
    team: "Retail Campaigns",
    record: "BF-104",
  },
  {
    prompt: "What’s blocking Friday’s send?",
    tool: "get_campaign_status",
    scope: "campaigns:read",
    team: "Retail Campaigns",
    record: "BF-108",
  },
  {
    prompt: "Show me the partner launch brief.",
    tool: "get_campaign_brief",
    scope: "campaigns:read",
    team: "Partner Campaigns",
    record: "BF-220",
  },
] as const;

const demoRecords: Record<string, { campaign: string; status: string; next: string }> = {
  "BF-104": {
    campaign: "Weekend Favourites",
    status: "Waiting for your review",
    next: "Compare the English and French offer copy, then record your decision.",
  },
  "BF-108": {
    campaign: "Friday Pantry Picks",
    status: "Approved, awaiting tracking links",
    next: "Add the tracking links so production can export the final HTML and CSV.",
  },
};

const stageNames = ["ChatGPT picks a tool", "MCP checks access", "BadgeForge returns data"];

export function BadgeForgeChatPreview() {
  const [run, setRun] = useState<{ question: number; stage: number } | null>(null);
  const question = run ? questions[run.question] : null;
  const allowed = question?.scope === reviewer.scope && question.team === reviewer.team;
  const record = allowed && question ? demoRecords[question.record] : undefined;
  const finished = run?.stage === 3;

  useEffect(() => {
    if (!run || run.stage >= 3) return;
    const timer = window.setTimeout(() => {
      setRun({ question: run.question, stage: run.stage + 1 });
    }, 425);
    return () => window.clearTimeout(timer);
  }, [run]);

  function play(index: number) {
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRun({ question: index, stage: instant ? 3 : 0 });
  }

  return (
    <div className={styles.demo}>
      <header className={styles.bar}>
        <h3>ChatGPT + BadgeForge</h3>
        <span>Simulation · Fictional records</span>
      </header>
      <div className={styles.questions} role="group" aria-label="Try a ChatGPT question">
        {questions.map(({ prompt }, index) => (
          <button type="button" key={prompt} aria-pressed={run?.question === index} onClick={() => play(index)}>
            {prompt} <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      <div className={styles.walkthrough}>
        <div className={styles.ask}>
          <p className={styles.identity}><strong>{reviewer.name}</strong> · {reviewer.team} reviewer</p>
          {question && <p className={styles.questionBubble}>{question.prompt}</p>}
        </div>

        <div className={styles.trace}>
          <h4>Behind the reply</h4>
          <ol aria-label="Request steps">
            {stageNames.map((label, index) => {
              const denied = index === 1 && !allowed;
              const skipped = index === 2 && !allowed;
              const done = Boolean(run && run.stage > index);
              const current = run?.stage === index && !skipped;
              return (
                <li key={label} data-state={done ? (denied ? "denied" : skipped ? "skipped" : "done") : current ? "current" : "waiting"} aria-current={current ? "step" : undefined}>
                  <span className={styles.step} aria-hidden="true">{index + 1}</span>
                  <div>
                    <strong>{label}</strong>
                    {question && done && index === 0 && <code>{question.tool}</code>}
                    {question && done && index === 1 && (
                      <p>{allowed ? "Company sign-in verified. Read scope and team access match." : "Access denied. Company sign-in passed, but the brief is outside your team."}</p>
                    )}
                    {question && done && index === 2 && (
                      <p>{record ? `${question.record} · Campaign name, status and next action.` : "Skipped. No record was read or returned."}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className={styles.reply} role="status" aria-live="polite" aria-atomic="true">
          {!run && <p className={styles.placeholder}>Choose a question to follow it from ChatGPT to the permission check and back.</p>}
          {run && !finished && <p className={styles.placeholder}>Checking the request…</p>}
          {finished && (
            <div className={styles.answer}>
              <strong>ChatGPT</strong>
              {record ? (
                <>
                  <p><b>{record.campaign}</b> · {record.status}. {record.next}</p>
                  <p className={styles.source}>BadgeForge demo record · {question?.record}</p>
                </>
              ) : (
                <p>That brief is outside your team’s access. Ask the campaign owner to share it with you in BadgeForge.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
