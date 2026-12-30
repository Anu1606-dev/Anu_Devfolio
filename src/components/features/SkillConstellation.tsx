import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Braces,
  Code2,
  Database,
  Cloud,
  BrainCircuit,
  Wrench,
  Sparkles,
  ArrowUpRight,
  X,
} from 'lucide-react'

const categories = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Cloud',
  'AI',
  'Languages',
  'Tools',
] as const

type Category = (typeof categories)[number]

type Skill = {
  name: string
  category: Exclude<Category, 'All'>
  level: string
  description: string
  application: string
  featured?: boolean
}

const skills: Skill[] = [
  {
    name: 'React.js',
    category: 'Frontend',
    level: 'Hands-on experience',
    description: 'Building component-based user interfaces and interactive web applications.',
    application: 'Used across portfolio and full-stack projects.',
    featured: true,
  },
  {
    name: 'JavaScript',
    category: 'Languages',
    level: 'Hands-on experience',
    description: 'Working with modern JavaScript, asynchronous operations, functions and application logic.',
    application: 'Core language for frontend and backend development.',
    featured: true,
  },
  {
    name: 'HTML5',
    category: 'Frontend',
    level: 'Working knowledge',
    description: 'Structuring accessible and semantic web pages.',
    application: 'Used to build the structure of web interfaces.',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    level: 'Hands-on experience',
    description: 'Styling responsive interfaces, layouts, transitions and animations.',
    application: 'Used throughout the portfolio and web projects.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 'Working knowledge',
    description: 'Creating responsive interfaces using utility-first styling.',
    application: 'Used for rapid UI development.',
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    level: 'Currently strengthening',
    description: 'Learning and applying static typing, interfaces and typed React components.',
    application: 'Used in the portfolio codebase.',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    level: 'Hands-on experience',
    description: 'Building server-side application logic with JavaScript.',
    application: 'Used in full-stack projects and API development.',
    featured: true,
  },
  {
    name: 'Express.js',
    category: 'Backend',
    level: 'Hands-on experience',
    description: 'Creating backend routes, middleware and REST API endpoints.',
    application: 'Used with Node.js in full-stack applications.',
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    level: 'Working knowledge',
    description: 'Working with HTTP methods, request-response flows and API integration.',
    application: 'Used to connect frontend applications with backend services.',
  },
  {
    name: 'Python',
    category: 'Languages',
    level: 'Foundational knowledge',
    description: 'Using Python for programming fundamentals and AI-related project components.',
    application: 'Used in the Nexora AI engine.',
  },
  {
    name: 'Java',
    category: 'Languages',
    level: 'Foundational knowledge',
    description: 'Understanding object-oriented programming and core programming concepts.',
    application: 'Academic and problem-solving practice.',
  },
  {
    name: 'C / C++',
    category: 'Languages',
    level: 'Foundational knowledge',
    description: 'Programming fundamentals, data structures and problem-solving concepts.',
    application: 'Academic learning and coding practice.',
  },
  {
    name: 'MongoDB',
    category: 'Database',
    level: 'Hands-on experience',
    description: 'Working with document-oriented data models and database operations.',
    application: 'Used in MERN-based projects.',
    featured: true,
  },
  {
    name: 'MongoDB Atlas',
    category: 'Database',
    level: 'Project experience',
    description: 'Working with managed MongoDB databases and Atlas Vector Search.',
    application: 'Used in the CodeAtlas project.',
  },
  {
    name: 'SQL',
    category: 'Database',
    level: 'Foundational knowledge',
    description: 'Understanding relational data, queries and database fundamentals.',
    application: 'Academic learning and database practice.',
  },
  {
    name: 'AWS',
    category: 'Cloud',
    level: 'Foundational knowledge',
    description: 'Exploring cloud infrastructure and core AWS concepts.',
    application: 'Cloud learning and infrastructure exploration.',
  },
  {
    name: 'Docker',
    category: 'Cloud',
    level: 'Project experience',
    description: 'Using containers to package and run application services.',
    application: 'Used in the Nexora development environment.',
  },
  {
    name: 'Linux',
    category: 'Cloud',
    level: 'Working knowledge',
    description: 'Working with the Linux command line and development environment.',
    application: 'Used in the WSL Ubuntu development workflow.',
  },
  {
    name: 'Gemini API',
    category: 'AI',
    level: 'Project experience',
    description: 'Integrating Gemini models into application workflows.',
    application: 'Used for incident analysis and receipt intelligence.',
    featured: true,
  },
  {
    name: 'RAG',
    category: 'AI',
    level: 'Project experience',
    description: 'Exploring retrieval-augmented generation to ground AI responses in relevant context.',
    application: 'Implemented in the Nexora and CodeAtlas projects.',
  },
  {
    name: 'Vector Search',
    category: 'AI',
    level: 'Project experience',
    description: 'Working with embeddings and semantic retrieval of relevant information.',
    application: 'Used with MongoDB Atlas Vector Search and FastEmbed.',
  },
  {
    name: 'Git',
    category: 'Tools',
    level: 'Hands-on experience',
    description: 'Managing source code and tracking changes with version control.',
    application: 'Used across personal and collaborative projects.',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    level: 'Hands-on experience',
    description: 'Hosting repositories and working with branches, commits and project documentation.',
    application: 'Used to maintain and share project source code.',
  },
  {
    name: 'Postman',
    category: 'Tools',
    level: 'Working knowledge',
    description: 'Testing API endpoints and inspecting request-response behaviour.',
    application: 'Used during backend development.',
  },
  {
    name: 'Figma',
    category: 'Tools',
    level: 'Working knowledge',
    description: 'Exploring interface layouts, wireframes and visual design workflows.',
    application: 'Used for UI/UX planning.',
  },
]

const categoryIcons: Record<Exclude<Category, 'All'>, typeof Code2> = {
  Frontend: Code2,
  Backend: Braces,
  Database,
  Cloud,
  AI: BrainCircuit,
  Languages: Braces,
  Tools: Wrench,
}

const categoryColors: Record<Exclude<Category, 'All'>, string> = {
  Frontend: 'skill-node-purple',
  Backend: 'skill-node-pink',
  Database: 'skill-node-peach',
  Cloud: 'skill-node-blue',
  AI: 'skill-node-green',
  Languages: 'skill-node-yellow',
  Tools: 'skill-node-lavender',
}

export default function SkillConstellation() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [selectedSkill, setSelectedSkill] = useState<Skill>(skills[0])
  const detailCardRef = useRef<HTMLElement>(null)
  const previousSkillRef = useRef(selectedSkill.name)

  // On smaller screens, bring the updated details into view.
  useEffect(() => {
    if (previousSkillRef.current === selectedSkill.name) return

    previousSkillRef.current = selectedSkill.name

    if (window.matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() => {
        detailCardRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
      })
    }
  }, [selectedSkill.name])

  const visibleSkills = useMemo(
    () =>
      activeCategory === 'All'
        ? skills
        : skills.filter((skill) => skill.category === activeCategory),
    [activeCategory],
  )

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category)

    if (category !== 'All') {
      const firstSkill = skills.find((skill) => skill.category === category)
      if (firstSkill) setSelectedSkill(firstSkill)
    }
  }

  const SelectedIcon = categoryIcons[selectedSkill.category]

  return (
    <section className="skill-constellation" aria-label="Interactive skills constellation">
      <div className="constellation-heading">
        <div>
          <p className="constellation-kicker mono-font">
            <Sparkles size={14} /> EXPLORE MY TOOLKIT
          </p>
          <h2 className="display-font">A constellation of skills.</h2>
          <p className="constellation-description">
            Select a category, then choose a technology to view its details
            and where I've applied it below.
          </p>
        </div>

        <div className="constellation-count">
          <span>{visibleSkills.length.toString().padStart(2, '0')}</span>
          <small>SKILLS SHOWN</small>
        </div>
      </div>

      <div className="constellation-filters" role="group" aria-label="Filter skills by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`constellation-filter ${activeCategory === category ? 'is-active' : ''}`}
            onClick={() => handleCategoryChange(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="constellation-layout">
        <div className="constellation-board">
          <div className="constellation-board-top">
            <span className="mono-font">SKILL NETWORK</span>
            <span className="constellation-live">
              <span /> INTERACTIVE
            </span>
          </div>

          <div className="constellation-orbit constellation-orbit-one" />
          <div className="constellation-orbit constellation-orbit-two" />
          <div className="constellation-glow constellation-glow-one" />
          <div className="constellation-glow constellation-glow-two" />

          <div className="constellation-nodes">
            {visibleSkills.map((skill, index) => {
              const isSelected = selectedSkill.name === skill.name

              return (
                <button
                  type="button"
                  key={skill.name}
                  className={`constellation-node ${categoryColors[skill.category]} ${isSelected ? 'is-selected' : ''} ${skill.featured ? 'is-featured' : ''}`}
                  onClick={() => setSelectedSkill(skill)}
                  aria-pressed={isSelected}
                  aria-label={`${skill.name}, ${skill.category}. Select for details.`}
                  style={{ animationDelay: `${(index % 8) * 45}ms` }}
                >
                  <span className="node-sparkle" />
                  <span>{skill.name}</span>
                  {skill.featured && <Sparkles size={11} className="node-featured-icon" />}
                </button>
              )
            })}
          </div>

          <div className="constellation-board-footer mono-font">
            <span>SELECT A TECHNOLOGY TO VIEW ITS DETAILS BELOW</span>
            <span>{visibleSkills.length} NODES</span>
          </div>
        </div>

        <aside
          ref={detailCardRef}
          className="skill-detail-card"
          aria-live="polite"
          aria-label={`Details for ${selectedSkill.name}`}
        >
          <div className="skill-detail-top">
            <span className="mono-font">SKILL SPOTLIGHT</span>
            <button
              type="button"
              className="skill-detail-close"
              onClick={() => setSelectedSkill(skills[0])}
              aria-label="Reset selected skill"
              title="Reset selection"
            >
              <X size={15} />
            </button>
          </div>

          <div
            className="skill-detail-content"
            key={selectedSkill.name}
          >
            <div className={`skill-detail-icon ${categoryColors[selectedSkill.category]}`}>
              <SelectedIcon size={25} />
            </div>

            <p className="skill-detail-category mono-font">
              {selectedSkill.category}
            </p>

            <h3 className="display-font">{selectedSkill.name}</h3>

            <span className="skill-level">
              <span />
              {selectedSkill.level}
            </span>

            <p className="skill-detail-description">
              {selectedSkill.description}
            </p>

            <div className="skill-detail-divider" />

            <p className="skill-application-label mono-font">
              WHERE I'VE USED IT
            </p>
            <p className="skill-application">
              {selectedSkill.application}
            </p>

            <div className="skill-detail-hint">
              <ArrowUpRight size={15} />
              <span>Choose another node to explore more.</span>
            </div>
          </div>
        </aside>
      </div>

      <div className="constellation-legend">
        <span><i className="legend-dot legend-purple" /> Frontend</span>
        <span><i className="legend-dot legend-pink" /> Backend</span>
        <span><i className="legend-dot legend-peach" /> Database</span>
        <span><i className="legend-dot legend-blue" /> Cloud</span>
        <span><i className="legend-dot legend-green" /> AI</span>
        <span><i className="legend-dot legend-yellow" /> Languages & tools</span>
      </div>
    </section>
  )
}
