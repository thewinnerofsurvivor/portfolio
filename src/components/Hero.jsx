import { useEffect, useState } from "react";
import { Link } from "react-router";
import { prefersReducedMotion } from "../hooks/useReducedMotion.js";
import { ArrowRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";

const PHRASES = [
  "modern web experiences",
  "responsive interfaces",
  "accessible websites",
  "clean, maintainable code",
];

/** Types and deletes each phrase in turn. Static for reduced-motion users. */
function useTypedText(phrases) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let p = 0;
    let c = phrases[0].length;
    let deleting = true;
    let timer;

    const tick = () => {
      const word = phrases[p];
      c += deleting ? -1 : 1;
      setText(word.slice(0, c));

      let delay = deleting ? 40 : 75;
      if (!deleting && c === word.length) {
        deleting = true;
        delay = 2000;
      } else if (deleting && c === 0) {
        deleting = false;
        p = (p + 1) % phrases.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 2400);
    return () => clearTimeout(timer);
  }, [phrases]);

  return text;
}

/** `stats` is an array of { value, label } shown as callouts under the intro. */
export default function Hero({ stats = [] }) {
  const typed = useTypedText(PHRASES);

  return (
    <section className="hero" id="home" aria-labelledby="home-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid"></div>
        <div className="hero__glow hero__glow--1"></div>
        <div className="hero__glow hero__glow--2"></div>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__status reveal">
            <span className="hero__status-dot"></span>
            Available for opportunities
          </p>

          <p className="hero__greeting reveal">Hi, I'm</p>
          <h1 className="hero__name reveal" id="home-title">Ooi Yong Wee</h1>

          <p className="hero__role reveal">
            <span className="hero__role-static">I build</span>{" "}
            <span className="hero__role-typed" id="typed" aria-live="polite">{typed}</span>
            <span className="hero__cursor" aria-hidden="true"></span>
          </p>

          <div className="hero__intro reveal">
            <p>
              I'm a web developer who turns ideas into fast, accessible and thoughtfully
              designed websites and applications, from the first layout sketch to a
              polished product that people enjoy using.
            </p>
            <p>
              I care about semantic markup, responsive layouts that feel natural on any
              screen, and clean, maintainable code. I'm always learning new tools and
              techniques so I can contribute across the full stack.
            </p>
          </div>

          <div className="hero__cta reveal">
            <Link to="/projects" className="btn btn--primary">
              View my work
              <ArrowRightIcon />
            </Link>
            <Link to="/contact" className="btn btn--ghost">Get in touch</Link>
          </div>

          {stats.length > 0 && (
            <dl className="hero__stats reveal">
              {stats.map(({ value, label }) => (
                <div className="hero__stat" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <ul className="hero__socials reveal" aria-label="Social links">
            <li>
              <a href="https://github.com/thewinnerofsurvivor" target="_blank" rel="noopener" aria-label="GitHub">
                <GitHubIcon />
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/ooiyongwee" target="_blank" rel="noopener" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
            </li>
            <li>
              <Link to="/contact" aria-label="Email">
                <MailIcon />
              </Link>
            </li>
          </ul>
        </div>

        <div className="hero__visual reveal" aria-hidden="true">
          <CodeCard />
          <div className="hero__badge hero__badge--1">
            <strong>Responsive</strong><span>by default</span>
          </div>
          <div className="hero__badge hero__badge--2">
            <strong>A11y</strong><span>first</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Decorative syntax-highlighted snippet. Whitespace inside <pre> is significant,
   so line breaks and indentation are written out explicitly. */
const K = ({ children }) => <span className="tk-k">{children}</span>;
const V = ({ children }) => <span className="tk-v">{children}</span>;
const P = ({ children }) => <span className="tk-p">{children}</span>;
const S = ({ children }) => <span className="tk-s">{children}</span>;
const N = ({ children }) => <span className="tk-n">{children}</span>;
const F = ({ children }) => <span className="tk-f">{children}</span>;

function CodeCard() {
  return (
    <div className="code-card">
      <div className="code-card__bar">
        <span></span><span></span><span></span>
        <p className="code-card__file">developer.js</p>
      </div>
      <pre className="code-card__body"><code>
        <K>const</K> <V>developer</V>{" = {\n  "}
        <P>name</P>: <S>'Ooi Yong Wee'</S>{",\n  "}
        <P>role</P>: <S>'Web Developer'</S>{",\n  "}
        <P>stack</P>: [<S>'HTML'</S>, <S>'CSS'</S>, <S>'JavaScript'</S>]{",\n  "}
        <P>focus</P>: <S>'clean, accessible UI'</S>{",\n  "}
        <P>coffee</P>: <N>Infinity</N>{",\n  "}
        <F>build</F>(<V>idea</V>){" {\n    "}
        <K>return</K> <V>idea</V>.<F>ship</F>(){";\n  }\n};"}
      </code></pre>
    </div>
  );
}
