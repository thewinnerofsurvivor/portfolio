import { Link } from "react-router";
import SectionHead from "../components/SectionHead.jsx";
import Tags from "../components/Tags.jsx";
import { ArrowRightIcon } from "../components/Icons.jsx";
import { profile } from "../data.js";
import { skills } from "../data/skills.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function About() {
  useDocumentTitle("About | Ooi Yong Wee");

  return (
    <>
      <section className="section about" aria-labelledby="about-title">
        <div className="container">
          <SectionHead number="01" eyebrow="About" id="about-title" title="A little about me">
            Who I am, where I'm studying, and the tools I use to build for the web.
          </SectionHead>

          <div className="about__grid">
            <div className="about__photo reveal">
              {profile.photo ? (
                <img
                  src={`${import.meta.env.BASE_URL}${profile.photo}`}
                  alt={`Portrait of ${profile.name}`}
                  width="480"
                  height="480"
                />
              ) : (
                <span className="about__initials" aria-hidden="true">{profile.initials}</span>
              )}
            </div>

            <div className="about__body reveal">
              {profile.bio.map((paragraph) => (
                <p className="about__bio" key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}

              <h2 className="about__subhead">Education</h2>
              <ul className="education">
                {profile.education.map((entry) => (
                  <li className="education__item" key={entry.school + entry.period}>
                    <div>
                      <p className="education__school">{entry.school}</p>
                      <p className="education__detail">{entry.detail}</p>
                    </div>
                    <span className="education__period">{entry.period}</span>
                  </li>
                ))}
              </ul>

              <div className="about__cta">
                <Link to="/projects" className="btn btn--primary">
                  See my projects
                  <ArrowRightIcon />
                </Link>
                <Link to="/contact" className="btn btn--ghost">Get in touch</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills" aria-labelledby="skills-title">
        <div className="container">
          <header className="section__head section__head--center reveal">
            <p className="section__eyebrow"><span>02</span> Skills</p>
            <h2 className="section__title" id="skills-title">The toolkit I use to design, build and ship</h2>
            <p className="section__sub">
              A snapshot of the languages, frameworks and practices I work with — grouped by where they fit in a project.
            </p>
          </header>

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
    </>
  );
}
