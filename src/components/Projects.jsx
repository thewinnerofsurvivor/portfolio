import { projects } from "../data/projects.jsx";
import Carousel from "./Carousel.jsx";
import SectionHead from "./SectionHead.jsx";
import Tags from "./Tags.jsx";

export default function Projects() {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead number="01" eyebrow="Projects" id="projects-title" title="Selected work">
          Full-stack applications I've designed and built, from automating business
          operations to helping investors make data-driven decisions.
        </SectionHead>

        <div className="projects__list">
          {projects.map((project, i) => (
            <article className={`project reveal${i % 2 ? " project--reverse" : ""}`} key={project.id}>
              <Carousel className="project__media" slides={project.slides} label={project.carouselLabel} />

              <div className="project__body">
                <p className="project__label">{project.label}</p>
                <h3 className="project__title">{project.title}</h3>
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
