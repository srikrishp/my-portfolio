import { ArrowUpRight, Mail } from "lucide-react";
import Navbar from "./components/Navbar";
import profilePhoto from "./assets/sruthi-profile.jpeg";
import "./App.css";
import "./HomeSections.css";

function App() {
  return (
    <div className="portfolio">
      <Navbar />

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <p className="hero-tag">WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hi, I'm <span>Sri Krishna<br />Sruthi Puppala.</span>
            </h1>

            <h2>Software Engineer | AI & ML Enthusiast</h2>

            <p className="hero-description">
              I enjoy building intelligent applications,
              solving real-world problems and exploring
              the possibilities of Artificial Intelligence
              and Software Engineering.
            </p>

            <div className="hero-buttons">
              <a href="/projects" className="primary-button">
                View My Projects <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="secondary-button">
                Let's Connect
              </a>

              <a
                href="/Sruthi-Puppala-Resume.pdf"
                download="Sruthi-Puppala-Resume.pdf"
                className="secondary-button"
              >
                Download Resume
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/srikrishp" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/sruthi-puppala-3811282b7/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="mailto:srikrishp25@gmail.com">
                <Mail size={21} />
              </a>
            </div>
          </div>

          <div className="hero-image-container">
            <img
              src={profilePhoto}
              alt="Sri Krishna Sruthi Puppala"
              className="profile-photo"
            />
            <div className="floating-label">
              AI/ML & Software Development
            </div>
          </div>
        </section>

        <section id="about" className="home-section about-section">
          <p className="section-tag">GET TO KNOW ME</p>
          <h2>About <span>Me.</span></h2>
          <p className="section-intro">
            I'm an Artificial Intelligence and Machine Learning
            undergraduate passionate about software engineering,
            data science and building practical technology solutions.
            I enjoy working across backend development, full-stack
            applications and AI-powered systems.
          </p>
          <div className="about-highlights">
            <div><strong>B.Tech</strong><span>Artificial Intelligence & ML</span></div>
            <div><strong>IIT Madras</strong><span>BS in Data Science & Applications</span></div>
            <div><strong>Developer</strong><span>Software & AI Projects</span></div>
          </div>
        </section>

        <section id="experience" className="home-section experience-section">
          <p className="section-tag">WHERE I'VE WORKED</p>
          <h2>Experience & <span>Internships.</span></h2>

          <div className="timeline">
            <article className="timeline-card">
              <span className="timeline-date">NOV 2025 – APR 2026</span>
              <h3>IBM i Intern</h3>
              <h4>Programmers.io · Remote</h4>
              <p>
                Worked with IBM i (AS/400), DB2 for i, SQL queries,
                RPGLE programs and batch-processing workflows.
              </p>
              <div className="skill-tags">
                <span>IBM i</span><span>DB2 for i</span><span>SQL</span><span>RPGLE</span>
              </div>
            </article>

            <article className="timeline-card">
              <span className="timeline-date">SEP 2025 – NOV 2025</span>
              <h3>Technical Lead Intern</h3>
              <h4>NirveonX · Remote</h4>
              <p>
                Contributed to MedzApp, a medication management platform,
                developing Python personalization logic and integrating
                REST APIs for telemedicine workflows.
              </p>
              <div className="skill-tags">
                <span>Python</span><span>REST APIs</span><span>Healthcare AI</span>
              </div>
            </article>
          </div>
        </section>

        <section id="education" className="home-section education-section">
          <p className="section-tag">MY ACADEMIC JOURNEY</p>
          <h2>Education & <span>Learning.</span></h2>

          <div className="education-grid">
            <article className="education-card">
              <span>2023 – 2027</span>
              <h3>B.Tech in Artificial Intelligence and Machine Learning</h3>
              <p>Shri Vishnu Engineering College for Women</p>
              <small>Bhimavaram, India</small>
            </article>

            <article className="education-card">
              <span>2024 – 2028</span>
              <h3>BS in Data Science and Applications</h3>
              <p>Indian Institute of Technology Madras</p>
              <small>Online</small>
            </article>
          </div>
        </section>

        <section id="skills" className="home-section skills-section">
          <p className="section-tag">WHAT I WORK WITH</p>
          <h2>Technical <span>Skills.</span></h2>

          <div className="skills-grid">
            <article className="skills-card">
              <h3>Programming</h3>
              <div className="skill-tags">
                <span>Python</span><span>Java</span><span>SQL</span>
                <span>JavaScript</span><span>OOP</span>
              </div>
            </article>

            <article className="skills-card">
              <h3>Web Technologies</h3>
              <div className="skill-tags">
                <span>React.js</span><span>Node.js</span><span>FastAPI</span>
                <span>REST APIs</span><span>HTML5</span><span>CSS3</span>
              </div>
            </article>

            <article className="skills-card">
              <h3>AI & Machine Learning</h3>
              <div className="skill-tags">
                <span>Machine Learning</span><span>Generative AI</span>
                <span>NLP</span><span>Scikit-learn</span>
                <span>TensorFlow</span><span>Keras</span>
              </div>
            </article>

            <article className="skills-card">
              <h3>Databases & Data</h3>
              <div className="skill-tags">
                <span>PostgreSQL</span><span>MySQL</span>
                <span>MongoDB</span><span>DB2 for i</span>
                <span>Pandas</span><span>NumPy</span>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="contact-preview">
          <div className="contact-inner">
            <p className="section-tag">LET'S CONNECT</p>
            <h2>Let's create something <span>meaningful.</span></h2>
            <p className="contact-description">
              Have an opportunity, an interesting idea, or just want to connect?
              I'd love to hear from you.
            </p>

            <div className="contact-options">
              <a className="contact-card" href="mailto:srikrishp25@gmail.com">
                <span className="contact-icon">✉</span>
                <span className="contact-card-text">
                  <small>EMAIL ME</small>
                  <strong>srikrishp25@gmail.com</strong>
                </span>
                <ArrowUpRight size={21} />
              </a>

              <a
                className="contact-card"
                href="https://www.linkedin.com/in/sruthi-puppala-3811282b7/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon">in</span>
                <span className="contact-card-text">
                  <small>CONNECT ON LINKEDIN</small>
                  <strong>Let's connect professionally</strong>
                </span>
                <ArrowUpRight size={21} />
              </a>
            </div>

            <p className="contact-footer">© 2026 Sri Krishna Sruthi Puppala</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;


