"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type KeyboardEvent } from "react";
import {
  EMPTY_FEEDBACK,
  EMPTY_RECOMMEND,
  FEEDBACK_CATEGORIES,
  LIMITS,
  MODES,
  buildFeedbackPayload,
  buildRecommendPayload,
  parseContactQuery,
  submitToWeb3Forms,
  validateFeedback,
  validateRecommend,
  type ContactMode,
  type Errors,
  type FeedbackValues,
  type RecommendValues,
} from "@/lib/contact";

const subscribeToNothing = () => () => {};

type Status = "idle" | "sending" | "sent" | "error";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: (a11y: { id: string; "aria-invalid"?: true; "aria-describedby"?: string; required?: boolean }) => React.ReactNode;
}

function Field({ id, label, required, hint, error, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label htmlFor={id}>
        {label} {required ? <span className="req">(required)</span> : <span className="opt">(optional)</span>}
      </label>
      {children({
        id,
        ...(error ? { "aria-invalid": true as const } : {}),
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
        ...(required ? { required: true } : {}),
      })}
      {hint ? (
        <p className="field-hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field-error" id={errorId}>
          <span aria-hidden="true">!</span> {error}
        </p>
      ) : null}
    </div>
  );
}

function ErrorSummary({ errors, labels, summaryRef }: { errors: Record<string, string | undefined>; labels: Record<string, string>; summaryRef: React.RefObject<HTMLDivElement | null> }) {
  const entries = Object.entries(errors).filter((e): e is [string, string] => Boolean(e[1]));
  if (entries.length === 0) return null;
  return (
    <div className="form-alert" role="alert" tabIndex={-1} ref={summaryRef}>
      <p className="form-alert-title">
        {entries.length === 1 ? "There is 1 problem with this form." : `There are ${entries.length} problems with this form.`}
      </p>
      <ul>
        {entries.map(([key, message]) => (
          <li key={key}>
            <a href={`#${labels[`${key}:id`] ?? key}`}>
              {labels[key]}: {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ContactForm({ accessKey }: { accessKey: string }) {
  const configured = accessKey.trim().length > 0;
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;

  const [modeChoice, setModeChoice] = useState<ContactMode | null>(null);
  const [pageEdited, setPageEdited] = useState(false);
  const [recommend, setRecommend] = useState<RecommendValues>(EMPTY_RECOMMEND);
  const [feedback, setFeedback] = useState<FeedbackValues>(EMPTY_FEEDBACK);
  const [recErrors, setRecErrors] = useState<Errors<RecommendValues>>({});
  const [fbErrors, setFbErrors] = useState<Errors<FeedbackValues>>({});
  const [status, setStatus] = useState<Record<ContactMode, Status>>({ recommend: "idle", feedback: "idle" });
  const [botcheck, setBotcheck] = useState("");

  const tabRefs = useRef<Record<ContactMode, HTMLButtonElement | null>>({ recommend: null, feedback: null });
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const sentRef = useRef<HTMLHeadingElement | null>(null);
  const focusAfterSwitch = useRef(false);

  // Static export: read ?mode= and ?page= on the client. The server snapshot is empty, so hydration matches,
  // and the client snapshot applies the query right after hydration.
  const search = useSyncExternalStore(subscribeToNothing, () => window.location.search, () => "");
  const query = parseContactQuery(search);
  const mode = modeChoice ?? query.mode;
  const feedbackValues: FeedbackValues = pageEdited ? feedback : { ...feedback, page: query.page };

  useEffect(() => {
    if (focusAfterSwitch.current) {
      focusAfterSwitch.current = false;
      sentRef.current?.focus();
    }
  }, [status, mode]);

  const currentStatus = status[mode];

  function selectMode(next: ContactMode, focusTab = false) {
    setModeChoice(next);
    if (focusTab) tabRefs.current[next]?.focus();
  }

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>) {
    const order: ContactMode[] = ["recommend", "feedback"];
    const i = order.indexOf(mode);
    let next: ContactMode | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = order[(i + 1) % order.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = order[(i - 1 + order.length) % order.length];
    else if (e.key === "Home") next = order[0];
    else if (e.key === "End") next = order[order.length - 1];
    if (next) {
      e.preventDefault();
      selectMode(next, true);
    }
  }

  function focusFirstError(errors: Record<string, string | undefined>, prefix: string) {
    const first = Object.keys(errors).find((k) => errors[k]);
    requestAnimationFrame(() => {
      const name = first === "category" ? "category-0" : first;
    const el = first ? document.getElementById(fid(`${prefix}-${name}`)) : null;
      (el ?? summaryRef.current)?.focus();
    });
  }

  async function onSubmitRecommend(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.recommend === "sending") return;
    const errors = validateRecommend(recommend);
    setRecErrors(errors);
    if (Object.keys(errors).length > 0) {
      focusFirstError(errors, "rec");
      return;
    }
    // Honeypot: a filled hidden field means an automated submission. Do not send it.
    if (botcheck) {
      focusAfterSwitch.current = true;
      setStatus((s) => ({ ...s, recommend: "sent" }));
      return;
    }
    if (!configured) {
      setStatus((s) => ({ ...s, recommend: "error" }));
      return;
    }
    setStatus((s) => ({ ...s, recommend: "sending" }));
    const result = await submitToWeb3Forms(buildRecommendPayload(recommend, accessKey));
    focusAfterSwitch.current = result.ok;
    setStatus((s) => ({ ...s, recommend: result.ok ? "sent" : "error" }));
  }

  async function onSubmitFeedback(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.feedback === "sending") return;
    const errors = validateFeedback(feedbackValues);
    setFbErrors(errors);
    if (Object.keys(errors).length > 0) {
      focusFirstError(errors, "fb");
      return;
    }
    if (botcheck) {
      focusAfterSwitch.current = true;
      setStatus((s) => ({ ...s, feedback: "sent" }));
      return;
    }
    if (!configured) {
      setStatus((s) => ({ ...s, feedback: "error" }));
      return;
    }
    setStatus((s) => ({ ...s, feedback: "sending" }));
    const result = await submitToWeb3Forms(buildFeedbackPayload(feedbackValues, accessKey));
    focusAfterSwitch.current = result.ok;
    setStatus((s) => ({ ...s, feedback: result.ok ? "sent" : "error" }));
  }

  function resetMode(m: ContactMode) {
    if (m === "recommend") {
      setRecommend(EMPTY_RECOMMEND);
      setRecErrors({});
    } else {
      setFeedback(EMPTY_FEEDBACK);
      setPageEdited(false);
      setFbErrors({});
    }
    setStatus((s) => ({ ...s, [m]: "idle" }));
  }

  const honeypot = (m: ContactMode) => (
    <div className="hp" aria-hidden="true">
      <label htmlFor={fid(`botcheck-${m}`)}>Leave this field empty</label>
      <input
        id={fid(`botcheck-${m}`)}
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        value={botcheck}
        onChange={(e) => setBotcheck(e.target.value)}
      />
    </div>
  );

  const recLabels: Record<string, string> = {
    agency: "Agency or publisher",
    series: "Report series name",
    editionUrls: "Edition URLs",
    why: "Why it is worth tracking",
    name: "Your name",
    email: "Your email",
    "agency:id": fid("rec-agency"),
    "series:id": fid("rec-series"),
    "editionUrls:id": fid("rec-editionUrls"),
    "why:id": fid("rec-why"),
    "name:id": fid("rec-name"),
    "email:id": fid("rec-email"),
  };
  const fbLabels: Record<string, string> = {
    page: "Page or comparison URL",
    category: "Category",
    message: "Message",
    name: "Your name",
    email: "Your email",
    "page:id": fid("fb-page"),
    "category:id": fid("fb-category-0"),
    "message:id": fid("fb-message"),
    "name:id": fid("fb-name"),
    "email:id": fid("fb-email"),
  };

  const sentBlock = (m: ContactMode) => (
    <div className="form-sent">
      <h3 tabIndex={-1} ref={sentRef}>
        Thank you. Your {m === "recommend" ? "recommendation" : "feedback"} was sent.
      </h3>
      <p>
        {m === "recommend"
          ? "We read every suggestion. A recommendation does not mean the series will be added."
          : "We read every message. Corrections are checked against the source reports before a page changes."}
      </p>
      <div className="btn-row">
        <button type="button" className="btn ghost" onClick={() => resetMode(m)}>
          {m === "recommend" ? "Recommend another comparison" : "Send another message"}
        </button>
      </div>
    </div>
  );

  const submitError = (m: ContactMode) =>
    status[m] === "error" ? (
      <div className="form-alert" role="alert">
        <p className="form-alert-title">
          {configured ? "Your message was not sent." : "Form submission is not configured in this build."}
        </p>
        <p>
          {configured
            ? "Something went wrong while sending. Your answers are still here, so you can try again in a moment."
            : "This copy of the site cannot send the form. Nothing was sent."}
        </p>
      </div>
    ) : null;

  const submitButton = (m: ContactMode, label: string) => {
    const sending = status[m] === "sending";
    return (
      <div className="btn-row form-actions">
        <button type="submit" className="btn" aria-disabled={sending || undefined}>
          {sending ? <span className="spinner" aria-hidden="true" /> : null}
          {label}
        </button>
        <span className="form-status" role="status" aria-live="polite">
          {sending ? "Sending…" : ""}
        </span>
      </div>
    );
  };

  return (
    <div className="contact">
      <div className="mode-tabs" role="tablist" aria-label="What would you like to send?">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            id={fid(`tab-${m.id}`)}
            aria-selected={mode === m.id}
            aria-controls={fid(`panel-${m.id}`)}
            tabIndex={mode === m.id ? 0 : -1}
            className="mode-tab"
            ref={(el) => {
              tabRefs.current[m.id] = el;
            }}
            onClick={() => selectMode(m.id)}
            onKeyDown={onTabKey}
          >
            {m.label}
          </button>
        ))}
      </div>

      {!configured ? (
        <p className="form-notice" data-testid="unconfigured-notice">
          <strong>Form submission is not configured in this build.</strong> The form is shown for review, but it cannot send
          anything from here.
        </p>
      ) : null}

      <div
        role="tabpanel"
        id={fid("panel-recommend")}
        aria-labelledby={fid("tab-recommend")}
        hidden={mode !== "recommend"}
        tabIndex={0}
        className="mode-panel"
      >
        <h2>Recommend a report comparison</h2>
        <p className="panel-intro">
          Suggest a recurring federal tech report that Gov Patch Notes should compare edition by edition.
        </p>
        {currentStatus === "sent" && mode === "recommend" ? (
          sentBlock("recommend")
        ) : (
          <form noValidate onSubmit={onSubmitRecommend} aria-label="Recommend a report comparison">
            <ErrorSummary errors={recErrors} labels={recLabels} summaryRef={summaryRef} />
            <Field id={fid("rec-agency")} label="Agency or publisher" required error={recErrors.agency}>
              {(a) => (
                <input
                  {...a}
                  name="agency"
                  type="text"
                  autoComplete="organization"
                  maxLength={LIMITS.short + 50}
                  placeholder="For example, Government Accountability Office"
                  value={recommend.agency}
                  onChange={(e) => setRecommend({ ...recommend, agency: e.target.value })}
                />
              )}
            </Field>
            <Field id={fid("rec-series")} label="Report series name" required error={recErrors.series}>
              {(a) => (
                <input
                  {...a}
                  name="series"
                  type="text"
                  maxLength={LIMITS.short + 50}
                  placeholder="For example, High-Risk List"
                  value={recommend.series}
                  onChange={(e) => setRecommend({ ...recommend, series: e.target.value })}
                />
              )}
            </Field>
            <Field
              id={fid("rec-editionUrls")}
              label="Edition URLs"
              hint="One web address per line, on the publisher’s official site if you can."
              error={recErrors.editionUrls}
            >
              {(a) => (
                <textarea
                  {...a}
                  name="edition_urls"
                  rows={3}
                  spellCheck={false}
                  placeholder="https://example.gov/report-2024.pdf"
                  value={recommend.editionUrls}
                  onChange={(e) => setRecommend({ ...recommend, editionUrls: e.target.value })}
                />
              )}
            </Field>
            <Field id={fid("rec-why")} label="Why it is worth tracking" required error={recErrors.why}>
              {(a) => (
                <textarea
                  {...a}
                  name="why"
                  rows={5}
                  value={recommend.why}
                  onChange={(e) => setRecommend({ ...recommend, why: e.target.value })}
                />
              )}
            </Field>
            <div className="field-pair">
              <Field id={fid("rec-name")} label="Your name" error={recErrors.name}>
                {(a) => (
                  <input
                    {...a}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={recommend.name}
                    onChange={(e) => setRecommend({ ...recommend, name: e.target.value })}
                  />
                )}
              </Field>
              <Field
                id={fid("rec-email")}
                label="Your email"
                hint="Only used if we need to follow up."
                error={recErrors.email}
              >
                {(a) => (
                  <input
                    {...a}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    spellCheck={false}
                    autoCapitalize="none"
                    value={recommend.email}
                    onChange={(e) => setRecommend({ ...recommend, email: e.target.value })}
                  />
                )}
              </Field>
            </div>
            {honeypot(mode)}
            {submitError("recommend")}
            {submitButton("recommend", "Send recommendation")}
          </form>
        )}
      </div>

      <div
        role="tabpanel"
        id={fid("panel-feedback")}
        aria-labelledby={fid("tab-feedback")}
        hidden={mode !== "feedback"}
        tabIndex={0}
        className="mode-panel"
      >
        <h2>Send feedback or flag a correction</h2>
        <p className="panel-intro">Tell us about a correction, a broken link, a suggestion, or anything else about the site.</p>
        {currentStatus === "sent" && mode === "feedback" ? (
          sentBlock("feedback")
        ) : (
          <form noValidate onSubmit={onSubmitFeedback} aria-label="Send feedback or flag a correction">
            <ErrorSummary errors={fbErrors} labels={fbLabels} summaryRef={summaryRef} />
            <Field id={fid("fb-page")} label="Page or comparison URL" error={fbErrors.page}>
              {(a) => (
                <input
                  {...a}
                  name="page"
                  type="text"
                  inputMode="url"
                  spellCheck={false}
                  autoCapitalize="none"
                  placeholder="/series/…"
                  value={feedbackValues.page}
                  onChange={(e) => {
                    setPageEdited(true);
                    setFeedback({ ...feedbackValues, page: e.target.value });
                  }}
                />
              )}
            </Field>
            <fieldset
              className={`field radio-group${fbErrors.category ? " has-error" : ""}`}
              aria-describedby={fbErrors.category ? fid("fb-category-error") : undefined}
              aria-invalid={fbErrors.category ? true : undefined}
            >
              <legend>
                Category <span className="req">(required)</span>
              </legend>
              {FEEDBACK_CATEGORIES.map((c, i) => (
                <label className="radio" key={c} htmlFor={fid(`fb-category-${i}`)}>
                  <input
                    id={fid(`fb-category-${i}`)}
                    type="radio"
                    name="category"
                    value={c}
                    checked={feedbackValues.category === c}
                    onChange={() => setFeedback({ ...feedbackValues, category: c })}
                  />
                  <span>{c}</span>
                </label>
              ))}
              {fbErrors.category ? (
                <p className="field-error" id={fid("fb-category-error")}>
                  <span aria-hidden="true">!</span> {fbErrors.category}
                </p>
              ) : null}
            </fieldset>
            <Field id={fid("fb-message")} label="Message" required error={fbErrors.message}>
              {(a) => (
                <textarea
                  {...a}
                  name="message"
                  rows={6}
                  value={feedbackValues.message}
                  onChange={(e) => setFeedback({ ...feedbackValues, message: e.target.value })}
                />
              )}
            </Field>
            <div className="field-pair">
              <Field id={fid("fb-name")} label="Your name" error={fbErrors.name}>
                {(a) => (
                  <input
                    {...a}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={feedbackValues.name}
                    onChange={(e) => setFeedback({ ...feedbackValues, name: e.target.value })}
                  />
                )}
              </Field>
              <Field id={fid("fb-email")} label="Your email" hint="Only used if we need to follow up." error={fbErrors.email}>
                {(a) => (
                  <input
                    {...a}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    spellCheck={false}
                    autoCapitalize="none"
                    value={feedbackValues.email}
                    onChange={(e) => setFeedback({ ...feedbackValues, email: e.target.value })}
                  />
                )}
              </Field>
            </div>
            {honeypot(mode)}
            {submitError("feedback")}
            {submitButton("feedback", "Send feedback")}
          </form>
        )}
      </div>
    </div>
  );
}
