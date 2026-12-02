import { Link } from "react-router";
import { ArrowRightIcon } from "../components/Icons.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

/** Shown for any URL no route matches (path="*"), and for unknown project ids. */
export default function NotFound({ title = "Page not found", children }) {
  useDocumentTitle(`${title} | Ooi Yong Wee`);

  return (
    <section className="section not-found" aria-labelledby="not-found-title">
      <div className="container not-found__inner">
        <p className="not-found__code" aria-hidden="true">404</p>
        <h1 className="section__title" id="not-found-title">{title}</h1>
        <p className="section__sub">
          {children ?? "The link may be broken, or the page may have moved."}
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary">
            Go home
            <ArrowRightIcon />
          </Link>
          <Link to="/projects" className="btn btn--ghost">Browse projects</Link>
        </div>
      </div>
    </section>
  );
}
