import { useEffect } from "react";

/**
 * Fades `.reveal` elements in as they scroll into view, staggered within each
 * section. Once an element's reveal finishes, the `reveal` class is removed so
 * the element's own transitions (e.g. card hover effects) take over again.
 * Pass the current route so newly loaded pages get picked up too.
 */
export function useReveal(route) {
  useEffect(() => {
    const reveals = [...document.querySelectorAll(".reveal")];
    const cleanups = [];

    const revealer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );

    const counters = new Map();
    reveals.forEach((el) => {
      const group = el.closest("section") || document.body;
      const i = counters.get(group) || 0;
      counters.set(group, i + 1);
      el.style.transitionDelay = `${Math.min(i * 90, 540)}ms`;

      const done = (e) => {
        if (e.target !== el || e.propertyName !== "opacity") return;
        el.classList.remove("reveal", "is-visible");
        el.style.transitionDelay = "";
        el.removeEventListener("transitionend", done);
      };
      el.addEventListener("transitionend", done);
      cleanups.push(() => el.removeEventListener("transitionend", done));
      revealer.observe(el);
    });

    return () => {
      revealer.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [route]);
}
