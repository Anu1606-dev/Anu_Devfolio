import { ArrowUpRight, GraduationCap, Code2, Cloud, Sparkles } from 'lucide-react'

const milestones = [
  {
    period: '2022 — 2026',
    title: 'B.Tech in Information Technology',
    place: 'Guru Nanak Institute of Technology · Kolkata',
    description:
      'Built a foundation in computer science, programming, databases, operating systems and networking while exploring software development.',
    icon: GraduationCap,
    tag: 'ACADEMICS',
  },
  {
    period: 'Hands-on development',
    title: 'From concepts to applications',
    place: 'Full-stack development',
    description:
      'Applied my learning through projects using React, JavaScript, Node.js, Express and MongoDB, focusing on building practical and user-friendly applications.',
    icon: Code2,
    tag: 'BUILDING',
  },
  {
    period: 'Exploring new possibilities',
    title: 'Cloud + AI',
    place: 'Automation · AI integration · Infrastructure',
    description:
      'Exploring how cloud technologies, AI-powered tools and automation can work together to solve real-world engineering problems.',
    icon: Cloud,
    tag: 'EXPLORATION',
  },
  {
    period: 'What comes next',
    title: 'Always learning, always building',
    place: 'The journey continues',
    description:
      'Working towards becoming a versatile engineer by strengthening my technical foundation, learning new tools and building meaningful projects.',
    icon: Sparkles,
    tag: 'GROWTH',
  },
]

export default function Journey() {
  return (
    <main className="journey-page section-padding">
      <div className="container">
        <header className="journey-heading">
          <p className="journey-eyebrow mono-font">A LITTLE ABOUT MY PATH</p>
          <h1 className="display-font journey-title">
            My Engineering <span className="text-gradient">Journey.</span>
          </h1>
          <p className="journey-intro">
            Every project, every challenge and every new concept has been
            another step forward. Here's a glimpse of that journey.
          </p>
        </header>

        <section className="journey-timeline" aria-label="Education and learning journey">
          {milestones.map((item, index) => {
            const Icon = item.icon

            return (
              <article className="journey-item" key={item.title}>
                <div className="journey-marker">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>

                <div className="journey-card surface-card">
                  <div className="journey-card-top">
                    <span className="journey-period mono-font">{item.period}</span>
                    <span className="journey-tag mono-font">{item.tag}</span>
                  </div>

                  <div className="journey-card-body">
                    <div className="journey-icon">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h2 className="display-font">{item.title}</h2>
                      <p className="journey-place">{item.place}</p>
                      <p className="journey-description">{item.description}</p>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </section>

        <section className="journey-note">
          <div className="journey-note-icon">
            <Sparkles size={22} />
          </div>
          <div>
            <p className="mono-font journey-note-label">A NOTE TO MYSELF</p>
            <h2 className="display-font">Progress over perfection.</h2>
            <p>
              I believe in learning by doing, staying curious and getting a
              little better with every build.
            </p>
          </div>
          <ArrowUpRight className="journey-note-arrow" size={24} />
        </section>
      </div>
    </main>
  )
}
