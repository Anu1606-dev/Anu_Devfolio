
import { useMemo, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Sparkles,
  ExternalLink,
  Film,
  Users,
  ShoppingBag,
  HeartPulse,
  MapPin,
  Gamepad2,
  Cloud,
  Wallet,
  Globe2,
  Layers,
} from 'lucide-react'
import { Link } from 'react-router'

type Category =
  | 'All'
  | 'Full Stack'
  | 'Cloud & AI'
  | 'Frontend'
  | 'Experiments'

type Project = {
  number: string
  name: string
  categories: Exclude<Category, 'All'>[]
  description: string
  technologies: string[]
  route?: string
  liveUrl?: string
  githubLinks: { label: string; url: string }[]
  accent: string
  featured?: boolean
  label: string
}

const projects: Project[] = [
  {
    number: '01',
    name: 'Nexora',
    categories: ['Cloud & AI', 'Full Stack'],
    description:
      'An operational intelligence platform combining service monitoring, incident management and retrieval-augmented AI investigation to turn operational signals into actionable insights.',
    technologies: [
      'React',
      'Node.js',
      'Python',
      'FastAPI',
      'Gemini AI',
      'Docker',
      'Prometheus',
    ],
    route: '/projects/nexora',
    liveUrl: 'https://nexora-28s.pages.dev/',
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/Nexora' },
    ],
    accent: 'project-nexora',
    label: 'CLOUD + AI',
  },
  {
    number: '02',
    name: 'CodeAtlas',
    categories: ['Full Stack', 'Cloud & AI'],
    description:
      'A GitHub codebase intelligence assistant that connects repositories, understands code structure and provides streaming, citation-grounded answers with real file and line references.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'MongoDB Atlas',
      'RAG',
      'Gemini',
      'Redis',
      'BullMQ',
    ],
    route: '/projects/codeatlas',
    liveUrl: 'https://code-atlas-blue.vercel.app/chat',
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/CodeAtlas' },
    ],
    accent: 'project-codeatlas',
    label: 'AI + DEVELOPER TOOLS',
  },
  {
    number: '03',
    name: 'DevTinder',
    categories: ['Full Stack'],
    description:
      'A deployed developer networking platform featuring skill-based discovery, GitHub-verified identities, real-time chat, connection workflows, moderation, referrals and premium payments.',
    technologies: [
      'React',
      'Redux Toolkit',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.io',
      'AWS',
      'Razorpay',
    ],
    route: '/projects/devtinder',
    liveUrl: 'http://3.26.26.82/',
    githubLinks: [
      {
        label: 'Frontend',
        url: 'https://github.com/Anu1606-dev/DevTinder-Frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/Anu1606-dev/DevTinder-Backend',
      },
    ],
    accent: 'project-devtinder',
    label: 'FULL STACK + REAL TIME',
  },
  {
    number: '04',
    name: 'SnapSpend',
    categories: ['Full Stack', 'Cloud & AI'],
    description:
      'An AI-powered personal finance application that scans receipts, extracts structured expense data, answers spending questions and tracks budgets using real user data.',
    technologies: [
      'React',
      'Redux Toolkit',
      'Firebase',
      'Firestore',
      'Gemini Vision',
      'Function Calling',
      'Recharts',
    ],
    route: '/projects/snapspend',
    liveUrl: 'https://snapspend-71ef5.web.app/',
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/SnapSpend' },
    ],
    accent: 'project-snapspend',
    label: 'AI + PERSONAL FINANCE',
  },
  {
    number: '05',
    name: 'NetflixGPT',
    categories: ['Full Stack', 'Cloud & AI'],
    description:
      'A Netflix-inspired streaming application with an AI movie assistant, streamed Gemini responses, function calling, image-based movie search and persistent user experiences.',
    technologies: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'Firebase',
      'Firestore',
      'Gemini',
      'TMDB',
      'GitHub Actions',
    ],
    liveUrl: 'https://netflixgpt-a03a2.web.app/',
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/NetflixGPT' },
    ],
    accent: 'project-netflixgpt',
    label: 'AI + STREAMING',
  },
  {
    number: '06',
    name: 'BuyMore Commerce Dashboard',
    categories: ['Full Stack', 'Frontend'],
    description:
      'A responsive commerce dashboard implemented as a custom WordPress plugin, with dynamic product content, interactive filters, account menus and a REST API.',
    technologies: [
      'PHP',
      'WordPress',
      'JavaScript',
      'HTML',
      'CSS',
      'REST API',
    ],
    githubLinks: [
      {
        label: 'GitHub',
        url: 'https://github.com/Anu1606-dev/buymore-commerce-dashboard',
      },
    ],
    accent: 'project-buymore',
    label: 'WORDPRESS + COMMERCE',
  },
  {
    number: '07',
    name: 'Cloud + AI Engineering Labs',
    categories: ['Cloud & AI'],
    description:
      'A practical engineering lab documenting Linux, AWS, networking, Docker, scripting, automation and cloud infrastructure exercises through hands-on implementation.',
    technologies: [
      'Linux',
      'AWS',
      'Docker',
      'Python',
      'Bash',
      'Networking',
      'Automation',
    ],
    githubLinks: [
      {
        label: 'GitHub',
        url: 'https://github.com/Anu1606-dev/cloud-devops-ai-labs',
      },
    ],
    accent: 'project-cloudlabs',
    label: 'CLOUD ENGINEERING',
  },
  {
    number: '08',
    name: 'VitalMove',
    categories: ['Frontend'],
    description:
      'A responsive physiotherapy and rehabilitation website with service discovery, interactive sections, appointment enquiries and a working contact form.',
    technologies: [
      'React',
      'JavaScript',
      'Vite',
      'React Router',
      'CSS',
      'Formspree',
    ],
    liveUrl: 'https://vitalmove-web.vercel.app/',
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/VitalMove' },
    ],
    accent: 'project-vitalmove',
    label: 'RESPONSIVE WEB DESIGN',
  },
  {
    number: '09',
    name: 'Cinema Finder',
    categories: ['Frontend'],
    description:
      'A React-based cinema discovery application using Leaflet maps, with an interaction and state-management fix for map marker behaviour.',
    technologies: ['React', 'JavaScript', 'Leaflet', 'Maps'],
    githubLinks: [
      {
        label: 'GitHub',
        url: 'https://github.com/Anu1606-dev/cinema-finder-bugfix',
      },
    ],
    accent: 'project-cinema',
    label: 'MAPS + INTERACTIVITY',
  },
  {
    number: '10',
    name: 'Apple Vision Pro Landing Page',
    categories: ['Frontend'],
    description:
      'An Apple Vision Pro-inspired landing page experiment featuring a modern product presentation, smooth animations and scroll-driven visual effects.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Scroll Animations'],
    githubLinks: [
      {
        label: 'GitHub',
        url: 'https://github.com/Anu1606-dev/AppleVisionPro-LandingPage',
      },
    ],
    accent: 'project-apple',
    label: 'UI + INTERACTION',
  },
  {
    number: '11',
    name: 'Ray-Ban Landing Page',
    categories: ['Frontend'],
    description:
      'A redesigned Ray-Ban landing page exploring modern visual storytelling, interactive elements and animated product presentation.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Shery.js'],
    githubLinks: [
      {
        label: 'GitHub',
        url: 'https://github.com/Anu1606-dev/redesigned-RayBan-landing-page',
      },
    ],
    accent: 'project-rayban',
    label: 'CREATIVE FRONTEND',
  },
  {
    number: '12',
    name: 'DuoStudio Landing Page',
    categories: ['Frontend'],
    description:
      'An interactive creative-agency landing page with smooth scrolling, scroll-triggered transitions and polished visual interactions.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'ScrollTrigger'],
    liveUrl: 'https://anu1606-dev.github.io/DuoStudio-landing-page/',
    githubLinks: [
      {
        label: 'GitHub',
        url: 'https://github.com/Anu1606-dev/DuoStudio-landing-page',
      },
    ],
    accent: 'project-duostudio',
    label: 'GSAP + ANIMATION',
  },
  {
    number: '13',
    name: 'X Frontpage UI',
    categories: ['Frontend'],
    description:
      'A responsive Twitter/X-inspired interface recreation focused on layout, navigation, feed presentation and utility-first styling.',
    technologies: ['HTML', 'Tailwind CSS'],
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/X-frontpage-ui' },
    ],
    accent: 'project-x',
    label: 'UI RECREATION',
  },
  {
    number: '14',
    name: 'Amazon Frontpage',
    categories: ['Frontend'],
    description:
      'A recreation of the Amazon front page, focusing on product layout, visual hierarchy and basic navigation.',
    technologies: ['HTML', 'CSS'],
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/Amazon_Frontpage' },
    ],
    accent: 'project-amazon',
    label: 'FRONTEND PRACTICE',
  },
  {
    number: '15',
    name: 'LittleBlog',
    categories: ['Frontend'],
    description:
      'A responsive blog homepage experiment with a clean content layout and a modern visual presentation.',
    technologies: ['HTML', 'CSS', 'Responsive Design'],
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/LittleBlog' },
    ],
    accent: 'project-blog',
    label: 'WEB DESIGN',
  },
  {
    number: '16',
    name: 'A Secret Question',
    categories: ['Experiments', 'Frontend'],
    description:
      'A tiny playful web experience featuring an interactive love-themed interface, animated buttons and a little surprise.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Animation'],
    liveUrl: 'https://anu1606-dev.github.io/a-secret-question/',
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/a-secret-question' },
    ],
    accent: 'project-secret',
    label: 'INTERACTIVE MICRO PROJECT',
  },
  {
    number: '17',
    name: 'Rock Paper Scissors',
    categories: ['Experiments'],
    description:
      'A simple interactive browser game with player choices, computer-generated moves and win, lose and draw outcomes.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Game Logic'],
    githubLinks: [
      {
        label: 'GitHub',
        url: 'https://github.com/Anu1606-dev/Rock-Paper-scissors-game',
      },
    ],
    accent: 'project-game',
    label: 'JAVASCRIPT GAME',
  },
  {
    number: '18',
    name: 'Tic Tac Toe',
    categories: ['Experiments'],
    description:
      'A two-player browser game featuring interactive gameplay, turn handling and horizontal, vertical and diagonal win conditions.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Game Logic'],
    githubLinks: [
      { label: 'GitHub', url: 'https://github.com/Anu1606-dev/TicTacToe-game' },
    ],
    accent: 'project-game',
    label: 'JAVASCRIPT GAME',
  },
]

const filters: Category[] = [
  'All',
  'Full Stack',
  'Cloud & AI',
  'Frontend',
  'Experiments',
]

function ProjectIcon({ name }: { name: string }) {
  if (name === 'Nexora') return <Sparkles size={42} />
  if (name === 'CodeAtlas') return <Code2 size={42} />
  if (name === 'DevTinder') return <Users size={42} />
  if (name === 'SnapSpend') return <Wallet size={42} />
  if (name === 'NetflixGPT') return <Film size={42} />
  if (name === 'BuyMore Commerce Dashboard') return <ShoppingBag size={42} />
  if (name === 'Cloud + AI Engineering Labs') return <Cloud size={42} />
  if (name === 'VitalMove') return <HeartPulse size={42} />
  if (name === 'Cinema Finder') return <MapPin size={42} />
  if (name.includes('Landing Page')) return <Globe2 size={42} />
  if (name.includes('Scissors') || name === 'Tic Tac Toe') {
    return <Gamepad2 size={42} />
  }
  return <Code2 size={42} />
}

export default function Projects() {
  const revealRef = useScrollReveal()
  const [activeFilter, setActiveFilter] = useState<Category>('All')

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter((project) =>
            project.categories.includes(activeFilter),
          ),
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
            From full-stack applications and AI-powered tools to creative
            frontend experiments — here's a collection of things I've
            designed, built and brought to life.
          </p>

          <div className="projects-meta mono-font">
            <span>
              <Code2 size={15} /> {projects.length} PROJECTS
            </span>
            <span>
              <Layers size={15} /> FULL STACK · CLOUD · AI · FRONTEND
            </span>
          </div>
        </header>

        <div className="projects-toolbar">
          <p className="mono-font projects-filter-label">
            EXPLORE BY CATEGORY
          </p>

          <div className="projects-filters" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`project-filter ${
                  activeFilter === filter ? 'active' : ''
                }`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div ref={revealRef} className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.name}
              className={`project-card gsap-reveal surface-card ${
                project.accent
              } ${project.featured ? 'project-card-featured' : ''}`}
            >
              <div className="project-card-top">
                <span className="project-number mono-font">
                  /{project.number}
                </span>
                <span className="project-category mono-font">
                  {project.label}
                </span>
              </div>

              <div className="project-art" aria-hidden="true">
                <div className="project-art-orbit orbit-one" />
                <div className="project-art-orbit orbit-two" />
                <div className="project-art-core">
                  <ProjectIcon name={project.name} />
                </div>
                <span className="project-art-caption mono-font">
                  {project.name.toUpperCase()}
                </span>
              </div>

              <div className="project-card-content">
                <h2 className="display-font">{project.name}</h2>
                <p>{project.description}</p>

                <div className="project-tech-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.route && (
                    <Link
                      to={project.route}
                      className="project-action-button project-action-case"
                    >
                      Case study <ArrowUpRight size={17} />
                    </Link>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-button project-action-live"
                    >
                      Live demo <ExternalLink size={15} />
                    </a>
                  )}

                  {project.githubLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-button project-action-github"
                    >
                      <Code2 size={15} /> {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <p className="projects-empty">
            No projects found in this category yet.
          </p>
        )}

        <div className="projects-bottom-note">
          <span className="mono-font">MORE IDEAS ARE BREWING</span>
          <ArrowDownRight size={20} />
        </div>
      </div>
    </main>
  )
}
