import FilterBar from "./FilterBar.jsx";
import ProjectList from "./ProjectList.jsx";

/**
 * Filterable grid of projects. The parent owns the selected technology
 * (`active`) and passes it in; FilterBar reports clicks through `onFilter`,
 * and ProjectList renders the cards that match.
 */
export default function PortfolioGallery({ projects, options, active, onFilter, title = "Portfolio gallery", children }) {
  const visible = active === "All" ? projects : projects.filter((p) => p.tech.includes(active));

  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <div className="gallery__head">
        <h2 className="gallery__title" id="gallery-title">{title}</h2>
        {children && <p className="gallery__sub">{children}</p>}
      </div>

      <FilterBar options={options} total={projects.length} active={active} onChange={onFilter} />

      <p className="gallery__status" role="status" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
        {active !== "All" && <> using <strong>{active}</strong></>}
      </p>

      <ProjectList projects={visible} />
    </section>
  );
}
