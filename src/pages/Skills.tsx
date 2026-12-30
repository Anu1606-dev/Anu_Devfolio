import {
  Braces,
  Code2,
  Database,
  Cloud,
  BrainCircuit,
  Wrench,
  Sparkles,
} from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import SkillConstellation from '../components/features/SkillConstellation'

const skillGroups = [
  {
    title: 'Programming Languages',
    subtitle: 'The foundations I work with',
    icon: Braces,
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C', 'C++'],
    accent: 'skills-lavender',
  },
  {
    title: 'Frontend Development',
    subtitle: 'Creating interactive experiences',
    icon: Code2,
    skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Responsive Design'],
    accent: 'skills-pink',
  },
  {
    title: 'Backend Development',
    subtitle: 'Application logic and APIs',
    icon: Wrench,
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Postman'],
    accent: 'skills-peach',
  },
  {
    title: 'Databases',
    subtitle: 'Working with structured data',
    icon: Database,
    skills: ['MongoDB', 'MongoDB Atlas', 'SQL'],
    accent: 'skills-green',
  },
  {
    title: 'Cloud & AI',
    subtitle: 'Exploring intelligent infrastructure',
    icon: Cloud,
    skills: ['AWS Basics', 'Docker', 'Linux', 'Gemini AI', 'RAG', 'Vector Search'],
    accent: 'skills-blue',
  },
  {
    title: 'Tools & Workflow',
    subtitle: 'Building and collaborating',
    icon: BrainCircuit,
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Canva'],
    accent: 'skills-yellow',
  },
]

export default function Skills() {
  const revealRef = useScrollReveal()

  return (
    <main className="skills-page section-padding">
      <div className="container">
        <header className="skills-heading">
          <p className="skills-eyebrow mono-font">
            <Sparkles size={15} /> MY TECH TOOLKIT
          </p>

          <h1 className="display-font skills-title">
            Skills & <span className="text-gradient">Technologies.</span>
          </h1>

          <p className="skills-intro">
            A growing collection of technologies, tools and concepts I use
            while learning, experimenting and bringing ideas to life.
          </p>
        </header>

        <SkillConstellation />

        <section className="skills-overview">
          <div className="skills-overview-heading">
            <p className="mono-font">THE BIG PICTURE</p>
            <h2 className="display-font">My technical toolkit.</h2>
            <span>A quick overview of the areas I explore and work with.</span>
          </div>

          <div ref={revealRef} className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon

              return (
                <article
                  className={`skills-card gsap-reveal surface-card ${group.accent}`}
                  key={group.title}
                >
                  <div className="skills-card-top">
                    <div className="skills-icon">
                      <Icon size={23} />
                    </div>
                    <span className="skills-index mono-font">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="display-font">{group.title}</h3>
                  <p className="skills-subtitle">{group.subtitle}</p>

                  <div className="skills-list">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="skills-bottom">
          <div className="skills-bottom-icon">
            <Sparkles size={21} />
          </div>
          <div>
            <h2 className="display-font">Currently growing.</h2>
            <p>
              Technology keeps evolving, and so do I. I'm continuously
              strengthening my fundamentals and exploring cloud, AI and
              automation.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
