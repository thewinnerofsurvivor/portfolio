// Everything shown in the Portfolio Gallery: the featured projects plus
// selected coursework from the web-programming course site. Add an object to
// `coursework` to add a card; its `tech` entries become filter buttons
// automatically.

import { projects } from "./projects.jsx";

const COURSE_SITE = "https://thewinnerofsurvivor.github.io/web-programming/";

export const courseSiteUrl = COURSE_SITE;

const coursework = [
  {
    id: "random-joke-fetcher",
    category: "Week 6 · Fetching data",
    title: "Random Joke Fetcher",
    description:
      "Pulls random jokes from a public API with a category picker, plus a saved-favourites list with one-click copy.",
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"],
    path: "Week%206/assignment_random_joke_fetcher.html",
  },
  {
    id: "mini-pokedex",
    category: "Week 6 · Fetching data",
    title: "Mini Pokédex",
    description:
      "Look up any Pokémon by name or number, or roll a random one, to see its height and weight, then build a team of up to six.",
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"],
    path: "Week%206/assignment_pokeapi_pokedex.html",
  },
  {
    id: "country-explorer",
    category: "Week 6 · Fetching data",
    title: "Country Explorer",
    description:
      "Search countries by name or region and compare flags, capitals, population and area in a sortable table, with a favourites list.",
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"],
    path: "Week%206/assignment_countries_explorer.html",
  },
  {
    id: "open-library-explorer",
    category: "Week 7 · API explorer",
    title: "API Explorer: Open Library",
    description:
      "Search Open Library by title, author or subject, with cover art and a “Load more” button for paginated results.",
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"],
    path: "Week%207/assignment_api_explorer_open_library.html",
  },
  {
    id: "registration-form",
    category: "Week 8 · Forms & validation",
    title: "Student Registration Form",
    description:
      "A registration form with JavaScript validation: a 9-digit student ID, a school email address, and a password-strength rule with confirmation.",
    tech: ["HTML", "CSS", "JavaScript", "Forms"],
    path: "Week%208/week8_2/assignment_registration_form.html",
  },
  {
    id: "accessibility-audit",
    category: "Week 9 · Accessibility",
    title: "Lighthouse Accessibility Audit",
    description:
      "Fixed five failing Lighthouse audits on this portfolio, from render-blocking resources to low contrast, taking Performance from 93 to 100 and Accessibility from 96 to 100.",
    tech: ["HTML", "CSS", "JavaScript", "Accessibility"],
    path: "Week%209/week9_1/assignment_accessibility_audit.html",
  },
  {
    id: "portfolio-deployment",
    category: "Week 10 · Deployment",
    title: "Accessible Portfolio Deployment",
    description:
      "Deployed this portfolio to GitHub Pages and worked through a six-point accessibility checklist: landmarks, responsive layout, an accessible theme toggle, alt text and WCAG AA contrast.",
    tech: ["HTML", "CSS", "Accessibility", "Git"],
    path: "Week%2010/week10_2/assignment_portfolio_deployment.html",
  },
  {
    id: "shopping-cart",
    category: "Week 12 · React state",
    title: "Interactive Shopping Cart",
    description:
      "A cart whose parent component owns the state and passes add and remove callbacks down to its children, with quantities and a running total.",
    tech: ["React", "JavaScript"],
    path: "Week%2012/week12_1/shopping_cart.html",
  },
  {
    id: "github-user-lookup",
    category: "Week 12 · React effects",
    title: "GitHub User Lookup",
    description:
      "A debounced search that fetches GitHub profiles as you type, with loading and error states, and cancels stale requests with AbortController.",
    tech: ["React", "JavaScript", "REST APIs"],
    path: "Week%2012/week12_2/github_lookup.html",
  },
  {
    id: "weather-dashboard",
    category: "Week 12 · React effects",
    title: "Weather Dashboard",
    description:
      "Pick a city, coordinates or your current location to load an Open-Meteo forecast. An effect refetches when the location changes and aborts outdated requests.",
    tech: ["React", "JavaScript", "REST APIs"],
    path: "Week%2012/week12_2/weather_dashboard.html",
  },
  {
    id: "profile-editor",
    category: "Week 13 · React forms",
    title: "Student Profile Editor",
    description:
      "A profile form built from controlled components with one shared change handler, validation, a live bio counter, a photo picker using useRef, and a preview card on save.",
    tech: ["React", "JavaScript", "Forms"],
    path: "Week%2013/week13_1/profile_editor.html",
  },
];

export const galleryProjects = [
  ...projects.map((project) => ({
    id: project.id,
    category: "Featured project",
    title: project.title,
    description: project.summary,
    tech: project.tech,
    caseStudyId: `case-${project.id}`,
  })),
  ...coursework.map(({ path, ...project }) => ({ ...project, href: COURSE_SITE + path })),
];
