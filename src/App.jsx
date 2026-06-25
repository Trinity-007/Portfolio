const projectLinks = [
  {
    title: 'E-commerce Store',
    description: 'A fullstack store with React, Node.js, and MongoDB.',
    url: 'https://e-commerce4africa.netlify.app/'
  },
  {
    title: 'Github User Finder',
    description: 'An interactive public user search and profile display.',
    url: 'https://github.com/Trinity-007'
  },
  {
    title: 'Tri_In_Unity_Memorial_University',
    description: 'A modern educational platform for students and faculty.',
    url: 'https://grand-manatee-2c177e.netlify.app/homepage'
  }
];

const skills = [
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'JavaScript',
  'TypeScript',
  'HTML & CSS',
  'Responsive Design'
];

const socialLinks = [
  {
    label: 'GitHub',
    url: 'https://github.com/Trinity-007'
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/aladesae-tosin/'
  },
  {
    label: 'Twitter',
    url: 'https://x.com/Trinitybby_007'
  },
  {
    label: 'whatsapp',
    url: 'https://wa.me/2348146974095'
  }
];

function App() {
  return (
    <main className="page-shell">
      <div className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Fullstack Web Developer • Certified</p>
          <h1>
            Aladesae Tosin A. <span className="highlight">(Trinity)</span>
          </h1>
          <p className="hero-text">
            I build modern, engaging web experiences using React, Node.js, and powerful front-end animation. Explore my projects, check out my work, and reach out by email.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="mailto:Sharkology619@gmail.com">Email Me</a>
            <a className="button secondary" href="https://docs.google.com/document/d/1QT9qEnI33xQ5KLLHg9z-4Qgm6xkdvXIz/edit" target="_blank" rel="noreferrer">Download Resume</a>
            <a className="button secondary" href="#projects">View Projects</a>
          </div>
          <div className="social-row">
            {socialLinks.map((social) => (
              <a key={social.label} className="social-link" href={social.url} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card-inner">
            <p className="hero-card-title">Let’s build something awesome together.</p>
            <p className="hero-card-detail">Responsive designs, clean code, real results.</p>
          </div>
        </div>
      </div>

      <section id="skills" className="skills-section">
        <div className="section-header">
          <p className="eyebrow">Skills</p>
          <h2>What I build with</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-pill" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="projects-section">
        <div className="section-header">
          <p className="eyebrow">Projects</p>
          <h2>Click to explore</h2>
        </div>

        <div className="project-grid">
          {projectLinks.map((project) => (
            <a
              className="project-card"
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <span className="project-link">Visit</span>
            </a>
          ))}
        </div>
      </section>

      <section className="contact-section">
        <div className="section-header">
          <p className="eyebrow">Contact</p>
          <h2>Reach out anytime</h2>
        </div>
        <div className="contact-card">
          <p>If you want to collaborate, hire me, or just say hello, send an email to:</p>
          <a className="email-link" href="mailto:Sharkology619@gmail.com">Sharkology619@gmail.com</a>
        </div>
      </section>
    </main>
  );
}

export default App;
