import { useSearchParams } from "react-router";
import SectionHead from "../components/SectionHead.jsx";
import PortfolioGallery from "../components/gallery/PortfolioGallery.jsx";
import { ExternalLinkIcon } from "../components/Icons.jsx";
import { COURSE_SITE, projects, techCounts } from "../data.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function Projects() {
  useDocumentTitle("Projects | Ooi Yong Wee");

  // The filter lives in the URL (?tech=React), so a filtered view can be
  // bookmarked or shared, and Back from a project page returns to it.
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("tech");
  const active = techCounts.some((t) => t.name === requested) ? requested : "All";

  // replace: changing a filter shouldn't add a Back-button step.
  const handleFilter = (tech) => setSearchParams(tech === "All" ? {} : { tech }, { replace: true });

  return (
    <section className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead number="02" eyebrow="Projects" id="projects-title" title="Selected work">
          Full-stack applications I've designed and built, alongside coursework from my
          web programming studies. Filter by technology, or open any project for the details.
        </SectionHead>

        <PortfolioGallery projects={projects} options={techCounts} active={active} onFilter={handleFilter}>
          Featured projects and weekly assignments, from vanilla JavaScript and public
          APIs to React state, effects and forms.
        </PortfolioGallery>

        <p className="gallery__more">
          <a href={COURSE_SITE} target="_blank" rel="noopener" className="btn btn--ghost">
            Browse all coursework
            <ExternalLinkIcon />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}
