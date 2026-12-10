import { ArrowUpRight } from "lucide-react";
import "./Projects.css";

const featuredProjects = [
  {
    number: "01",
    title: "TripMate",
    subtitle: "Travel Planning Management Platform",
    description:
      "Architected a scalable backend using FastAPI and PostgreSQL, with modular database models, schemas, routers and service layers. Implemented REST APIs and SQL-backed data schemas following system design principles.",
    technologies: [
      "Python", "FastAPI", "PostgreSQL", "REST APIs", "SQL", "OOP", "System Design"
    ],
    highlight: "Scalable Backend Architecture"
  },
  {
    number: "02",
    title: "PayFlow",
    subtitle: "Payment Management System",
    description:
      "Built a full-stack payments platform with REST APIs and a normalized database schema for transactions, customers and refunds. Developed analytics dashboards, optimized SQL queries and added automated endpoint tests.",
    technologies: [
      "React.js", "Python", "FastAPI", "PostgreSQL", "SQL", "Pytest"
    ],
    highlight: "Full-Stack Fintech Application"
  },
  {
    number: "03",
    title: "AI Interview Preparation & Evaluation Platform",
    subtitle: "AI-Powered Interview Evaluation",
    description:
      "Developed an AI-powered interview evaluation tool using NLP and Hugging Face Transformers to score candidate responses automatically. Applied prompt engineering to improve consistency across varied response formats.",
    technologies: [
      "Python", "Hugging Face", "NLP", "Semantic Similarity", "Prompt Engineering"
    ],
    highlight: "Generative AI & NLP"
  }
];

const additionalProjects = [
  {
    title: "Credit Card Fraud Detection",
    category: "Machine Learning",
    description:
      "A machine learning project focused on identifying potentially fraudulent credit card transactions.",
    technologies: ["Python", "Scikit-learn", "Pandas"]
  },
  {
    title: "Code Review Assistant Bot",
    category: "Generative AI",
    description:
      "An AI-assisted code review tool combining language models and static analysis concepts.",
    technologies: ["Python", "LLMs", "Static Analysis"]
  },
  {
    title: "Café Management System",
    category: "Full-Stack Development",
    description:
      "A web application designed to support café operations and management workflows.",
    technologies: ["Python", "Flask", "MySQL"]
  },
  {
    title: "FoodieHub",
    category: "Web Development",
    description:
      "A restaurant ordering system built around an online food ordering experience.",
    technologies: ["Web Development", "JavaScript"]
  },
  {
    title: "Portfolio Builder",
    category: "Frontend Development",
    description:
      "A web application concept for creating and presenting personal portfolios.",
    technologies: ["React", "HTML", "CSS"]
  }
];

function Projects() {
  return (
    <main className="projects-page">

      <section className="projects-hero">
        <p className="section-tag">MY WORK & PROJECTS</p>
        <h1>
          Building ideas into <span>reality.</span>
        </h1>
        <p>
          A collection of software engineering, AI and machine learning
          projects focused on solving practical problems.
        </p>
      </section>

      <section className="featured-section">
        <div className="projects-section-heading">
          <p className="section-tag">SELECTED WORK</p>
          <h2>Featured <span>projects.</span></h2>
          <p>
            Three projects highlighted in my resume, showcasing my
            work across backend engineering, fintech and AI.
          </p>
        </div>

        <div className="featured-projects-grid">
          {featuredProjects.map((project) => (
            <article className="featured-project-card" key={project.number}>
              <div className="featured-project-top">
                <span className="featured-number">{project.number}</span>
                <span className="featured-label">{project.highlight}</span>
              </div>

              <p className="featured-subtitle">{project.subtitle}</p>
              <h3>{project.title}</h3>
              <p className="featured-description">{project.description}</p>

              <div className="featured-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="featured-footer">
                <span>Featured Project</span>
                <ArrowUpRight size={20} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="additional-section">
        <div className="projects-section-heading">
          <p className="section-tag">MORE EXPLORATIONS</p>
          <h2>Other <span>projects.</span></h2>
          <p>
            More experiments and applications across web development,
            machine learning and intelligent systems.
          </p>
        </div>

        <div className="additional-projects-grid">
          {additionalProjects.map((project, index) => (
            <article className="additional-project-card" key={project.title}>
              <span className="additional-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="additional-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="additional-description">{project.description}</p>

              <div className="additional-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-closing">
        <h2>Have an interesting idea?</h2>
        <p>Let's connect and build something meaningful together.</p>
        <a href="/#contact">
          Let's Connect <ArrowUpRight size={18} />
        </a>
      </section>

    </main>
  );
}

export default Projects;

