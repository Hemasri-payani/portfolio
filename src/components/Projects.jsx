import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading"><span>03</span><h2>Featured Projects</h2></div>
      <p className="section-subtitle">A selection of academic and personal projects I have explored while learning and building practical skills.</p>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-number">0{index + 1}</div>
            <div className="project-top">
              <div className="folder">⌁</div>
              <a href={project.github} className="github-link" aria-label={`View ${project.title} source`}>↗</a>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
