import { prefersReducedMotion } from "../../hooks/useReducedMotion.js";
import Tags from "../Tags.jsx";
import { ArrowDownIcon, ExternalLinkIcon } from "../Icons.jsx";

/**
 * One project in the gallery: title, description and tech stack, plus an
 * optional category label and a link to the live assignment (`href`) or to a
 * case study further down the page (`caseStudyId`).
 */
export default function ProjectCard({ title, description, tech, category, href, caseStudyId }) {
  const openCaseStudy = () => {
    const target = document.getElementById(caseStudyId);
    if (!target) return;
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    target.focus({ preventScroll: true });
  };

  return (
    <article className={`project-card${caseStudyId ? " project-card--featured" : ""}`}>
      {category && <p className="project-card__category">{category}</p>}
      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__desc">{description}</p>
      <Tags items={tech} label={`${title} tech stack`} />

      {(href || caseStudyId) && (
        <div className="project-card__footer">
          {href ? (
            <a className="project-card__link" href={href} target="_blank" rel="noopener">
              View assignment
              <ExternalLinkIcon />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : (
            <button type="button" className="project-card__link" onClick={openCaseStudy}>
              Read case study
              <ArrowDownIcon />
            </button>
          )}
        </div>
      )}
    </article>
  );
}
