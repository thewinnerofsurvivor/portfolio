import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, SendIcon } from "../Icons.jsx";
import {
  ENQUIRY_TYPES,
  INITIAL_FORM,
  MESSAGE_MAX,
  STEPS,
  TIMELINES,
  buildMailto,
  labelFor,
  validate,
} from "./contactForm.js";

const DRAFT_KEY = "contact-draft";

// Keeps a half-written message if the visitor switches to another page and
// comes back. Storage can be unavailable (private mode), so failures are ignored.
function loadDraft() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY));
    if (saved?.form) return { form: { ...INITIAL_FORM, ...saved.form }, step: saved.step || 0 };
  } catch {}
  return { form: INITIAL_FORM, step: 0 };
}

/**
 * Three-step contact form. Every input is controlled by a single `form`
 * object, so going back a step keeps what was typed. Errors are derived from
 * that state on every render and shown once a field has been visited.
 * Submitting opens the visitor's email app with the message pre-filled.
 */
export default function ContactWizard({ email }) {
  const [initial] = useState(loadDraft);
  const [form, setForm] = useState(initial.form);
  const [step, setStep] = useState(initial.step);
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const fieldRefs = useRef({});
  const headingRef = useRef(null);
  const firstRender = useRef(true);

  const errors = validate(form);
  const isLast = step === STEPS.length - 1;
  const stepFields = STEPS[step].fields;
  const stepValid = stepFields.every((field) => !errors[field]);
  const shownError = (field) => (touched[field] ? errors[field] : "");

  // Save the draft as the visitor types.
  useEffect(() => {
    try {
      if (sent) sessionStorage.removeItem(DRAFT_KEY);
      else sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ form, step }));
    } catch {}
  }, [form, step, sent]);

  // When the step changes, move focus to its heading so keyboard and
  // screen-reader users start at the top of the new step.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, sent]);

  // One handler for every field: the input's name picks the key to update.
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  // Validate on blur, but don't flag a field the visitor merely tabbed past.
  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === "email" && value !== value.trim()) setForm((prev) => ({ ...prev, email: value.trim() }));
    if (value.trim()) setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const goTo = (index) => setStep(index);

  // Show every error on this step and put the cursor in the first bad field.
  const revealStepErrors = () => {
    setTouched((prev) => ({ ...prev, ...Object.fromEntries(stepFields.map((f) => [f, true])) }));
    const firstInvalid = stepFields.find((field) => errors[field]);
    fieldRefs.current[firstInvalid]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stay on the page; React handles the submission

    if (!stepValid) {
      revealStepErrors();
      return;
    }
    if (!isLast) {
      goTo(step + 1);
      return;
    }

    // Final safety net: send the visitor back to any step that became invalid.
    const badStep = STEPS.findIndex((s) => s.fields.some((field) => errors[field]));
    if (badStep !== -1) {
      goTo(badStep);
      return;
    }

    if (import.meta.env.DEV) console.log("Contact form submitted:", form);
    window.location.href = buildMailto(email, form);
    setSent(true);
  };

  const startOver = () => {
    setForm(INITIAL_FORM);
    setTouched({});
    setStep(0);
    setSent(false);
  };

  // Shared props for every text-style field.
  const fieldProps = (name) => ({
    name,
    value: form[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: shownError(name),
    inputRef: (el) => (fieldRefs.current[name] = el),
  });

  if (sent) {
    return (
      <div className="contact-form contact-form--sent" id="contact-form">
        <span className="wizard__done-icon" aria-hidden="true"><CheckIcon /></span>
        <h2 className="contact-form__title" ref={headingRef} tabIndex={-1}>
          Thanks, {form.name.trim().split(" ")[0]}!
        </h2>
        <p className="wizard__done-text">
          Your email app should have opened with your message ready to send. If nothing
          happened, email me directly at <a href={`mailto:${email}`}>{email}</a>.
        </p>
        <button type="button" className="btn btn--ghost" onClick={startOver}>
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" id="contact-form" noValidate onSubmit={handleSubmit}>
      <h2 className="contact-form__title">Send a message</h2>

      <div className="wizard__progress">
        <p className="wizard__count">Step {step + 1} of {STEPS.length}</p>
        <ol className="wizard__steps">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={`wizard__step${i < step ? " is-done" : ""}${i === step ? " is-current" : ""}`}
              aria-current={i === step ? "step" : undefined}
            >
              <span className="wizard__bar" aria-hidden="true"></span>
              <span className="wizard__label">{s.title}</span>
            </li>
          ))}
        </ol>
      </div>

      <h3 className="wizard__heading" ref={headingRef} tabIndex={-1}>
        <span className="visually-hidden">Step {step + 1} of {STEPS.length}: </span>
        {STEPS[step].title}
      </h3>
      {step < 2 && (
        <p className="wizard__legend">
          Fields marked <span aria-hidden="true">*</span>
          <span className="visually-hidden">with an asterisk</span> are required.
        </p>
      )}

      {step === 0 && (
        <div className="wizard__panel">
          <div className="form-row">
            <Field {...fieldProps("name")} label="Name" autoComplete="name" placeholder="Your name" />
            <Field {...fieldProps("email")} label="Email" type="email" autoComplete="email" placeholder="you@example.com" />
          </div>
          <Field
            {...fieldProps("company")}
            label="Company or organisation"
            required={false}
            autoComplete="organization"
            placeholder="Where do you work?"
          />
        </div>
      )}

      {step === 1 && (
        <div className="wizard__panel">
          <fieldset className="choice-group">
            <legend>What's it about?</legend>
            <div className="choice-group__options">
              {ENQUIRY_TYPES.map((option) => (
                <label className="choice" key={option.value}>
                  <input
                    type="radio"
                    name="type"
                    value={option.value}
                    checked={form.type === option.value}
                    onChange={handleChange}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {form.type === "freelance" && (
            <Field {...fieldProps("timeline")} as="select" label="When do you need it?">
              <option value="">Choose a timeline…</option>
              {TIMELINES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </Field>
          )}

          <Field {...fieldProps("subject")} label="Subject" placeholder="What's this about?" />
          <Field
            {...fieldProps("message")}
            as="textarea"
            label="Message"
            rows={6}
            placeholder="Tell me a little about your project or opportunity…"
            counter={
              <span className={form.message.length > MESSAGE_MAX ? "is-over" : undefined}>
                {form.message.length} / {MESSAGE_MAX}
              </span>
            }
          />
        </div>
      )}

      {step === 2 && (
        <div className="wizard__panel">
          <Review form={form} onEdit={goTo} />
          <label className="check">
            <input type="checkbox" name="copy" checked={form.copy} onChange={handleChange} />
            <span>Send a copy to <strong>{form.email.trim()}</strong></span>
          </label>
        </div>
      )}

      <div className="wizard__actions">
        {step > 0 && (
          <button type="button" className="btn btn--ghost" onClick={() => goTo(step - 1)}>
            <ArrowLeftIcon />
            Previous
          </button>
        )}
        {/* aria-disabled rather than disabled: the button stays focusable, and
            pressing it explains what still needs fixing. */}
        <button type="submit" className="btn btn--primary wizard__next" aria-disabled={!stepValid}>
          {isLast ? "Send message" : "Next"}
          {isLast ? <SendIcon /> : <ArrowRightIcon />}
        </button>
      </div>
    </form>
  );
}

/** Label, control and error message, linked together for assistive technology. */
function Field({ name, label, as: Control = "input", required = true, error, counter, inputRef, children, ...props }) {
  const id = `cf-${name}`;
  const describedBy = [`${id}-error`, counter && `${id}-counter`].filter(Boolean).join(" ");

  return (
    <div className={`field${error ? " is-invalid" : ""}`}>
      <label htmlFor={id}>
        {label}
        {required ? (
          <span className="field__required" aria-hidden="true"> *</span>
        ) : (
          <span className="field__optional"> (optional)</span>
        )}
      </label>
      <Control
        id={id}
        name={name}
        ref={inputRef}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        {...props}
      >
        {children}
      </Control>
      <div className="field__meta">
        <p className="field__error" id={`${id}-error`} aria-live="polite">{error}</p>
        {counter && <p className="field__counter" id={`${id}-counter`}>{counter}</p>}
      </div>
    </div>
  );
}

/** Read-only summary of everything entered, with a link back to each step. */
function Review({ form, onEdit }) {
  const sections = [
    {
      step: 0,
      rows: [
        ["Name", form.name.trim()],
        ["Email", form.email.trim()],
        ["Company", form.company.trim() || "—"],
      ],
    },
    {
      step: 1,
      rows: [
        ["Enquiry", labelFor(ENQUIRY_TYPES, form.type)],
        form.type === "freelance" && ["Timeline", labelFor(TIMELINES, form.timeline)],
        ["Subject", form.subject.trim()],
        ["Message", form.message.trim()],
      ].filter(Boolean),
    },
  ];

  return (
    <div className="review">
      {sections.map(({ step, rows }) => (
        <section className="review__section" key={step} aria-labelledby={`review-${step}`}>
          <div className="review__head">
            <h4 id={`review-${step}`}>{STEPS[step].title}</h4>
            <button type="button" className="review__edit" onClick={() => onEdit(step)}>
              Edit<span className="visually-hidden"> {STEPS[step].title.toLowerCase()}</span>
            </button>
          </div>
          <dl className="review__list">
            {rows.map(([term, value]) => (
              <div key={term} className={term === "Message" ? "review__row review__row--block" : "review__row"}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
