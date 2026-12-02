import { useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import { useReveal } from "./hooks/useReveal.js";

// Before React Router, pages lived at #hashes (e.g. /portfolio/#projects).
// Keep those old links working by sending them to the matching route.
const LEGACY_HASHES = { projects: "/projects", skills: "/about", contact: "/contact" };

/** Shared page shell: the nav and footer stay put while <Outlet /> swaps pages. */
export default function Layout() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const mainRef = useRef(null);
  const firstRender = useRef(true);
  useReveal(pathname);

  useEffect(() => {
    const target = LEGACY_HASHES[hash.slice(1)];
    if (pathname === "/" && target) navigate(target, { replace: true });
  }, [pathname, hash, navigate]);

  // On every page change after the first: start at the top, and move focus to
  // the new content so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      {/* Lets the nav turn solid once the page scrolls past its top */}
      <span className="scroll-sentinel" aria-hidden="true"></span>
      <Nav />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <div className="page" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  );
}
