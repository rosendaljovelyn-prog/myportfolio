import './App.css'

function App() {
  return (
    <div className="container">
      {/* Navigation */}
      <nav>
        <div className="logo">
          <span className="logo-icon">C</span> designer<span>.</span>
        </div>
        <ul className="nav-links">
          <li><a href="#home" className="active">Home</a></li>
          <li><a href="#about">About Me</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header id="home" className="hero">
        <div className="hero-content">
          <div className="accent-line"></div>
          <h1>I'm Jovelyn Rosendal, <br />a <span className="highlight">Computer Engineering</span> Student</h1>
          <p>This website highlights my academic journey, technical skills, and projects that showcase my ability to analyze, process, and derive insights from large datasets.</p>
          <div className="hero-btns">
            <a href="#contact" className="btn-primary">contact me</a>
            <a href="#portfolio" className="btn-secondary">browse portfolio</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="circle-bg">
            <img src="picture.jpg" alt="Jovelyn Rosendal" />
          </div>
        </div>
      </header>

      {/* About Me Section */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <p>
            I am a Computer Engineering student specializing in Big Data Analytics. 
            I enjoy working with data and building simple solutions to solve problems. 
            I have learned about data processing, basic machine learning, and how systems work. 
            I am always trying to improve my skills by doing projects and learning new things. 
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-wrapper">
          <p>Core technologies I work with:</p>
          <div className="skills-grid">
            <div className="skill-item">
              <img src="https://skillicons.dev/icons?i=html" alt="HTML5" />
              <span>HTML5</span>
            </div>
            <div className="skill-item">
              <img src="https://skillicons.dev/icons?i=css" alt="CSS3" />
              <span>CSS3</span>
            </div>
            <div className="skill-item">
              <img src="https://skillicons.dev/icons?i=js" alt="JavaScript" />
              <span>JavaScript</span>
            </div>
            <div className="skill-item">
              <img src="https://skillicons.dev/icons?i=aws" alt="AWS" />
              <span>AWS</span>
            </div>
            <div className="skill-item">
              <img src="https://skillicons.dev/icons?i=mysql" alt="MySQL" />
              <span>MySQL</span>
            </div>
          </div>
        </div>
      </section>
       
      {/* Projects & Technical Portfolio */}
      <section id="portfolio" className="section">
        <h2 className="section-title">Technical Portfolio</h2>
        <div className="project-grid">
          <div className="project-card">
            <h3>AI-Powered Laundry Sorter</h3>
            <p>A smart home IoT concept utilizing automated fabric detection and sensor integration for household efficiency.</p>
          </div>
          <div className="project-card">
            <h3>StockTwits Sentiment Analysis</h3>
            <p>Data engineering project using PySpark for large-scale sentiment analysis and data transformation.</p>
          </div>
          <div className="project-card">
            <h3>3D Product Modeling</h3>
            <p>Detailed technical layouts and orthographic views designed using SketchUp for rapid prototyping.</p>
          </div>
        </div>
      </section>

      {/* Updated Contact Section */}
      <section id="contact" className="section">
        <div className="contact-card">
          <h2>let's work together</h2>
          <p>Interested in a technical collaboration or have a question about my projects?</p>
          
          <div className="contact-links">
            <a href="mailto:your-email@example.com" className="contact-link-item">
              <img src="https://skillicons.dev/icons?i=gmail" alt="Email" />
              <span>Email</span>
            </a>
            <a href="https://www.linkedin.com/in/jovelyn-rosendal/" target="_blank" rel="noreferrer" className="contact-link-item">
              <img src="https://skillicons.dev/icons?i=linkedin" alt="LinkedIn" />
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="contact-link-item">
              <img src="https://skillicons.dev/icons?i=github" alt="GitHub" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; {new Date().getFullYear()} Jovelyn Rosendal. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App