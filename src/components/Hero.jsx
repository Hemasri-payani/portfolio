import { portfolio } from "../data/portfolioData";

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <div className="availability"><span />Open to learning and opportunities</div>
        <p className="small-title">HELLO, I'M</p>
        <h1>{portfolio.firstName}<br /><span>{portfolio.lastName}</span></h1>
        <h2>{portfolio.role}<span className="divider">|</span>{portfolio.specialization}</h2>
        <p className="hero-description">
          Computer Science (AI & ML) undergraduate aspiring to become a Full-Stack Developer, focused on backend engineering and database technologies, while exploring AI-driven solutions and data analytics to build scalable, intelligent applications.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="primary-button">View My Work <span>↗</span></a>
          <a href="#contact" className="secondary-button">Contact Me</a>
        </div>
        <div className="social-links">
          <a href={portfolio.github} aria-label="GitHub" target="_blank" rel="noreferrer">GH</a>
          <a href={portfolio.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a>
          <a href={`mailto:${portfolio.email}`} aria-label="Email">@</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="glow" />
        <div className="code-card">
          <div className="window-bar"><span /><span /><span /></div>
          <div className="code-content">
            <p><span className="purple">const</span> <span className="blue">student</span> = {'{'}</p>
            <p className="indent">name: <span className="green">"{portfolio.name}"</span>,</p>
            <p className="indent">year: <span className="green">"B.Tech 3rd Year"</span>,</p>
            <p className="indent">branch: <span className="green">"CSE(AIML)"</span>,</p>
            <p className="indent">location: <span className="green">"{portfolio.location}"</span></p>
            <p>{'}'};</p>
            <br />
            <p><span className="purple">while</span> (<span className="blue">learning</span>) {'{'}</p>
            <p className="indent"><span className="blue">practice</span>();</p>
            <p className="indent"><span className="blue">build</span>();</p>
            <p className="indent"><span className="blue">grow</span>();</p>
            <p>{'}'}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
