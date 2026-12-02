import { useEffect, useRef } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useReveal } from "./hooks/useReveal.js";
import { PAGES, useRoute } from "./hooks/useRoute.js";

const VIEWS = { home: Hero, projects: Projects, skills: Skills, contact: Contact };

export default function App() {
  const route = useRoute();
  const mainRef = useRef(null);
  const firstRender = useRef(true);
  useReveal(route);

  // Each nav link loads its own page. On every page change after the first:
  // start at the top, update the tab title, and move focus to the new content
  // so keyboard and screen-reader users land on it rather than on the old link.
  useEffect(() => {
    document.title = PAGES.find((page) => page.id === route).title;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    mainRef.current?.focus({ preventScroll: true });
  }, [route]);

  const View = VIEWS[route];

  return (
    <>
      {/* Lets the nav turn solid once the page scrolls past its top */}
      <span className="scroll-sentinel" aria-hidden="true"></span>
      <Nav route={route} />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <div className="page" key={route}>
          <View />
        </div>
      </main>
      <Footer />
    </>
  );
}
