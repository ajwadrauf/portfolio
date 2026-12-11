"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type Ref } from "react";
import { recruiterReturnPath } from "@/lib/recruiterCases";
import "./recruiter.css";

const errors = new Map([
  ["invalid", "That code didn’t match. Check the code Ajwad shared with you."],
  ["wait", "Too many attempts. Give it a few minutes and try again."],
  ["unavailable", "Access is temporarily unavailable. Try again in a moment."],
]);
const unavailable = "Access is temporarily unavailable. Try again in a moment.";

export function RecruiterCodeForm({ initialError = "", inputRef, returnTo }: {
  initialError?: string;
  inputRef?: Ref<HTMLInputElement>;
  returnTo?: string;
}) {
  const id = useId();
  const destination = recruiterReturnPath(returnTo);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(errors.get(initialError) ?? "");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const code = new FormData(event.currentTarget).get("code");
    setPending(true);
    setError("");
    try {
      const result = await fetch("/api/recruiter-access", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams({ code: typeof code === "string" ? code : "", returnTo: destination }),
      });
      if (result.ok) {
        window.location.assign(destination);
        return;
      }
      const data = await result.json().catch(() => null);
      setError(errors.get(data?.error) ?? unavailable);
    } catch {
      setError(unavailable);
    } finally {
      setPending(false);
    }
  }

  return (
    <form action="/api/recruiter-access" method="post" onSubmit={submit} className="ar-recruiter-form">
      <input type="hidden" name="returnTo" value={destination} />
      <label htmlFor={id}>Recruiter code</label>
      <div className="ar-recruiter-fields">
        <input id={id} ref={inputRef} name="code" type="password" autoComplete="off"
          autoCapitalize="none" spellCheck={false} maxLength={48} required
          aria-invalid={Boolean(error)} aria-describedby={error ? id + "-error" : undefined} />
        <button type="submit" disabled={pending}>{pending ? "Opening…" : "Open walkthrough"}</button>
      </div>
      {error && <p id={id + "-error"} className="ar-recruiter-error" role="alert">{error}</p>}
    </form>
  );
}

export function RecruiterAccess() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  return (
    <div className="ar-recruiter-widget" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        event.stopPropagation();
        close();
      }
    }}>
      {open && (
        <section className="ar-recruiter-popover" id="recruiter-code-panel" aria-labelledby="recruiter-code-title">
          <div className="ar-recruiter-popover-heading">
            <h2 id="recruiter-code-title">Have a recruiter code?</h2>
            <button className="ar-recruiter-close" type="button" onClick={close} aria-label="Close recruiter access">×</button>
          </div>
          <p>Use the code Ajwad shared to open your role-specific walkthrough.</p>
          <RecruiterCodeForm inputRef={input} />
        </section>
      )}
      <button ref={trigger} className="ar-recruiter-trigger" type="button" aria-expanded={open}
        aria-controls={open ? "recruiter-code-panel" : undefined} onClick={() => open ? close() : setOpen(true)}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="5" y="10" width="14" height="10" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2" />
        </svg>
        Recruiter access
      </button>
    </div>
  );
}
