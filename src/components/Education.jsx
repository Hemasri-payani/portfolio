import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section className="section education-section">
      <div className="section-heading"><span>05</span><h2>Education</h2></div>
      <div className="education-card">
        <div className="education-icon">🎓</div>
        <div>
          <span className="education-period">{education.period}</span>
          <h3>{education.degree}</h3>
          <p><strong>{education.institution}</strong></p>
          <p>{education.description}</p>
        </div>
      </div>
    </section>
  );
}
