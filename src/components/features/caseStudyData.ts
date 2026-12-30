import type { CaseStudyData } from './ProjectCaseStudy'

export const caseStudies: Record<string, CaseStudyData> = {
  nexora: {
    number: '01',
    name: 'Nexora',
    eyebrow: 'CLOUD + AI / INCIDENT INTELLIGENCE',
    tagline: 'Turning operational signals into actionable intelligence.',
    overview:
      'An operational intelligence platform combining service monitoring, incident management and retrieval-augmented AI investigation.',
    problem:
      'Operational signals, service health information and incident documentation can be difficult to connect when investigating an issue. Engineers need a more structured way to move from an observed incident to useful investigation context.',
    solution:
      'Nexora brings monitoring signals, incident workflows and an AI investigation engine into one platform. Its RAG workflow retrieves relevant passages from incident documentation to support investigation.',
    features: [
      { title: 'Service monitoring', description: 'A dashboard for exploring operational signals and service health information.' },
      { title: 'Incident simulation', description: 'A way to explore incident scenarios and observe the platform response.' },
      { title: 'AI investigation', description: 'Gemini-powered investigation supported by retrieved incident documentation.' },
      { title: 'Observability stack', description: 'Prometheus and Grafana support the monitoring layer.' },
    ],
    architecture: ['React dashboard', 'Node.js API', 'FastAPI AI engine', 'Gemini + RAG retrieval', 'Incident knowledge'],
    technologies: ['React', 'Node.js', 'Express', 'Python', 'FastAPI', 'Gemini 3.5 Flash Lite', 'FastEmbed', 'Docker Compose', 'Prometheus', 'Grafana', 'GitHub Actions', 'Trivy'],
    engineeringFocus: [
      'Separated the user-facing dashboard, application API and AI engine into distinct services.',
      'Implemented retrieval-augmented investigation using FastEmbed and BAAI/bge-small-en-v1.5.',
      'Used a small incident-document collection and top-three passage retrieval for contextual answers.',
      'Containerized the application services and incorporated monitoring and security scanning tools.',
    ],
    liveUrl: 'https://nexora-28s.pages.dev/',
    githubLinks: [{ label: 'Source code', url: 'https://github.com/Anu1606-dev/Nexora' }],
    accent: 'case-nexora',
  },

  codeatlas: {
    number: '02',
    name: 'CodeAtlas',
    eyebrow: 'AI + DEVELOPER TOOLS',
    tagline: 'Explore codebases. Understand structure. Ask better questions.',
    overview:
      'A GitHub codebase intelligence assistant that connects repositories and provides streaming, citation-grounded answers with file and line references.',
    problem:
      'Understanding an unfamiliar repository often requires manually navigating files, tracing relationships and locating relevant implementation details.',
    solution:
      'CodeAtlas applies codebase retrieval and AI-assisted question answering to help developers explore repository context and receive answers linked to source locations.',
    features: [
      { title: 'Repository intelligence', description: 'Connects GitHub repositories as the source of codebase context.' },
      { title: 'Contextual answers', description: 'Uses retrieval-augmented generation to ground answers in repository content.' },
      { title: 'Source references', description: 'Provides file and line references alongside answers.' },
      { title: 'Streaming responses', description: 'Presents generated answers progressively in the chat experience.' },
    ],
    architecture: ['React + TypeScript UI', 'Node.js backend', 'Repository processing', 'MongoDB Atlas Vector Search', 'RAG answer generation'],
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB Atlas', 'Vector Search', 'RAG', 'Gemini', 'Redis', 'BullMQ'],
    engineeringFocus: [
      'Designed a repository-oriented question-and-answer workflow.',
      'Used MongoDB Atlas Vector Search as part of the retrieval layer.',
      'Focused on source-grounded responses with file and line references.',
      'Included Redis and BullMQ in the technology stack for background job workflows.',
    ],
    liveUrl: 'https://code-atlas-blue.vercel.app/chat',
    githubLinks: [{ label: 'Source code', url: 'https://github.com/Anu1606-dev/CodeAtlas' }],
    accent: 'case-codeatlas',
  },

  devtinder: {
    number: '03',
    name: 'DevTinder',
    eyebrow: 'FULL STACK / DEVELOPER NETWORKING',
    tagline: 'A networking space built around developer skills and connections.',
    overview:
      'A developer networking platform featuring skill-based discovery, GitHub-verified identities, real-time chat, connection workflows, moderation, referrals and premium payments.',
    problem:
      'Developers need ways to discover relevant peers, build professional connections and communicate through a dedicated networking experience.',
    solution:
      'DevTinder brings developer discovery, identity workflows, connection management and real-time communication together in a full-stack application.',
    features: [
      { title: 'Skill-based discovery', description: 'Explore developers through skill-oriented discovery workflows.' },
      { title: 'GitHub identity', description: 'Includes GitHub-verified identity functionality.' },
      { title: 'Real-time messaging', description: 'Socket.io supports real-time chat functionality.' },
      { title: 'Connection workflows', description: 'Includes connection management, moderation and referral features.' },
      { title: 'Premium payments', description: 'Razorpay is included in the platform technology stack.' },
    ],
    architecture: ['React frontend', 'Redux Toolkit state', 'Node.js + Express API', 'MongoDB data layer', 'Socket.io communication'],
    technologies: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'AWS', 'Razorpay'],
    engineeringFocus: [
      'Built a full-stack application with separate frontend and backend repositories.',
      'Used Redux Toolkit for frontend state management.',
      'Integrated Socket.io for real-time communication workflows.',
      'Included identity, moderation, referral and payment-related functionality.',
    ],
    liveUrl: 'http://3.26.26.82/',
    githubLinks: [
      { label: 'Frontend repository', url: 'https://github.com/Anu1606-dev/DevTinder-Frontend' },
      { label: 'Backend repository', url: 'https://github.com/Anu1606-dev/DevTinder-Backend' },
    ],
    accent: 'case-devtinder',
  },

  snapspend: {
    number: '04',
    name: 'SnapSpend',
    eyebrow: 'AI + PERSONAL FINANCE',
    tagline: 'Make everyday spending easier to understand.',
    overview:
      'An AI-powered personal finance application that scans receipts, extracts structured expense data, answers spending questions and tracks budgets using real user data.',
    problem:
      'Recording expenses from receipts and understanding spending patterns can become repetitive and difficult to maintain consistently.',
    solution:
      'SnapSpend combines receipt scanning, AI-based structured extraction, budget tracking and conversational spending questions in one application.',
    features: [
      { title: 'Receipt scanning', description: 'Uses Gemini Vision for receipt image understanding.' },
      { title: 'Expense extraction', description: 'Converts receipt information into structured expense data.' },
      { title: 'Spending questions', description: 'Uses function calling to support questions about personal spending.' },
      { title: 'Budget tracking', description: 'Tracks budgets and expense information using Firebase and Firestore.' },
      { title: 'Visual insights', description: 'Uses Recharts for presenting financial information visually.' },
    ],
    architecture: ['React application', 'Redux Toolkit state', 'Firebase services', 'Firestore expense data', 'Gemini Vision + function calling'],
    technologies: ['React', 'Redux Toolkit', 'Firebase', 'Firestore', 'Gemini Vision', 'Function Calling', 'Recharts'],
    engineeringFocus: [
      'Connected an AI-assisted receipt workflow with structured expense information.',
      'Used Gemini Vision for image-based receipt understanding.',
      'Included function calling for spending-related interactions.',
      'Used Firebase and Firestore for application data workflows.',
    ],
    liveUrl: 'https://snapspend-71ef5.web.app/',
    githubLinks: [{ label: 'Source code', url: 'https://github.com/Anu1606-dev/SnapSpend' }],
    accent: 'case-snapspend',
  },
}
