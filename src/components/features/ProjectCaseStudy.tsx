import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Code2,
  Layers,
  Sparkles,
  Target,
  Workflow,
  Lightbulb,
} from 'lucide-react'
import { Link } from 'react-router'

export type CaseStudyData = {
  number: string
  name: string
  eyebrow: string
  tagline: string
  overview: string
  problem: string
  solution: string
  features: { title: string; description: string }[]
  architecture: string[]
  technologies: string[]
  engineeringFocus: string[]
  liveUrl?: string
  githubLinks: { label: string; url: string }[]
  accent: string
}

export default function ProjectCaseStudy({
  project,
}: {
  project: CaseStudyData
}) {
  return (
    <main className={`case-study-page ${project.accent}`}>
      <div className="container">
        <Link to="/projects" className="case-back-link">
          <ArrowLeft size={16} /> Back to all projects
        </Link>

        <header className="case-hero">
          <div className="case-eyebrow mono-font">
            <Sparkles size={15} /> PROJECT CASE STUDY / {project.number}
          </div>

          <p className="case-category mono-font">{project.eyebrow}</p>
          <h1 className="display-font">
            {project.name}<span>.</span>
          </h1>
          <p className="case-tagline">{project.tagline}</p>
          <p className="case-overview">{project.overview}</p>

          <div className="case-actions">
            {project.liveUrl && (
              <a
                className="case-primary-link case-live-button"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore live project <ExternalLink size={16} />
              </a>
            )}
            {project.githubLinks.map((link) => (
              <a
                className="case-secondary-link case-github-button"
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 size={16} /> {link.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>

          <div className="case-hero-art">
            <div className="case-art-orbit case-orbit-one" />
            <div className="case-art-orbit case-orbit-two" />
            <div className="case-art-core">
              <Layers size={48} />
            </div>
            <span className="mono-font">BUILT WITH PURPOSE · {project.number}</span>
          </div>
        </header>

        <section className="case-section case-overview-grid">
          <article className="case-info-card">
            <span className="case-section-icon"><Target size={19} /></span>
            <p className="mono-font case-label">THE PROBLEM</p>
            <h2 className="display-font">What needed solving?</h2>
            <p>{project.problem}</p>
          </article>
          <article className="case-info-card">
            <span className="case-section-icon"><Lightbulb size={19} /></span>
            <p className="mono-font case-label">THE APPROACH</p>
            <h2 className="display-font">The solution</h2>
            <p>{project.solution}</p>
          </article>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="mono-font case-label">01 / PRODUCT CAPABILITIES</p>
            <h2 className="display-font">What it can do<span>.</span></h2>
            <p>The key capabilities and workflows represented in this project.</p>
          </div>

          <div className="case-feature-grid">
            {project.features.map((feature, index) => (
              <article className="case-feature-card" key={feature.title}>
                <span className="mono-font case-feature-number">
                  0{index + 1}
                </span>
                <h3 className="display-font">{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section case-architecture-section">
          <div className="case-section-heading">
            <p className="mono-font case-label">02 / SYSTEM DESIGN</p>
            <h2 className="display-font">How it's structured<span>.</span></h2>
            <p>A high-level view of the technologies and system flow.</p>
          </div>

          <div className="case-architecture">
            <div className="case-architecture-heading mono-font">
              <Workflow size={17} /> APPLICATION FLOW
            </div>
            <div className="case-flow">
              {project.architecture.map((item, index) => (
                <div className="case-flow-item" key={item}>
                  <span className="mono-font">{`0${index + 1}`}</span>
                  <strong>{item}</strong>
                  {index < project.architecture.length - 1 && (
                    <ArrowUpRight className="case-flow-arrow" size={17} />
                  )}
                </div>
              ))}
            </div>
            <p className="case-flow-note mono-font">
              HIGH-LEVEL CONCEPTUAL FLOW · NOT A DEPLOYMENT DIAGRAM
            </p>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="mono-font case-label">03 / ENGINEERING</p>
            <h2 className="display-font">Technical focus<span>.</span></h2>
          </div>
          <div className="case-engineering-list">
            {project.engineeringFocus.map((item) => (
              <div key={item}>
                <span><Code2 size={17} /></span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <p className="mono-font case-label">04 / TECHNOLOGY STACK</p>
            <h2 className="display-font">Tools behind the build<span>.</span></h2>
          </div>
          <div className="case-tech-list">
            {project.technologies.map((tech) => (
              <span className="mono-font" key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <section className="case-outro">
          <div>
            <p className="mono-font case-label">LIKE WHAT YOU SEE?</p>
            <h2 className="display-font">Let's build something meaningful.</h2>
            <p>Have an idea or opportunity? I'd love to connect.</p>
          </div>
          <Link to="/contact" className="case-primary-link">
            Get in touch <ArrowUpRight size={17} />
          </Link>
        </section>

        <div className="case-bottom-link">
          <Link to="/projects"><ArrowLeft size={15} /> Explore more projects</Link>
        </div>
      </div>
    </main>
  )
}
