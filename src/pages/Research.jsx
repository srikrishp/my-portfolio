import { ArrowUpRight, ExternalLink, BookOpen, Microscope } from "lucide-react";
import "./Research.css";

const techniques = [
  {
    number: "01",
    title: "Principal Component Analysis",
    description:
      "Reduces high-dimensional LiDAR features while retaining important information."
  },
  {
    number: "02",
    title: "Grey Relational Analysis",
    description:
      "Enables adaptive camera-LiDAR sensor weighting under changing environmental conditions."
  },
  {
    number: "03",
    title: "Taguchi Optimization",
    description:
      "Optimizes Kalman Filter parameters while reducing the number of experiments."
  }
];

const results = [
  { value: "97.8%", label: "Tracking accuracy" },
  { value: "94.2%", label: "Occlusion robustness" },
  { value: "38.5%", label: "Lower processing latency" },
  { value: "99.35%", label: "Feature dimensionality reduction" }
];

function Research() {
  return (
    <main className="research-page">

      <section className="research-hero">
        <p className="section-tag">RESEARCH & PUBLICATIONS</p>

        <h1>
          Research driven by <span>curiosity.</span>
        </h1>

        <p>
          Exploring intelligent systems and practical applications
          of artificial intelligence through research and innovation.
        </p>
      </section>

      <section className="publication-section">

        <div className="publication-label">
          <BookOpen size={19} />
          <span>MY PUBLICATION</span>
        </div>

        <article className="publication-card">

          <div className="publication-top">
            <span className="publication-badge">
              Published Research Paper
            </span>
            <span className="publication-year">2026</span>
          </div>

          <h2>
            AI-Based Multi-Sensor Object Tracking System with
            Grey Relational Analysis and Principal Component Optimization
          </h2>

          <p className="publication-journal">
            International Journal of Computing and Artificial Intelligence
            · Volume 7, Issue 6 · Pages 01–06
          </p>

          <div className="publication-divider" />

          <p className="publication-subheading">Authors</p>
          <p className="publication-authors">
            NV Maheshbabu Talupula, Durga Sai Pranav Talupula,
            <strong> Sruthi Puppala</strong>
          </p>

          <p className="publication-subheading">Abstract</p>
          <p className="publication-abstract">
            This paper presents an optimized multi-sensor object tracking
            framework integrating Principal Component Analysis (PCA),
            Grey Relational Analysis (GRA), and Taguchi methods for
            Kalman Filter parameter optimization. The framework combines
            dimensionality reduction, adaptive sensor fusion and parameter
            optimization for camera-LiDAR tracking in autonomous and
            industrial applications.
          </p>

          <div className="publication-topics">
            <span>Computer Vision</span>
            <span>Sensor Fusion</span>
            <span>Artificial Intelligence</span>
            <span>Object Tracking</span>
            <span>LiDAR</span>
          </div>

          <a
            className="paper-link"
            href="https://doi.org/10.33545/27076571.2026.v7.i6a.328"
            target="_blank"
            rel="noreferrer"
          >
            Read Research Paper
            <ExternalLink size={17} />
          </a>

          <p className="publication-doi">
            DOI: 10.33545/27076571.2026.v7.i6a.328
          </p>

        </article>
      </section>

      <section className="research-methodology">
        <div className="research-section-heading">
          <p className="section-tag">RESEARCH METHODOLOGY</p>
          <h2>Inside the <span>approach.</span></h2>
          <p>
            The paper integrates three optimization techniques
            within a multi-sensor tracking framework.
          </p>
        </div>

        <div className="methodology-grid">
          {techniques.map((item) => (
            <article className="methodology-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="research-results">
        <div className="research-section-heading">
          <p className="section-tag">EXPERIMENTAL FINDINGS</p>
          <h2>Research in <span>numbers.</span></h2>
          <p>
            Results reported in the paper's experimental evaluation,
            compared with basic fusion.
          </p>
        </div>

        <div className="results-grid">
          {results.map((result) => (
            <article className="result-card" key={result.label}>
              <h3>{result.value}</h3>
              <p>{result.label}</p>
            </article>
          ))}
        </div>

        <p className="results-note">
          These figures represent the results reported by the paper's
          authors and are not individual performance claims.
        </p>
      </section>

      <section className="research-closing">
        <Microscope size={30} />
        <h2>Always learning. Always exploring.</h2>
        <p>
          Interested in artificial intelligence, machine learning
          and building technology that solves meaningful problems.
        </p>
        <a
          href="https://doi.org/10.33545/27076571.2026.v7.i6a.328"
          target="_blank"
          rel="noreferrer"
        >
          Explore the publication <ArrowUpRight size={18} />
        </a>
      </section>

    </main>
  );
}

export default Research;
