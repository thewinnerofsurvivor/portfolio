import { useEffect, useRef, useState } from "react";
import { useTheme } from "../hooks/useTheme.js";
import { MoonIcon, SunIcon } from "./Icons.jsx";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  // Solid header once the hero's top sentinel scrolls out of view.
  useEffect(() => {
    const sentinel = document.querySelector(".hero__scroll-sentinel");
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Highlight the link for the section in the middle of the viewport.
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
    return () => spy.disconnect();
  }, []);

  // While the mobile menu is open: close on Escape (returning focus to the
  // toggle so keyboard users aren't lost) or on a click outside the header.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    const onClick = (e) => {
      if (!navRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen]);

  // Reset the menu if the viewport grows past the mobile breakpoint (e.g. rotation).
  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const onChange = (e) => !e.matches && setMenuOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const navClass = ["nav", scrolled && "is-scrolled", menuOpen && "menu-open"].filter(Boolean).join(" ");

  return (
    <header className={navClass} id="nav" ref={navRef}>
      <div className="container nav__inner">
        <a href="#home" className="nav__logo" aria-label="Ooi Yong Wee — home">
          <span className="nav__logo-mark">OYW</span>
        </a>

        <nav className={`nav__menu${menuOpen ? " is-open" : ""}`} id="nav-menu" aria-label="Primary">
          <ul className="nav__list">
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`nav__link${active === id ? " is-active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="icon-btn"
            id="theme-toggle"
            aria-label="Dark mode"
            aria-pressed={theme === "dark"}
            title="Toggle dark / light mode"
            onClick={toggleTheme}
          >
            <SunIcon />
            <MoonIcon />
          </button>
          <button
            type="button"
            ref={toggleRef}
            className="icon-btn nav__toggle"
            id="nav-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
