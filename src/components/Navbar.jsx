import { portfolio } from "../data/portfolioData";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">{portfolio.initials}<span>.</span></a>
      <div className="nav-links">
        {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
      </div>
      <a href="#contact" className="nav-button">Let's Talk</a>
    </nav>
  );
}
