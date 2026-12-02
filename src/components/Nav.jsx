import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useTheme } from "../hooks/useTheme.js";
import { MoonIcon, SunIcon } from "./Icons.jsx";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const { pathname } = useLocation();
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  // Solid header once the page's top sentinel scrolls out of view.
  useEffect(() => {
    const sentinel = document.querySelector(".scroll-sentinel");
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu whenever a new page loads (including Back/Forward).
  useEffect(() => setMenuOpen(false), [pathname]);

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
        <Link to="/" className="nav__logo" aria-label="Ooi Yong Wee — home">
          <span className="nav__logo-mark">OYW</span>
        </Link>

        <nav className={`nav__menu${menuOpen ? " is-open" : ""}`} id="nav-menu" aria-label="Primary">
          <ul className="nav__list">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                {/* NavLink knows when its page is showing: it sets aria-current="page"
                    and passes isActive here. `end` keeps Home from matching every URL. */}
                <NavLink
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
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
