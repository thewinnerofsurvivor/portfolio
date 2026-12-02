import { Link } from "react-router";
import Tags from "../Tags.jsx";
import { ArrowRightIcon, ExternalLinkIcon } from "../Icons.jsx";

/**
 * One project in the gallery: title, summary and tech stack. The whole card
 * opens the project's detail page (/projects/:id); coursework also gets a
 * separate link to the live assignment.
 */
export default function ProjectCard({ id, title, summary, tech, category, href, featured }) {
  return (
    <article className={`project-card${featured ? " project-card--featured" : ""}`}>
      {category && <p className="project-card__category">{category}</p>}
      <h3 className="project-card__title">
        {/* Stretched over the card (see CSS) so the whole card is clickable. */}
        <Link to={`/projects/${id}`} className="project-card__main-link">{title}</Link>
      </h3>
      <p className="project-card__desc">{summary}</p>
      <Tags items={tech} label={`${title} tech stack`} />

      <div className="project-card__footer">
        <span className="project-card__more" aria-hidden="true">
          View project
          <ArrowRightIcon />
        </span>
        {href && (
          <a className="project-card__link" href={href} target="_blank" rel="noopener">
            Live demo
            <ExternalLinkIcon />
            <span className="visually-hidden"> of {title} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
