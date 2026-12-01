import { ArrowUpIcon } from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">&copy; <span id="year">{new Date().getFullYear()}</span> Ooi Yong Wee. All rights reserved.</p>
        <nav aria-label="Footer">
          <ul className="footer__links">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <a href="#home" className="footer__top" aria-label="Back to top">
          <ArrowUpIcon />
        </a>
      </div>
    </footer>
  );
}
