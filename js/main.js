(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle (persists, respects OS preference) ---------- */
  // Initial theme is applied by the inline script in <head>.
  const themeToggle = document.getElementById("theme-toggle");

  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  /* ---------- Nav: scrolled state + mobile menu ---------- */
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  const scrollSentinel = document.querySelector(".hero__scroll-sentinel");
  if (scrollSentinel) {
    const navObserver = new IntersectionObserver(([entry]) => {
      nav.classList.toggle("is-scrolled", !entry.isIntersecting);
    });
    navObserver.observe(scrollSentinel);
  }

  const setMenu = (open) => {
    navMenu.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  const isOpen = () => navMenu.classList.contains("is-open");

  navToggle.addEventListener("click", () => setMenu(!isOpen()));
  navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Close on Escape, returning focus to the toggle so keyboard users aren't lost.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !isOpen()) return;
    setMenu(false);
    navToggle.focus();
  });

  // Close when tapping/clicking anywhere outside the header.
  document.addEventListener("click", (e) => {
    if (isOpen() && !nav.contains(e.target)) setMenu(false);
  });

  // Reset the menu if the viewport grows past the mobile breakpoint (e.g. rotation).
  const mobileQuery = window.matchMedia("(max-width: 760px)");
  mobileQuery.addEventListener("change", (e) => !e.matches && setMenu(false));

  /* ---------- Active nav link on scroll ---------- */
  const links = [...document.querySelectorAll(".nav__link")];
  const sections = links
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  if (sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) =>
            l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Reveal on load / scroll (staggered) ---------- */
  const reveals = document.querySelectorAll(".reveal");
  const revealer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  // Stagger within each section, then hand control back to the element's own
  // transitions (e.g. card hover effects) once the reveal has finished.
  const counters = new Map();
  reveals.forEach((el) => {
    const group = el.closest("section") || document.body;
    const i = counters.get(group) || 0;
    counters.set(group, i + 1);
    el.style.transitionDelay = `${Math.min(i * 90, 540)}ms`;

    el.addEventListener("transitionend", function done(e) {
      if (e.target !== el || e.propertyName !== "opacity") return;
      el.classList.remove("reveal", "is-visible");
      el.style.transitionDelay = "";
      el.removeEventListener("transitionend", done);
    });
    revealer.observe(el);
  });

  /* ---------- Typing effect ---------- */
  const typed = document.getElementById("typed");
  const phrases = [
    "modern web experiences",
    "responsive interfaces",
    "accessible websites",
    "clean, maintainable code",
  ];

  if (typed && !reduceMotion) {
    let p = 0;
    let c = phrases[0].length;
    let deleting = true;

    const tick = () => {
      const word = phrases[p];
      c += deleting ? -1 : 1;
      typed.textContent = word.slice(0, c);

      let delay = deleting ? 40 : 75;
      if (!deleting && c === word.length) {
        deleting = true;
        delay = 2000;
      } else if (deleting && c === 0) {
        deleting = false;
        p = (p + 1) % phrases.length;
        delay = 350;
      }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2400);
  }

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Copy email ---------- */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const label = btn.querySelector(".contact-item__copy-text");
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.classList.add("is-copied");
        label.textContent = "Copied!";
      } catch {
        label.textContent = "Copy failed";
      }
      setTimeout(() => {
        btn.classList.remove("is-copied");
        label.textContent = "Copy";
      }, 2000);
    });
  });

  /* ---------- Contact form ----------
     No server is involved: on submit, the visitor's email app opens with the
     message pre-filled and addressed to the email below. */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const TO = "ooiyongwee@gmail.com";

  const messageFor = (input) => {
    const value = input.value.trim();
    const label = input.labels[0].textContent.toLowerCase();
    if (input.required && !value) return `Please enter your ${label}.`;
    if (input.type === "email" && !input.checkValidity()) return "Please enter a valid email address.";
    if (input.minLength > 0 && value.length < input.minLength)
      return `Your message should be at least ${input.minLength} characters.`;
    return "";
  };

  const validate = (input) => {
    if (input.type === "email") input.value = input.value.trim();
    const msg = messageFor(input);
    const field = input.closest(".field");
    field.classList.toggle("is-invalid", Boolean(msg));
    field.querySelector(".field__error").textContent = msg;
    input.setAttribute("aria-invalid", String(Boolean(msg)));
    return !msg;
  };

  if (form) {
    const inputs = [...form.querySelectorAll("input, textarea")];

    inputs.forEach((input) => {
      input.addEventListener("blur", () => input.value && validate(input));
      input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("is-invalid")) validate(input);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.className = "contact-form__status";
      status.textContent = "";

      const results = inputs.map(validate);
      if (results.includes(false)) {
        inputs[results.indexOf(false)].focus();
        return;
      }

      const data = Object.fromEntries(new FormData(form));
      const body = `${data.message.trim()}\n\n— ${data.name.trim()}\n${data.email}`;
      window.location.href =
        `mailto:${TO}?subject=${encodeURIComponent(data.subject.trim())}` +
        `&body=${encodeURIComponent(body)}`;

      status.classList.add("is-success");
      status.textContent = "Opening your email app… If nothing happens, email me directly at " + TO + ".";
      form.reset();
    });
  }
})();
