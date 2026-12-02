// All portfolio content lives here as plain data, so pages and components only
// decide how it looks. Every project gets a detail page at /projects/:id, and
// its `tech` entries become filter buttons on the Projects page automatically.

const img = (path) => `${import.meta.env.BASE_URL}images/projects/${path}`;

export const COURSE_SITE = "https://thewinnerofsurvivor.github.io/web-programming/";

export const profile = {
  name: "Ooi Yong Wee",
  initials: "OYW",
  // To show a photo, put it in public/images/ and set e.g. photo: "images/me.jpg".
  photo: null,
  role: "Web Developer",
  bio: [
    "I'm a web developer who turns ideas into fast, accessible and thoughtfully designed websites and applications, from the first layout sketch to a polished product that people enjoy using.",
    "I care about semantic markup, responsive layouts that feel natural on any screen, and clean, maintainable code. I'm always learning new tools and techniques so I can contribute across the full stack.",
  ],
  education: [
    {
      school: "Gachon University",
      detail: "Web Programming (K0126_002): HTML, CSS, JavaScript, APIs, accessibility and React",
      period: "2026",
    },
  ],
};

export const projects = [
  // ---------- Featured projects ----------
  {
    id: "stock-screener",
    featured: true,
    category: "Featured · Full-stack & AI",
    title: "Stock Screener Web Application",
    summary:
      "A stock screening platform that filters companies by market cap, P/E and dividend yield, then adds AI-generated context for the ones you shortlist.",
    description:
      "A full-stack stock screening platform that helps users find investment opportunities using objective financial metrics such as market capitalisation and dividend yield, then adds AI-generated context for the companies they shortlist.",
    points: [
      "Built with React on the front end and a Node.js / Express API backed by MySQL.",
      "Integrated Yahoo Finance data ingestion with automated database updates for prices, market cap, dividend history and financial statements.",
      "Implemented AI-powered recommendations that analyse shortlisted companies using recent news, growth outlook and investment rationale.",
    ],
    tech: ["React", "JavaScript", "Node.js", "Express", "MySQL", "AI / LLM"],
    slides: [
      {
        src: img("stock-screener/stock-screener-login.png"),
        alt: "Stock Screener welcome-back login page with email and password fields and Google and Microsoft sign-in options",
        width: 1382,
        height: 766,
        caption: "Sign in: access saved screeners and watchlists",
      },
      {
        src: img("stock-screener/stock-screener-results.png"),
        alt: "Stock screener results table with market-cap and P/E filters, company names, valuations and dividend yields",
        width: 1380,
        height: 762,
        caption: "Screener: filter and review stock results",
      },
      {
        src: img("stock-screener/stock-screener-advanced-filters.png"),
        alt: "Advanced filter settings for market capitalization and P/E ratio, with range sliders and matching-stock counts",
        width: 1380,
        height: 752,
        caption: "Advanced filters: refine valuation criteria",
      },
      {
        src: img("stock-screener/stock-screener-dashboard.png"),
        alt: "Stock Screener dashboard ranking companies by exchange, ticker, market capitalization, P/E ratio and dividend",
        width: 1355,
        height: 767,
        caption: "Dashboard: compare ranked stock opportunities",
      },
    ],
  },
  {
    id: "meod-farms",
    featured: true,
    category: "Featured · Team project",
    title: "Meod Farms Order-to-Fulfilment Web Application",
    summary:
      "A team-built order-to-fulfilment app for Meod Farms that tracks orders from checkout to delivery, with payment and inventory integrations.",
    description:
      "A scalable web application for Meod Farms that tracks customer orders from placement through to fulfilment, pulling information from an external database to improve day-to-day operational efficiency.",
    points: [
      "Developed with Python, Jinja2 templating and HTML.",
      "Integrated payment APIs and inventory systems to automate workflows and reduce manual intervention.",
      "Collaborated in a cross-functional team, resolving conflicts and integrating each member's components into one final solution.",
    ],
    tech: ["Python", "Jinja2", "HTML", "REST APIs"],
    slides: [
      {
        src: img("meod-farms/meod-home.webp"),
        alt: "Meod Farms home page with a banner, this week's promotional bundle boxes and top subcategories",
        width: 826,
        height: 441,
        caption: "Home: weekly promotions & subcategories",
      },
      {
        src: img("meod-farms/meod-products.webp"),
        alt: "Product listing page with a search bar, category filters, sorting options and a grid of vegetables",
        width: 827,
        height: 437,
        caption: "Catalogue: search, filter & sort",
      },
      {
        src: img("meod-farms/meod-product-detail.webp"),
        alt: "Product detail page for Meod Jin Bao Cai with a description, quantity selector and related products",
        width: 827,
        height: 437,
        caption: "Product page: quantity & recommendations",
      },
      {
        src: img("meod-farms/meod-checkout.webp"),
        alt: "Checkout page with a shipping information form beside the cart, which flags items with insufficient stock",
        width: 827,
        height: 432,
        caption: "Checkout: shipping form with live stock checks",
      },
    ],
  },

  // ---------- Coursework (live on the course site) ----------
  {
    id: "random-joke-fetcher",
    category: "Week 6 · Fetching data",
    title: "Random Joke Fetcher",
    summary:
      "Pulls random jokes from a public API with a category picker, plus a saved-favourites list with one-click copy.",
    points: [
      "Fetches jokes with the Fetch API and async/await.",
      "A category selector chooses the kind of joke to load.",
      "Favourite jokes are saved to a list, each with a copy button.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"],
    href: `${COURSE_SITE}Week%206/assignment_random_joke_fetcher.html`,
  },
  {
    id: "mini-pokedex",
    category: "Week 6 · Fetching data",
    title: "Mini Pokédex",
    summary:
      "Look up any Pokémon by name or number, or roll a random one, to see its height and weight, then build a team of up to six.",
    points: [
      "Searches PokéAPI by name or Pokédex number, with a random button.",
      "Shows each Pokémon's height and weight.",
      "Lets you build a team of up to six Pokémon.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"],
    href: `${COURSE_SITE}Week%206/assignment_pokeapi_pokedex.html`,
  },
  {
    id: "country-explorer",
    category: "Week 6 · Fetching data",
    title: "Country Explorer",
    summary:
      "Search countries by name or region and compare flags, capitals, population and area in a sortable table, with a favourites list.",
    points: [
      "Search by country name or browse a whole region.",
      "Results appear in a sortable table of flag, capital, population and area.",
      "Uses REST Countries v5 with a domain-restricted key, after the v3.1 endpoint was retired.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"],
    href: `${COURSE_SITE}Week%206/assignment_countries_explorer.html`,
  },
  {
    id: "open-library-explorer",
    category: "Week 7 · API explorer",
    title: "API Explorer: Open Library",
    summary:
      "Search Open Library by title, author or subject, with cover art and a “Load more” button for paginated results.",
    points: [
      "Search by anything, title, author or subject.",
      "Shows cover art for each result.",
      "A “Load more” button pages through results, with no API key needed.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"],
    href: `${COURSE_SITE}Week%207/assignment_api_explorer_open_library.html`,
  },
  {
    id: "registration-form",
    category: "Week 8 · Forms & validation",
    title: "Student Registration Form",
    summary:
      "A registration form with JavaScript validation: a 9-digit student ID, a school email address, and a password-strength rule with confirmation.",
    points: [
      "Validates full name, a 9-digit student ID and a Gachon email address.",
      "Password rule: at least 8 characters, one uppercase letter and one number.",
      "Confirm password must match before the form submits.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Forms"],
    href: `${COURSE_SITE}Week%208/week8_2/assignment_registration_form.html`,
  },
  {
    id: "accessibility-audit",
    category: "Week 9 · Accessibility",
    title: "Lighthouse Accessibility Audit",
    summary:
      "Fixed five failing Lighthouse audits on this portfolio, from render-blocking resources to low contrast, taking Performance from 93 to 100 and Accessibility from 96 to 100.",
    points: [
      "Fixed render-blocking resources, forced reflows, unminified JavaScript, long request chains and low contrast.",
      "Lighthouse Performance went from 93 to 100.",
      "Lighthouse Accessibility went from 96 to 100, meeting WCAG AA contrast.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Accessibility"],
    href: `${COURSE_SITE}Week%209/week9_1/assignment_accessibility_audit.html`,
  },
  {
    id: "portfolio-deployment",
    category: "Week 10 · Deployment",
    title: "Accessible Portfolio Deployment",
    summary:
      "Deployed this portfolio to GitHub Pages and worked through a six-point accessibility checklist: landmarks, responsive layout, an accessible theme toggle, alt text and WCAG AA contrast.",
    points: [
      "Deployed the portfolio to GitHub Pages with a documented commit history.",
      "Semantic landmarks, responsive CSS and a dark/light toggle using aria-pressed.",
      "Lighthouse Accessibility 100, descriptive alt text and WCAG AA contrast.",
    ],
    tech: ["HTML", "CSS", "Accessibility", "Git"],
    href: `${COURSE_SITE}Week%2010/week10_2/assignment_portfolio_deployment.html`,
  },
  {
    id: "shopping-cart",
    category: "Week 12 · React state",
    title: "Interactive Shopping Cart",
    summary:
      "A cart whose parent component owns the state and passes add and remove callbacks down to its children, with quantities and a running total.",
    points: [
      "The ShoppingCart parent owns the cart items in state.",
      "Add and remove callbacks are passed down to ProductList.",
      "CartPanel shows quantities and a total that is recalculated on every render.",
    ],
    tech: ["React", "JavaScript"],
    href: `${COURSE_SITE}Week%2012/week12_1/shopping_cart.html`,
  },
  {
    id: "github-user-lookup",
    category: "Week 12 · React effects",
    title: "GitHub User Lookup",
    summary:
      "A debounced search that fetches GitHub profiles as you type, with loading and error states, and cancels stale requests with AbortController.",
    points: [
      "Waits 500 ms after typing stops before searching (debounce).",
      "Fetches the GitHub users API with loading, error and profile states.",
      "Cleans up with clearTimeout and AbortController so stale requests never win.",
    ],
    tech: ["React", "JavaScript", "REST APIs"],
    href: `${COURSE_SITE}Week%2012/week12_2/github_lookup.html`,
  },
  {
    id: "weather-dashboard",
    category: "Week 12 · React effects",
    title: "Weather Dashboard",
    summary:
      "Pick a city, coordinates or your current location to load an Open-Meteo forecast. An effect refetches when the location changes and aborts outdated requests.",
    points: [
      "Choose a city, enter coordinates, or use the browser's location.",
      "A useEffect keyed on latitude and longitude fetches the Open-Meteo forecast.",
      "Loading and error states, with outdated requests aborted.",
      "Built from WeatherDashboard, LocationForm, WeatherCard and ForecastList components.",
    ],
    tech: ["React", "JavaScript", "REST APIs"],
    href: `${COURSE_SITE}Week%2012/week12_2/weather_dashboard.html`,
  },
  {
    id: "profile-editor",
    category: "Week 13 · React forms",
    title: "Student Profile Editor",
    summary:
      "A profile form built from controlled components with one shared change handler, validation, a live bio counter, a photo picker using useRef, and a preview card on save.",
    points: [
      "Every field is controlled by one form object and one handleChange.",
      "The photo input is read through useRef, since file inputs can't be controlled.",
      "Validation returns an errors object, and the bio has a live character counter.",
      "Saving shows a Profile Preview card.",
    ],
    tech: ["React", "JavaScript", "Forms"],
    href: `${COURSE_SITE}Week%2013/week13_1/profile_editor.html`,
  },
];

/** Every technology used across the projects with how often, most-used first. */
export const techCounts = (() => {
  const counts = new Map();
  projects.forEach((p) => p.tech.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
})();
