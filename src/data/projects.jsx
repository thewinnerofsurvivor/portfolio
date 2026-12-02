// Featured projects, shown as case studies on the Projects page and as the
// first cards in the Portfolio Gallery.

export const projects = [
  {
    id: "stock-screener",
    label: "Full-stack · AI integration",
    title: "Stock Screener Web Application",
    description:
      "A full-stack stock screening platform that helps users find investment opportunities using objective financial metrics such as market capitalisation and dividend yield, then adds AI-generated context for the companies they shortlist.",
    points: [
      <>Built with <strong>React</strong> on the front end and a <strong>Node.js / Express</strong> API backed by <strong>MySQL</strong>.</>,
      <>Integrated <strong>Yahoo Finance</strong> data ingestion with automated database updates for prices, market cap, dividend history and financial statements.</>,
      <>Implemented <strong>AI-powered recommendations</strong> that analyse shortlisted companies using recent news, growth outlook and investment rationale.</>,
    ],
    tags: ["React", "Node.js", "Express", "MySQL", "AI / LLM"],
    // Short version and tech stack for the Portfolio Gallery card.
    summary:
      "A stock screening platform that filters companies by market cap, P/E and dividend yield, then adds AI-generated context for the ones you shortlist.",
    tech: ["React", "JavaScript", "Node.js", "Express", "MySQL", "AI / LLM"],
    carouselLabel: "Stock Screener app screenshots",
    slides: [
      {
        src: `${import.meta.env.BASE_URL}images/projects/stock-screener/stock-screener-login.png`,
        alt: "Stock Screener welcome-back login page with email and password fields and Google and Microsoft sign-in options",
        width: 1382,
        height: 766,
        caption: "Sign in: access saved screeners and watchlists",
      },
      {
        src: `${import.meta.env.BASE_URL}images/projects/stock-screener/stock-screener-results.png`,
        alt: "Stock screener results table with market-cap and P/E filters, company names, valuations and dividend yields",
        width: 1380,
        height: 762,
        caption: "Screener: filter and review stock results",
      },
      {
        src: `${import.meta.env.BASE_URL}images/projects/stock-screener/stock-screener-advanced-filters.png`,
        alt: "Advanced filter settings for market capitalization and P/E ratio, with range sliders and matching-stock counts",
        width: 1380,
        height: 752,
        caption: "Advanced filters: refine valuation criteria",
      },
      {
        src: `${import.meta.env.BASE_URL}images/projects/stock-screener/stock-screener-dashboard.png`,
        alt: "Stock Screener dashboard ranking companies by exchange, ticker, market capitalization, P/E ratio and dividend",
        width: 1355,
        height: 767,
        caption: "Dashboard: compare ranked stock opportunities",
      },
    ],
  },
  {
    id: "meod-farms",
    label: "Team project · Business automation",
    title: "Meod Farms Order-to-Fulfilment Web Application",
    description:
      "A scalable web application for Meod Farms that tracks customer orders from placement through to fulfilment, pulling information from an external database to improve day-to-day operational efficiency.",
    points: [
      <>Developed with <strong>Python</strong>, <strong>Jinja2</strong> templating and <strong>HTML</strong>.</>,
      <>Integrated <strong>payment APIs</strong> and <strong>inventory systems</strong> to automate workflows and reduce manual intervention.</>,
      <>Collaborated in a cross-functional team, resolving conflicts and integrating each member's components into one final solution.</>,
    ],
    tags: ["Python", "Jinja2", "HTML", "Payment APIs", "Teamwork"],
    summary:
      "A team-built order-to-fulfilment app for Meod Farms that tracks orders from checkout to delivery, with payment and inventory integrations.",
    tech: ["Python", "Jinja2", "HTML", "REST APIs"],
    carouselLabel: "Meod Farms app screenshots",
    slides: [
      {
        src: `${import.meta.env.BASE_URL}images/projects/meod-farms/meod-home.webp`,
        alt: "Meod Farms home page with a banner, this week's promotional bundle boxes and top subcategories",
        width: 826,
        height: 441,
        caption: "Home: weekly promotions & subcategories",
      },
      {
        src: `${import.meta.env.BASE_URL}images/projects/meod-farms/meod-products.webp`,
        alt: "Product listing page with a search bar, category filters, sorting options and a grid of vegetables",
        width: 827,
        height: 437,
        caption: "Catalogue: search, filter & sort",
      },
      {
        src: `${import.meta.env.BASE_URL}images/projects/meod-farms/meod-product-detail.webp`,
        alt: "Product detail page for Meod Jin Bao Cai with a description, quantity selector and related products",
        width: 827,
        height: 437,
        caption: "Product page: quantity & recommendations",
      },
      {
        src: `${import.meta.env.BASE_URL}images/projects/meod-farms/meod-checkout.webp`,
        alt: "Checkout page with a shipping information form beside the cart, which flags items with insufficient stock",
        width: 827,
        height: 432,
        caption: "Checkout: shipping form with live stock checks",
      },
    ],
  },
];
