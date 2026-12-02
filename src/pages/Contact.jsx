import { useEffect, useRef, useState } from "react";
import SectionHead from "../components/SectionHead.jsx";
import ContactWizard from "../components/contact/ContactWizard.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { CopyIcon, LinkedInIcon, MailIcon, PhoneIcon } from "../components/Icons.jsx";

const EMAIL = "ooiyongwee@gmail.com";

export default function Contact() {
  useDocumentTitle("Contact | Ooi Yong Wee");

  return (
    <section className="section contact" aria-labelledby="contact-title">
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

        <div className="reveal">
          <ContactWizard email={EMAIL} />
        </div>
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
