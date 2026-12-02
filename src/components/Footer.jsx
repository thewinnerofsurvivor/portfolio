import { Link } from "react-router";
import { prefersReducedMotion } from "../hooks/useReducedMotion.js";
import { NAV_LINKS } from "./Nav.jsx";
import { ArrowUpIcon } from "./Icons.jsx";

export default function Footer() {
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">&copy; <span id="year">{new Date().getFullYear()}</span> Ooi Yong Wee. All rights reserved.</p>
        <nav aria-label="Footer">
          <ul className="footer__links">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}><Link to={to}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <button type="button" className="footer__top" aria-label="Back to top" onClick={backToTop}>
          <ArrowUpIcon />
        </button>
      </div>
    </footer>
  );
}
