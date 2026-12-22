import { useMemo, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { ArrowDownRight, ArrowUpRight, Code2, Layers3, Sparkles } from 'lucide-react'
import { Link } from 'react-router'

type Category = 'All' | 'Full Stack' | 'Cloud & AI' | 'Web App'

type Project = {
  number: string
  name: string
  category: Exclude<Category, 'All'>
  description: string
  technologies: string[]
  route: string
  accent: string
  featured?: boolean
  label: string
}

const projects: Project[] = [
  {
    number: '01',
    name: 'Nexora',
    category: 'Cloud & AI',
    description:
      'An AI-powered incident intelligence platform that turns operational signals into actionable insights.',
    technologies: ['React', 'Node.js', 'Python', 'Gemini AI', 'Docker'],
    route: '/projects/nexora',
    accent: 'project-nexora',
    featured: true,
    label: 'Cloud + AI',
  },
  {
    number: '02',
    name: 'CodeAtlas',
    category: 'Cloud & AI',
    description:
      'Explore and understand GitHub codebases through a conversational, retrieval-augmented AI experience.',
    technologies: ['React', 'MongoDB Atlas', 'RAG', 'Vector Search'],
    route: '/projects/codeatlas',
    accent: 'project-codeatlas',
    label: 'AI + Developer Tools',
  },
  {
    number: '03',
    name: 'DevTinder',
    category: 'Full Stack',
    description:
      'A developer networking platform designed to help developers discover and connect with each other.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    route: '/projects/devtinder',
    accent: 'project-devtinder',
    label: 'Full Stack',
  },
  {
    number: '04',
    name: 'SnapSpend',
    category: 'Web App',
    description:
      'A personal finance application focused on making expense tracking and spending insights easier to manage.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    route: '/projects/snapspend',
    accent: 'project-snapspend',
    label: 'Personal Finance',
  },
]

const filters: Category[] = ['All', 'Full Stack', 'Cloud & AI', 'Web App']

export default function Projects() {
  const revealRef = useScrollReveal()
  const [activeFilter, setActiveFilter] = useState<Category>('All')

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  return (
    <main className="projects-page section-padding">
      <div className="container">
        <header className="projects-heading">
          <div className="projects-eyebrow mono-font">
            <Sparkles size={15} />
            A LITTLE BIT OF WHAT I BUILD
          </div>

          <h1 className="display-font projects-title">
            Selected <span className="text-gradient">Projects.</span>
          </h1>

          <p className="projects-intro">
            Ideas, experiments and solutions brought to life with code.
            From full-stack applications to cloud and AI-powered experiences.
          </p>

          <div className="projects-meta mono-font">
            <span><Code2 size={15} /> {projects.length} PROJECTS</span>
            <span><Layers3 size={15} /> FULL STACK · CLOUD · AI</span>
          </div>
        </header>

        <div className="projects-toolbar">
          <p className="mono-font projects-filter-label">EXPLORE BY CATEGORY</p>
          <div className="projects-filters" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`project-filter ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div  ref={revealRef} className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.name}
              className={`project-card gsap-reveal surface-card ${project.accent} ${
                project.featured ? 'project-card-featured' : ''
              }`}
            >
              <div className="project-card-top">
                <span className="project-number mono-font">/{project.number}</span>
                <span className="project-category mono-font">{project.label}</span>
              </div>

              <div className="project-art" aria-hidden="true">
                <div className="project-art-orbit orbit-one" />
                <div className="project-art-orbit orbit-two" />
                <div className="project-art-core">
                  {project.name === 'Nexora' && <Sparkles size={42} />}
                  {project.name === 'CodeAtlas' && <Code2 size={42} />}
                  {project.name === 'DevTinder' && <Layers3 size={42} />}
                  {project.name === 'SnapSpend' && <span>₹</span>}
                </div>
                <span className="project-art-caption mono-font">{project.name.toUpperCase()}</span>
              </div>

              <div className="project-card-content">
                <h2 className="display-font">{project.name}</h2>
                <p>{project.description}</p>

                <div className="project-tech-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <Link to={project.route} className="project-view-link">
                  Explore project <ArrowUpRight size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <p className="projects-empty">No projects found in this category yet.</p>
        )}

        <div className="projects-bottom-note">
          <span className="mono-font">MORE IDEAS ARE BREWING</span>
          <ArrowDownRight size={20} />
        </div>
      </div>
    </main>
  )
}
