import { interviewHref } from "@/lib/recruiterCases";
import styles from "./interview.module.css";

type Props = {
  employer: string;
  role: string;
  question: string;
  artifactTitle: string;
  cover: string;
};

export default function Interview({ employer, role, question, artifactTitle, cover }: Props) {
  return (
    <header id="interview" className={styles.interview}>
      <div className={styles.wrap}>
        <img className={styles.lens} src={cover} alt="" width="730" height="570" />
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Functional interview <span>{role}</span></p>
          <h1>{employer} <em>Case Study</em></h1>
          <p className={styles.question}>{question}</p>
        </div>
        <nav aria-label="Case study materials" className={styles.actions}>
          <a href={interviewHref("slides")} className={styles.main}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3h18M4 3v13h16V3M12 16v5M8 21h8M10 7l4 2.5-4 2.5Z"/></svg>
            <span>Open presentation<small>8 slides · 20 minutes</small></span>
            <span aria-hidden="true">→</span>
          </a>
          <a href={interviewHref("artifact")}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="9" cy="9" r="6.25"/><path d="M13.5 13.5 21 21M6 9h6M9 6v6"/></svg>
            <span>Interactive artifact<small>{artifactTitle}</small></span>
            <span aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
