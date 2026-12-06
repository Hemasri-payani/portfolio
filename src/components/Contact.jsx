import { portfolio } from "../data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-box">
        <span className="contact-label">LET'S CONNECT</span>
        <h2>Let's create something<span> meaningful.</span></h2>
        <p>Feel free to reach out to discuss projects, learning opportunities, or collaboration.</p>
        <a href={`mailto:${portfolio.email}`} className="primary-button">Email Me <span>↗</span></a>
        <div className="contact-details">
          <p><strong>Email:</strong> <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a></p>
          <p><strong>Phone:</strong> <a href={`tel:${portfolio.phone}`}>{portfolio.phone}</a></p>
          <p><strong>GitHub:</strong> <a href={portfolio.github} target="_blank" rel="noreferrer">Hemasri-payani</a></p>
          <p><strong>LinkedIn:</strong> <a href={portfolio.linkedin} target="_blank" rel="noreferrer">Hemasri Payani</a></p>
        </div>
      </div>
    </section>
  );
}
