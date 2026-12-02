import { useEffect, useState } from "react";

/** The pages of the site. Each one is reached by its #hash, e.g. #projects. */
export const PAGES = [
  { id: "home", label: "Home", title: "Ooi Yong Wee | Portfolio" },
  { id: "projects", label: "Projects", title: "Projects | Ooi Yong Wee" },
  { id: "skills", label: "Skills", title: "Skills | Ooi Yong Wee" },
  { id: "contact", label: "Contact", title: "Contact | Ooi Yong Wee" },
];

const readRoute = () => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return PAGES.some((page) => page.id === id) ? id : "home";
};

/**
 * Minimal hash router. Hash URLs work on GitHub Pages without any server
 * rewrites, and plain <a href="#projects"> links switch pages with no extra
 * code. Unknown hashes fall back to the home page.
 */
export function useRoute() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}
