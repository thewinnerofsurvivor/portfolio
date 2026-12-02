import { projects } from "../data/projects.jsx";
import { courseSiteUrl, galleryProjects } from "../data/gallery.js";
import Carousel from "./Carousel.jsx";
import SectionHead from "./SectionHead.jsx";
import Tags from "./Tags.jsx";
import PortfolioGallery from "./gallery/PortfolioGallery.jsx";
import { ExternalLinkIcon } from "./Icons.jsx";

export default function Projects() {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead number="01" eyebrow="Projects" id="projects-title" title="Selected work">
          Full-stack applications I've designed and built, alongside coursework from my
          web programming studies. Filter by technology to see where I've used each tool.
        </SectionHead>

        <PortfolioGallery projects={galleryProjects}>
          Featured projects and weekly assignments, from vanilla JavaScript and public
          APIs to React state, effects and forms.
        </PortfolioGallery>

        <p className="gallery__more">
          <a href={courseSiteUrl} target="_blank" rel="noopener" className="btn btn--ghost">
            Browse all coursework
            <ExternalLinkIcon />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </p>

        <h2 className="projects__heading">Featured case studies</h2>
        <div className="projects__list">
          {projects.map((project, i) => (
            <article
              className={`project reveal${i % 2 ? " project--reverse" : ""}`}
              key={project.id}
              id={`case-${project.id}`}
              tabIndex={-1}
              aria-labelledby={`case-${project.id}-title`}
            >
              <Carousel className="project__media" slides={project.slides} label={project.carouselLabel} />

              <div className="project__body">
                <p className="project__label">{project.label}</p>
                <h3 className="project__title" id={`case-${project.id}-title`}>{project.title}</h3>
                <p className="project__desc">{project.description}</p>
                <ul className="project__points">
                  {project.points.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
                <Tags items={project.tags} label="Technologies used" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
