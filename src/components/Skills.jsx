import { skills } from "../data/skills.jsx";
import SectionHead from "./SectionHead.jsx";
import Tags from "./Tags.jsx";

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead
          number="02"
          eyebrow="Skills"
          id="skills-title"
          title="The toolkit I use to design, build and ship"
          center
        >
          A snapshot of the languages, frameworks and practices I work with — grouped by where they fit in a project.
        </SectionHead>

        <div className="skills__grid">
          {skills.map((skill) => (
            <article className="skill-card reveal" key={skill.title}>
              <div className="skill-card__head">
                <span className="skill-card__icon" aria-hidden="true">{skill.icon}</span>
                <div>
                  <h3 className="skill-card__title">{skill.title}</h3>
                  <p className="skill-card__meta">{skill.meta}</p>
                </div>
              </div>
              <p className="skill-card__desc">{skill.description}</p>
              <Tags items={skill.tags} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
