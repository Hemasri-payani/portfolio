import { portfolio } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer>
      <div>© {new Date().getFullYear()} {portfolio.name}</div>
      <div>Built with React ⚛</div>
    </footer>
  );
}
