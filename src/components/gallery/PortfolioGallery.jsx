import { useMemo, useState } from "react";
import FilterBar from "./FilterBar.jsx";
import ProjectList from "./ProjectList.jsx";

/** Every technology used across the projects, most-used first. */
function techCounts(projects) {
  const counts = new Map();
  projects.forEach((project) =>
    project.tech.forEach((tech) => counts.set(tech, (counts.get(tech) || 0) + 1))
  );
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/**
 * Filterable grid of projects. Holds the selected technology and passes it to
 * FilterBar (to show which button is pressed) and the filtered list to
 * ProjectList (to render the cards).
 */
export default function PortfolioGallery({ projects, title = "Portfolio gallery", children }) {
  const [active, setActive] = useState("All");
  const options = useMemo(() => techCounts(projects), [projects]);

  const visible = active === "All" ? projects : projects.filter((p) => p.tech.includes(active));

  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <div className="gallery__head">
        <h2 className="gallery__title" id="gallery-title">{title}</h2>
        {children && <p className="gallery__sub">{children}</p>}
      </div>

      <FilterBar options={options} total={projects.length} active={active} onChange={setActive} />

      <p className="gallery__status" role="status" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
        {active !== "All" && <> using <strong>{active}</strong></>}
      </p>

      <ProjectList projects={visible} />
    </section>
  );
}
