"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { useQuoteModal } from "@/lib/quote-modal-context";
import { useFocusTrap } from "@/lib/use-focus-trap";
import {
  NEEDS_OPTIONS,
  TEAM_SIZE_OPTIONS,
  TIMELINE_OPTIONS,
  emptyQuoteFormValues,
  type QuoteFormValues,
} from "@/lib/quote-schema";
import buttons from "@/styles/buttons.module.css";
import shared from "@/styles/section.module.css";
import styles from "./quote-modal.module.css";

type Status = "idle" | "submitting" | "success" | "error";

const TITLE_ID = "quote-modal-title";

function PillGroup({
  name,
  options,
  selected,
  onToggle,
}: {
  name: string;
  options: readonly string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className={styles.pills} role="group" aria-label={name}>
      {options.map((option) => {
        const isOn = selected.includes(option);
        return (
          <button
            key={option}
            type="button"
            className={isOn ? `${styles.pill} ${styles.pillOn}` : styles.pill}
            aria-pressed={isOn}
            onClick={() => onToggle(option)}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className={styles.fieldError} role="alert">
      {message}
    </p>
  );
}

export function QuoteModal() {
  const { isOpen, closeModal } = useQuoteModal();
  const [values, setValues] = useState<QuoteFormValues>(emptyQuoteFormValues);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const modalTrapRef = useFocusTrap<HTMLDivElement>(isOpen);
  const successCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeModal]);

  // The submit button (previously focused) is unmounted when the success
  // view replaces the form — move focus somewhere sensible instead of
  // letting it fall back to the document body.
  useEffect(() => {
    if (status === "success") successCloseRef.current?.focus();
  }, [status]);

  function updateField<K extends keyof QuoteFormValues>(
    key: K,
    value: QuoteFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function toggleSingle(key: "teamSize" | "timeline", value: string) {
    setValues((v) => ({ ...v, [key]: v[key] === value ? "" : value }));
  }

  function toggleNeed(value: string) {
    setValues((v) => ({
      ...v,
      needs: v.needs.includes(value)
        ? v.needs.filter((n) => n !== value)
        : [...v.needs, value],
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);
    setFieldErrors({});
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setFieldErrors(json.fields ?? {});
        setErrorMessage(
          json.error ?? "Something went wrong. Please try again.",
        );
        setStatus("error");
        return;
      }
      track("Quote submitted");
      setStatus("success");
    } catch {
      setErrorMessage(
        "Network error — check your connection and try again.",
      );
      setStatus("error");
    }
  }

  function handleClose() {
    closeModal();
    if (status === "success") {
      setValues(emptyQuoteFormValues);
      setStatus("idle");
    }
  }

  return (
    <div
      className={isOpen ? `${styles.overlay} ${styles.open}` : styles.overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={modalTrapRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={TITLE_ID}
      >
        <button
          type="button"
          className={styles.closeBtn}
          aria-label="Close"
          onClick={handleClose}
        >
          &times;
        </button>

        {status === "success" ? (
          <div className={styles.success}>
            <div className={shared.kicker}>Got it</div>
            <h3 id={TITLE_ID} className={styles.heading}>
              Thanks — we&rsquo;re on it.
            </h3>
            <p className={styles.sub}>
              We&rsquo;ll be in touch within 24 hours with next steps.
            </p>
            <button
              ref={successCloseRef}
              type="button"
              className={buttons.btnPrimary}
              onClick={handleClose}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className={shared.kicker}>Get a quote</div>
            <h3 id={TITLE_ID} className={styles.heading}>
              Tell us about your <span className={styles.accent}>project.</span>
            </h3>
            <p className={styles.sub}>
              A few quick questions so we can come back with something
              useful.
            </p>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="website"
                value={values.website}
                onChange={(e) => updateField("website", e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className={styles.honeypot}
              />

              <div className={styles.grid}>
                <div className={styles.field}>
                  <label htmlFor="q-company">Company</label>
                  <input
                    id="q-company"
                    className={styles.input}
                    type="text"
                    required
                    placeholder="Acme Trading Co."
                    value={values.company}
                    onChange={(e) => updateField("company", e.target.value)}
                    aria-invalid={!!fieldErrors.company}
                    aria-describedby={
                      fieldErrors.company ? "q-company-error" : undefined
                    }
                  />
                  {fieldErrors.company && (
                    <FieldError
                      id="q-company-error"
                      message={fieldErrors.company}
                    />
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="q-email">Email</label>
                  <input
                    id="q-email"
                    className={styles.input}
                    type="email"
                    required
                    placeholder="jane@acme.com"
                    value={values.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={!!fieldErrors.email}
                    aria-describedby={
                      fieldErrors.email ? "q-email-error" : undefined
                    }
                  />
                  {fieldErrors.email && (
                    <FieldError id="q-email-error" message={fieldErrors.email} />
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="q-name">Your name</label>
                  <input
                    id="q-name"
                    className={styles.input}
                    type="text"
                    required
                    placeholder="Jane Tan"
                    value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    aria-invalid={!!fieldErrors.name}
                    aria-describedby={
                      fieldErrors.name ? "q-name-error" : undefined
                    }
                  />
                  {fieldErrors.name && (
                    <FieldError id="q-name-error" message={fieldErrors.name} />
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="q-country">Where are you based?</label>
                  <input
                    id="q-country"
                    className={styles.input}
                    type="text"
                    placeholder="City, country"
                    value={values.country}
                    onChange={(e) => updateField("country", e.target.value)}
                  />
                </div>

                <div className={styles.field}>
                  <label id="q-team-size-label">Team size</label>
                  <PillGroup
                    name="Team size"
                    options={TEAM_SIZE_OPTIONS}
                    selected={values.teamSize ? [values.teamSize] : []}
                    onToggle={(v) => toggleSingle("teamSize", v)}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="q-system">
                    What runs your business today?
                  </label>
                  <input
                    id="q-system"
                    className={styles.input}
                    type="text"
                    placeholder="Spreadsheets, Xero, SAP B1, an old ERP…"
                    value={values.currentSystem}
                    onChange={(e) =>
                      updateField("currentSystem", e.target.value)
                    }
                  />
                </div>

                <div className={`${styles.field} ${styles.full}`}>
                  <label id="q-needs-label">
                    What do you need? <span className={styles.hint}>— pick any</span>
                  </label>
                  <PillGroup
                    name="What do you need?"
                    options={NEEDS_OPTIONS}
                    selected={values.needs}
                    onToggle={toggleNeed}
                  />
                </div>

                <div className={styles.field}>
                  <label id="q-timeline-label">Timeline</label>
                  <PillGroup
                    name="Timeline"
                    options={TIMELINE_OPTIONS}
                    selected={values.timeline ? [values.timeline] : []}
                    onToggle={(v) => toggleSingle("timeline", v)}
                  />
                </div>

                <div className={`${styles.field} ${styles.full}`}>
                  <label htmlFor="q-message">Anything else?</label>
                  <textarea
                    id="q-message"
                    className={styles.input}
                    rows={4}
                    placeholder="Context, goals, pain points — anything you'd like us to know."
                    value={values.message}
                    onChange={(e) => updateField("message", e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.actions}>
                <button
                  type="submit"
                  className={buttons.btnPrimary}
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? (
                    "Sending…"
                  ) : (
                    <>
                      Send your enquiry{" "}
                      <span className={buttons.arr}>&rarr;</span>
                    </>
                  )}
                </button>
                {status === "error" ? (
                  <p className={styles.errorNote} role="alert">
                    {errorMessage}
                  </p>
                ) : (
                  <p className={styles.note}>We reply within 24 hours.</p>
                )}
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
