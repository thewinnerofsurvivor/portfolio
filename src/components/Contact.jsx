import { useEffect, useRef, useState } from "react";
import SectionHead from "./SectionHead.jsx";
import { CopyIcon, LinkedInIcon, MailIcon, PhoneIcon, SendIcon } from "./Icons.jsx";

const EMAIL = "ooiyongwee@gmail.com";

// Same pattern browsers use to validate <input type="email">.
const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

const FIELDS = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  { name: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
  { name: "message", label: "Message", multiline: true, minLength: 10, placeholder: "Tell me a little about your project or opportunity…" },
];

const EMPTY = Object.fromEntries(FIELDS.map((f) => [f.name, ""]));

function errorFor(field, rawValue) {
  const value = rawValue.trim();
  if (!value) return `Please enter your ${field.label.toLowerCase()}.`;
  if (field.type === "email" && !EMAIL_PATTERN.test(value)) return "Please enter a valid email address.";
  if (field.minLength && value.length < field.minLength)
    return `Your message should be at least ${field.minLength} characters.`;
  return "";
}

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__info">
          <SectionHead number="03" eyebrow="Contact" id="contact-title" title="Let's build something together">
            Have an opportunity, a project idea or just want to connect? Send me a message
            or reach out directly. I'll get back to you as soon as I can.
          </SectionHead>

          <ul className="contact__list">
            <ContactItem icon={<PhoneIcon />} label="Phone" href="tel:+6596202779" value="9620 2779" />
            <ContactItem icon={<MailIcon />} label="Email" href={`mailto:${EMAIL}`} value={EMAIL}>
              <CopyButton text={EMAIL} />
            </ContactItem>
            <ContactItem
              icon={<LinkedInIcon />}
              label="LinkedIn"
              href="https://www.linkedin.com/in/ooiyongwee"
              value="linkedin.com/in/ooiyongwee"
              external
            />
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

function ContactItem({ icon, label, href, value, external = false, children }) {
  return (
    <li className="contact-item reveal">
      <span className="contact-item__icon" aria-hidden="true">{icon}</span>
      <div className="contact-item__text">
        <span className="contact-item__label">{label}</span>
        <a
          href={href}
          className="contact-item__value"
          {...(external && { target: "_blank", rel: "noopener" })}
        >
          {value}
        </a>
      </div>
      {children}
    </li>
  );
}

function CopyButton({ text }) {
  const [state, setState] = useState("idle"); // idle | copied | failed
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };

  return (
    <button
      type="button"
      className={`contact-item__copy${state === "copied" ? " is-copied" : ""}`}
      aria-label="Copy email address"
      onClick={copy}
    >
      <CopyIcon />
      <span className="contact-item__copy-text">
        {state === "copied" ? "Copied!" : state === "failed" ? "Copy failed" : "Copy"}
      </span>
    </button>
  );
}

/* No server is involved: on submit, the visitor's email app opens with the
   message pre-filled and addressed to EMAIL. */
function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState(EMPTY);
  const [status, setStatus] = useState("");
  const inputRefs = useRef({});

  const validate = (field, value = values[field.name]) => {
    if (field.type === "email") {
      value = value.trim();
      setValues((v) => ({ ...v, [field.name]: value }));
    }
    const error = errorFor(field, value);
    setErrors((e) => ({ ...e, [field.name]: error }));
    return error;
  };

  const handleChange = (field) => (e) => {
    const { value } = e.target;
    setValues((v) => ({ ...v, [field.name]: value }));
    if (errors[field.name]) setErrors((errs) => ({ ...errs, [field.name]: errorFor(field, value) }));
  };

  const handleBlur = (field) => () => {
    if (values[field.name]) validate(field);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("");

    const firstInvalid = FIELDS.map((field) => (validate(field) ? field : null)).find(Boolean);
    if (firstInvalid) {
      inputRefs.current[firstInvalid.name]?.focus();
      return;
    }

    const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`;
    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(values.subject.trim())}` +
      `&body=${encodeURIComponent(body)}`;

    setStatus(`Opening your email app… If nothing happens, email me directly at ${EMAIL}.`);
    setValues(EMPTY);
  };

  const renderField = (field) => {
    const id = `cf-${field.name}`;
    const error = errors[field.name];
    const props = {
      id,
      name: field.name,
      placeholder: field.placeholder,
      required: true,
      value: values[field.name],
      onChange: handleChange(field),
      onBlur: handleBlur(field),
      "aria-invalid": Boolean(error),
      ref: (el) => (inputRefs.current[field.name] = el),
    };

    return (
      <div className={`field${error ? " is-invalid" : ""}`} key={field.name}>
        <label htmlFor={id}>{field.label}</label>
        {field.multiline ? (
          <textarea {...props} rows={5} minLength={field.minLength} />
        ) : (
          <input {...props} type={field.type} autoComplete={field.autoComplete} />
        )}
        <p className="field__error" aria-live="polite">{error}</p>
      </div>
    );
  };

  const [name, email, ...rest] = FIELDS;

  return (
    <form className="contact-form reveal" id="contact-form" noValidate onSubmit={handleSubmit}>
      <h2 className="contact-form__title">Send a message</h2>

      <div className="form-row">
        {renderField(name)}
        {renderField(email)}
      </div>
      {rest.map(renderField)}

      <button type="submit" className="btn btn--primary contact-form__submit">
        Send message
        <SendIcon />
      </button>
      <p
        className={`contact-form__status${status ? " is-success" : ""}`}
        id="form-status"
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
    </form>
  );
}
