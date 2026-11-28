(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle (persists, respects OS preference) ---------- */
  // Initial theme is applied by the inline script in <head>.
  const themeToggle = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", String(theme === "dark")); // announces on/off
    if (themeMeta) themeMeta.content = theme === "dark" ? "#0b0f1a" : "#f7f8fb";
  };
  applyTheme(root.dataset.theme);

  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });

  // Follow live OS theme changes until the visitor picks a theme themselves.
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem("theme")) applyTheme(e.matches ? "dark" : "light");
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

  /* ---------- Screenshot carousels ----------
     The track is a native scroll-snap container, so swiping works on its own.
     This adds dots, arrows and autoplay (paused on hover/focus, when off-screen,
     when the tab is hidden, and by default for reduced-motion users). */
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector(".carousel__track");
    const slides = [...track.children];
    const playBtn = carousel.querySelector("[data-carousel-play]");
    const INTERVAL = 5000;
    let index = 0;
    let timer = null;
    let userPaused = reduceMotion;
    let hovering = false;
    let focused = false;
    let visible = false;

    const dots = slides.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel__dot";
      dot.setAttribute("aria-label", `Show slide ${i + 1} of ${slides.length}`);
      dot.addEventListener("click", () => goTo(i));
      carousel.querySelector(".carousel__dots").append(dot);
      return dot;
    });

    const setActive = (i) => {
      index = i;
      dots.forEach((d, j) => d.setAttribute("aria-current", String(j === i)));
    };

    let target = null; // slide a scripted scroll is heading to

    const goTo = (i) => {
      i = (i + slides.length) % slides.length;
      target = i;
      setActive(i);
      track.scrollTo({ left: i * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
      restart();
    };

    function restart() {
      clearInterval(timer);
      const canPlay = !userPaused && !hovering && !focused && visible && !document.hidden;
      timer = canPlay ? setInterval(() => goTo(index + 1), INTERVAL) : null;
    }

    const setPaused = (paused) => {
      userPaused = paused;
      playBtn.classList.toggle("is-paused", paused);
      playBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
      restart();
    };

    // Keep the dots in sync when the user swipes or scrolls the track directly.
    // While a scripted scroll is travelling, wait until it arrives so the
    // active index isn't dragged back mid-animation.
    let ticking = false;
    track.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const w = track.clientWidth;
        const i = Math.round(track.scrollLeft / w);
        const settled = Math.abs(track.scrollLeft - i * w) < 2;
        if (target !== null) {
          if (settled && i === target) target = null;
          return;
        }
        if (settled && i !== index && slides[i]) setActive(i);
      });
    }, { passive: true });
    track.addEventListener("pointerdown", () => { // a swipe takes over and resets the countdown
      target = null;
      restart();
    });
    track.addEventListener("wheel", () => (target = null), { passive: true }); // trackpad swipe

    carousel.querySelector("[data-carousel-prev]").addEventListener("click", () => goTo(index - 1));
    carousel.querySelector("[data-carousel-next]").addEventListener("click", () => goTo(index + 1));
    playBtn.addEventListener("click", () => setPaused(!userPaused));

    carousel.addEventListener("mouseenter", () => { hovering = true; restart(); });
    carousel.addEventListener("mouseleave", () => { hovering = false; restart(); });
    carousel.addEventListener("focusin", () => { focused = true; restart(); });
    carousel.addEventListener("focusout", (e) => {
      if (carousel.contains(e.relatedTarget)) return;
      focused = false;
      restart();
    });
    document.addEventListener("visibilitychange", restart);

    // Only rotate while on screen; fetch every slide once the carousel is near,
    // so off-screen slides don't flash in blank when they first slide into view.
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) carousel.querySelectorAll("img[loading='lazy']").forEach((img) => (img.loading = "eager"));
      restart();
    }, { threshold: 0.35 }).observe(carousel);

    setActive(0);
    setPaused(userPaused);
  });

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
