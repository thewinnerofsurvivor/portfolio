import ProjectCard from "./ProjectCard.jsx";

/** Renders a ProjectCard for every project in the array it is given. */
export default function ProjectList({ projects }) {
  if (projects.length === 0) {
    return <p className="project-list__empty">No projects use that technology yet.</p>;
  }

  return (
    <ul className="project-list">
      {projects.map(({ id, ...project }) => (
        <li key={id}>
          <ProjectCard {...project} />
        </li>
      ))}
    </ul>
  );
}
