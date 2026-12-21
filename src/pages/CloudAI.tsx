import { useState } from 'react'
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Server,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router'

const architecture = [
  {
    id: 'dashboard',
    title: 'Frontend Dashboard',
    detail: 'A React and Vite dashboard presents system health, incidents and AI investigation results.',
    technologies: ['React', 'Vite', 'TypeScript'],
    icon: Code2,
  },
  {
    id: 'api',
    title: 'Incident API',
    detail: 'The Node.js and Express service manages incident data, simulation controls and API endpoints.',
    technologies: ['Node.js', 'Express', 'REST APIs'],
    icon: Server,
  },
  {
    id: 'ai',
    title: 'AI Engine',
    detail: 'A FastAPI service combines Gemini with retrieval-augmented context to help investigate incidents.',
    technologies: ['Python', 'FastAPI', 'Gemini', 'FastEmbed'],
    icon: BrainCircuit,
  },
  {
    id: 'monitoring',
    title: 'Monitoring',
    detail: 'Prometheus collects application metrics and Grafana provides monitoring dashboards.',
    technologies: ['Prometheus', 'Grafana'],
    icon: Activity,
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    detail: 'Docker Compose brings the application services and monitoring stack together for local development.',
    technologies: ['Docker', 'Docker Compose'],
    icon: Cloud,
  },
]

const workflows = [
  {
    id: 'nexora',
    name: 'Nexora',
    category: 'INCIDENT INTELLIGENCE',
    description: 'AI-assisted investigation of simulated service incidents.',
    steps: [
      ['01', 'Incident signal', 'An application incident is detected or simulated.'],
      ['02', 'Context retrieval', 'Relevant troubleshooting knowledge is retrieved from the runbooks.'],
      ['03', 'AI analysis', 'Gemini analyses the incident with the retrieved context.'],
      ['04', 'Investigation result', 'The dashboard displays possible causes, checks and runbook references.'],
    ],
    technologies: ['Gemini', 'RAG', 'FastEmbed', 'FastAPI'],
    route: '/projects/nexora',
  },
  {
    id: 'codeatlas',
    name: 'CodeAtlas',
    category: 'CODEBASE INTELLIGENCE',
    description: 'Conversational exploration of GitHub repositories.',
    steps: [
      ['01', 'Connect repository', 'A developer connects a GitHub repository.'],
      ['02', 'Understand structure', 'Repository files are organised into function and class chunks.'],
      ['03', 'Retrieve context', 'Relevant code context is searched using MongoDB Atlas Vector Search.'],
      ['04', 'Grounded response', 'Gemini returns streaming answers with file and line references.'],
    ],
    technologies: ['Gemini', 'MongoDB Atlas', 'Vector Search', 'Redis', 'BullMQ'],
    route: '/projects/codeatlas',
  },
  {
    id: 'snapspend',
    name: 'SnapSpend',
    category: 'FINANCIAL AI',
    description: 'AI-assisted extraction of expense information from receipt photos.',
    steps: [
      ['01', 'Upload receipt', 'The user provides a receipt photo.'],
      ['02', 'Vision processing', 'Gemini vision extracts merchant, amount, date and category.'],
      ['03', 'Review details', 'The user confirms the extracted information.'],
      ['04', 'Save expense', 'Firebase and Cloud Firestore support the expense data workflow.'],
    ],
    technologies: ['Gemini Vision', 'Firebase Auth', 'Cloud Firestore'],
    route: '/projects/snapspend',
  },
]

export default function CloudAI() {
  const [activeLayer, setActiveLayer] = useState('ai')
  const [activeWorkflow, setActiveWorkflow] = useState('nexora')

  const selectedLayer =
    architecture.find((layer) => layer.id === activeLayer) ?? architecture[0]

  const selectedWorkflow =
    workflows.find((workflow) => workflow.id === activeWorkflow) ?? workflows[0]

  const LayerIcon = selectedLayer.icon

  return (
    <main className="cloud-ai-page section-padding">
      <div className="container">
        <header className="cloud-ai-heading">
          <p className="cloud-ai-eyebrow mono-font">
            <Sparkles size={15} /> BEYOND THE APPLICATION LAYER
          </p>
          <h1 className="display-font cloud-ai-title">
            Cloud <span className="text-gradient">+</span> AI.
          </h1>
          <p className="cloud-ai-intro">
            Exploring the intersection of intelligent applications,
            cloud infrastructure and automation — through practical
            projects and hands-on experimentation.
          </p>
          <div className="cloud-ai-meta mono-font">
            <span><Cloud size={15} /> CLOUD TECHNOLOGIES</span>
            <span><BrainCircuit size={15} /> AI INTEGRATIONS</span>
            <span><Workflow size={15} /> REAL PROJECT WORKFLOWS</span>
          </div>
        </header>

        {/* Nexora architecture explorer */}
        <section className="cloud-section">
          <div className="cloud-section-heading">
            <div>
              <p className="cloud-section-eyebrow mono-font">01 / SYSTEM DESIGN</p>
              <h2 className="display-font">Explore an architecture.</h2>
              <p>How the different layers of Nexora work together.</p>
            </div>
            <span className="cloud-section-chip mono-font">NEXORA</span>
          </div>

          <div className="architecture-layout">
            <div className="architecture-flow">
              {architecture.map((layer, index) => {
                const Icon = layer.icon
                const active = activeLayer === layer.id

                return (
                  <div className="architecture-step-wrap" key={layer.id}>
                    <button
                      type="button"
                      className={`architecture-node ${active ? 'active' : ''}`}
                      onClick={() => setActiveLayer(layer.id)}
                      aria-pressed={active}
                    >
                      <span className="architecture-node-icon">
                        <Icon size={21} />
                      </span>
                      <span className="architecture-node-copy">
                        <span className="mono-font">LAYER 0{index + 1}</span>
                        <strong>{layer.title}</strong>
                      </span>
                      <ArrowUpRight size={17} />
                    </button>
                    {index !== architecture.length - 1 && (
                      <div className="architecture-connector">
                        <ArrowDown size={15} />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <article className="architecture-detail surface-card" aria-live="polite">
              <div className="architecture-detail-icon">
                <LayerIcon size={27} />
              </div>
              <p className="mono-font cloud-section-eyebrow">SELECTED COMPONENT</p>
              <h3 className="display-font">{selectedLayer.title}</h3>
              <p className="architecture-detail-description">
                {selectedLayer.detail}
              </p>
              <div className="architecture-tech">
                {selectedLayer.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <div className="architecture-detail-foot">
                <GitBranch size={16} />
                <span className="mono-font">NEXORA SYSTEM LAYER</span>
              </div>
            </article>
          </div>
        </section>

        {/* AI workflow explorer */}
        <section className="cloud-section">
          <div className="cloud-section-heading">
            <div>
              <p className="cloud-section-eyebrow mono-font">02 / INTELLIGENT WORKFLOWS</p>
              <h2 className="display-font">AI, in action.</h2>
              <p>Explore how AI fits into three of my projects.</p>
            </div>
            <span className="cloud-section-chip mono-font">AI INTEGRATION</span>
          </div>

          <div className="workflow-tabs" role="group" aria-label="Choose an AI workflow">
            {workflows.map((workflow) => (
              <button
                key={workflow.id}
                type="button"
                onClick={() => setActiveWorkflow(workflow.id)}
                className={`workflow-tab ${activeWorkflow === workflow.id ? 'active' : ''}`}
                aria-pressed={activeWorkflow === workflow.id}
              >
                {workflow.name}
              </button>
            ))}
          </div>

          <article className="workflow-panel surface-card" aria-live="polite">
            <div className="workflow-panel-heading">
              <div>
                <p className="mono-font cloud-section-eyebrow">
                  {selectedWorkflow.category}
                </p>
                <h3 className="display-font">{selectedWorkflow.name}</h3>
                <p>{selectedWorkflow.description}</p>
              </div>
              <div className="workflow-panel-icon">
                <BrainCircuit size={29} />
              </div>
            </div>

            <div className="workflow-steps">
              {selectedWorkflow.steps.map(([number, title, description], index) => (
                <div className="workflow-step" key={number}>
                  <div className="workflow-step-number mono-font">{number}</div>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                  {index !== selectedWorkflow.steps.length - 1 && (
                    <ArrowDown className="workflow-step-arrow" size={17} />
                  )}
                </div>
              ))}
            </div>

            <div className="workflow-footer">
              <div className="architecture-tech">
                {selectedWorkflow.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <Link to={selectedWorkflow.route} className="cloud-project-link">
                View project <ArrowUpRight size={17} />
              </Link>
            </div>
          </article>
        </section>

        {/* Cloud and AI concepts */}
        <section className="cloud-concepts">
          <div>
            <p className="cloud-section-eyebrow mono-font">03 / AREAS OF EXPLORATION</p>
            <h2 className="display-font">What I'm exploring.</h2>
          </div>
          <div className="cloud-concept-grid">
            <article className="cloud-concept-card">
              <Cloud size={24} />
              <h3>Cloud infrastructure</h3>
              <p>Deployment fundamentals, AWS services, Linux and containerisation.</p>
            </article>
            <article className="cloud-concept-card">
              <BrainCircuit size={24} />
              <h3>Applied AI</h3>
              <p>Gemini integrations, structured outputs, AI-assisted application workflows.</p>
            </article>
            <article className="cloud-concept-card">
              <Database size={24} />
              <h3>Retrieval systems</h3>
              <p>Embeddings, vector search and retrieval-augmented generation.</p>
            </article>
            <article className="cloud-concept-card">
              <Zap size={24} />
              <h3>Automation</h3>
              <p>Practical scripting, monitoring and repeatable engineering workflows.</p>
            </article>
          </div>
        </section>

        <section className="cloud-ai-outro">
          <div className="cloud-ai-outro-icon"><Layers3 size={23} /></div>
          <div>
            <h2 className="display-font">Learning by building.</h2>
            <p>
              These projects are part of my journey towards understanding
              how full-stack engineering, cloud systems and AI can work together.
            </p>
          </div>
          <Link to="/projects" className="cloud-project-link">
            All projects <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>
    </main>
  )
}
