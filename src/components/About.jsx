export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section-heading"><span>01</span><h2>About Me</h2></div>
      <div className="about-grid">
        <div className="about-text">
          <p className="highlight">I’m Computer Science Engineering student specializing in Artificial Intelligence & Machine Learning.</p>
          <p>I’m I am a passionate about becoming a Full-Stack Developer, with a strong interest in backend engineering, database management, and intelligent application development.

My technical interests revolve around building scalable applications, developing efficient server-side systems, and designing structured data solutions. I am exploring backend development with Node.js and its frameworks, alongside relational and NoSQL databases such as MySQL and MongoDB.</p>
          <p>I am understanding how applications work beyond their interfaces — from backend logic and API development to database architecture and data management. My goal is to combine strong programming fundamentals, backend expertise, and AI-driven capabilities to build efficient, reliable, and intelligent software solutions.</p>
          <a href="#contact" className="text-link">Let's connect →</a>
        </div>
        <div className="about-stats">
          <div className="stat-card"><strong>3rd</strong><span>B.Tech Year</span></div>
          <div className="stat-card"><strong>9.52</strong><span>CGPA</span></div>
          <div className="stat-card"><strong>4</strong><span>Featured Projects</span></div>
          <div className="stat-card"><strong>∞</strong><span>Learning & Growing</span></div>
        </div>
      </div>
    </section>
  );
}
