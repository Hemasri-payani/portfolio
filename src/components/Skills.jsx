import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-heading"><span>02</span><h2>Technical Skills</h2></div>
      <p className="section-subtitle">Technologies orbiting my engineering stack.</p>
      <div className="skills-universe">
        <div className="orbit orbit-1" />
        <div className="orbit orbit-2" />
        <div className="orbit orbit-3" />
        <div className="solar-core">
          <div className="core-glow" />
          <div className="core-content"><span>CORE</span><strong>CSE</strong><small>ENGINEERING</small></div>
        </div>
        {skills.map((skill, index) => (
          <div className="skill-planet" key={skill} style={{ "--i": index }}>
            <div className="planet-dot" /><span>{skill}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
