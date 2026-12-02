import Hero from "../components/Hero.jsx";
import { projects, techCounts } from "../data.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

// Counted from data.js, so they stay correct as projects are added.
const STATS = [
  { value: projects.length, label: "Projects" },
  { value: techCounts.length, label: "Technologies" },
  { value: projects.filter((p) => !p.featured).length, label: "Course assignments" },
];

export default function Home() {
  useDocumentTitle("Ooi Yong Wee | Portfolio");
  return <Hero stats={STATS} />;
}
