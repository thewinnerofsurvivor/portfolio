import { Link, useLocation, useNavigate, useParams } from "react-router";
import Carousel from "../components/Carousel.jsx";
import Tags from "../components/Tags.jsx";
import { ArrowLeftIcon, ExternalLinkIcon } from "../components/Icons.jsx";
import { projects } from "../data.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import NotFound from "./NotFound.jsx";

export default function ProjectDetail() {
  const { id } = useParams(); // e.g. { id: "stock-screener" } for /projects/stock-screener
  const navigate = useNavigate();
  const location = useLocation();

  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  useDocumentTitle(project ? `${project.title} | Ooi Yong Wee` : "Project not found | Ooi Yong Wee");

  if (!project) {
    return (
      <NotFound title="Project not found">
        There's no project at this address. It may have been renamed or removed.
      </NotFound>
    );
  }

  // Go back like the browser's Back button, unless this page was opened
  // directly (no earlier page in this app to return to).
  const goBack = () => (location.key !== "default" ? navigate(-1) : navigate("/projects"));

  const prev = projects[index - 1];
  const next = projects[index + 1];
  const { title, category, summary, description, points, tech, slides, href } = project;

  return (
    <article className="section detail" aria-labelledby="detail-title">
      <div className="container">
        <button type="button" className="detail__back" onClick={goBack}>
          <ArrowLeftIcon />
          Back
        </button>

        <header className="detail__head reveal">
          <p className="section__eyebrow">{category}</p>
          <h1 className="section__title" id="detail-title">{title}</h1>
          <p className="section__sub">{description || summary}</p>
        </header>

        <div className={`detail__body${slides ? "" : " detail__body--text"}`}>
          {slides && (
            <Carousel className="project__media detail__media reveal" slides={slides} label={`${title} screenshots`} />
          )}

          <div className="detail__info reveal">
            <h2 className="detail__subhead">Highlights</h2>
            <ul className="project__points">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <h2 className="detail__subhead" id="detail-tech">Tech stack</h2>
            <Tags items={tech} labelledBy="detail-tech" />

            {href && (
              <a className="btn btn--primary detail__live" href={href} target="_blank" rel="noopener">
                Open the live demo
                <ExternalLinkIcon />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>

        <nav className="detail__pager" aria-label="More projects">
          {prev && (
            <Link to={`/projects/${prev.id}`} className="pager-link">
              <span className="pager-link__dir">Previous project</span>
              <span className="pager-link__title">{prev.title}</span>
            </Link>
          )}
          {next && (
            <Link to={`/projects/${next.id}`} className="pager-link pager-link--next">
              <span className="pager-link__dir">Next project</span>
              <span className="pager-link__title">{next.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
