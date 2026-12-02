// Steps, options and validation rules for the multi-step contact form.

// Same pattern browsers use to validate <input type="email">.
const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export const MESSAGE_MAX = 1000;

export const ENQUIRY_TYPES = [
  { value: "job", label: "Job opportunity" },
  { value: "freelance", label: "Freelance project" },
  { value: "collaboration", label: "Collaboration" },
  { value: "hello", label: "Just saying hi" },
];

export const TIMELINES = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-3-months", label: "Within 1–3 months" },
  { value: "3-plus-months", label: "In 3+ months" },
  { value: "flexible", label: "I'm flexible" },
];

export const labelFor = (options, value) => options.find((o) => o.value === value)?.label ?? "";

/** The fields each step owns. "Next" checks only the current step's fields. */
export const STEPS = [
  { title: "About you", fields: ["name", "email", "company"] },
  { title: "Your message", fields: ["type", "timeline", "subject", "message"] },
  { title: "Review & send", fields: ["copy"] },
];

export const INITIAL_FORM = {
  name: "",
  email: "",
  company: "",
  type: "job",
  timeline: "",
  subject: "",
  message: "",
  copy: false,
};

/**
 * Checks the whole form and returns an errors object with one message per
 * invalid field. An empty object means everything is valid.
 */
export function validate(form) {
  const errors = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const subject = form.subject.trim();
  const message = form.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Your name should be at least 2 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";

  // Only asked for freelance work (a field that depends on another).
  if (form.type === "freelance" && !form.timeline) errors.timeline = "Please choose a timeline.";

  if (!subject) errors.subject = "Please enter a subject.";
  else if (subject.length < 3) errors.subject = "Your subject should be at least 3 characters.";

  if (!message) errors.message = "Please enter your message.";
  else if (message.length < 10) errors.message = "Your message should be at least 10 characters.";
  else if (form.message.length > MESSAGE_MAX)
    errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;

  return errors;
}

/** Builds the mailto: link that opens the visitor's email app with everything filled in. */
export function buildMailto(to, form) {
  const type = labelFor(ENQUIRY_TYPES, form.type);
  const details = [
    `Enquiry: ${type}`,
    form.type === "freelance" && `Timeline: ${labelFor(TIMELINES, form.timeline)}`,
  ].filter(Boolean);
  const signature = [
    `— ${form.name.trim()}${form.company.trim() ? `, ${form.company.trim()}` : ""}`,
    form.email.trim(),
  ];
  const body = [form.message.trim(), "", ...signature, "", ...details].join("\n");

  const params = [
    `subject=${encodeURIComponent(`[${type}] ${form.subject.trim()}`)}`,
    form.copy && `cc=${encodeURIComponent(form.email.trim())}`,
    `body=${encodeURIComponent(body)}`,
  ].filter(Boolean);

  return `mailto:${to}?${params.join("&")}`;
}
