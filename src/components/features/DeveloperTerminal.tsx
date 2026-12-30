import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Code2, ExternalLink, Terminal as TerminalIcon } from 'lucide-react'

const commands = [
  'help',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
  'github',
  'linkedin',
  'clear',
]

const responses: Record<string, string[]> = {
  help: [
    'Available commands:',
    'about       — A little introduction',
    'skills      — Explore my technical stack',
    'projects    — View my development work',
    'education   — My academic background',
    'contact     — Get in touch',
    'github      — Open my GitHub profile',
    'linkedin    — Open my LinkedIn profile',
    'clear       — Clear the terminal',
  ],
  about: [
    'Hi! I am Anushka Sarkar.',
    'A full-stack developer interested in building',
    'interactive digital experiences and intelligent systems.',
    'Currently exploring Cloud + AI technologies.',
  ],
  skills: [
    'FRONTEND: React, TypeScript, JavaScript, Tailwind CSS',
    'BACKEND: Node.js, Express, REST APIs, Socket.io',
    'DATABASE: MongoDB, Mongoose, Firebase',
    'AI: Google Gemini, RAG, MongoDB Atlas Vector Search',
    'CLOUD: AWS EC2, Docker basics, Linux, Nginx',
    'TOOLS: Git, GitHub, Postman, Vite',
  ],
  projects: [
    '01 / CodeAtlas — AI-powered GitHub codebase assistant',
    '02 / DevTinder — Developer networking platform',
    '03 / SnapSpend — AI-powered expense tracker',
    '04 / Nexora — Cloud + AI incident intelligence',
    '',
    'Open /projects to explore the portfolio.',
  ],
  education: [
    'B.Tech — Information Technology',
    'Guru Nanak Institute of Technology, Kolkata',
    'Graduation: 2026',
  ],
  contact: [
    'Want to collaborate or discuss an opportunity?',
    'Email: sarkaranushka614@gmail.com',
    'Opening the contact page...',
  ],
}

type TerminalLine = {
  command?: string
  output: string[]
}

export default function DeveloperTerminal() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      output: [
        'Welcome to ANU.DEV interactive terminal ✿',
        'Type "help" to explore available commands.',
      ],
    },
  ])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalBodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const element = terminalBodyRef.current
    if (element) element.scrollTop = element.scrollHeight
  }, [history])

  function executeCommand(rawCommand: string) {
    const command = rawCommand.trim().toLowerCase()
    if (!command) return

    if (command === 'clear') {
      setHistory([])
      return
    }

    if (command === 'github') {
      window.open('https://github.com/Anu1606-dev', '_blank', 'noopener,noreferrer')
      setHistory((previous) => [
        ...previous,
        { command: rawCommand, output: ['Opening GitHub profile...'] },
      ])
      return
    }

    if (command === 'linkedin') {
      window.open(
        'https://linkedin.com/in/anushka-sarkar-07b2502b9',
        '_blank',
        'noopener,noreferrer',
      )
      setHistory((previous) => [
        ...previous,
        { command: rawCommand, output: ['Opening LinkedIn profile...'] },
      ])
      return
    }

    if (command === 'contact') {
      setHistory((previous) => [
        ...previous,
        { command: rawCommand, output: responses.contact },
      ])
      window.setTimeout(() => {
        window.location.assign('/contact')
      }, 700)
      return
    }

    const output = responses[command]

    setHistory((previous) => [
      ...previous,
      {
        command: rawCommand,
        output: output ?? [
          `Command not found: ${command}`,
          'Type "help" to see available commands.',
        ],
      },
    ])
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!input.trim()) return

    executeCommand(input)
    setInput('')
    setHistoryIndex(-1)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      const commandsUsed = history.filter((item) => item.command).map((item) => item.command!)
      if (!commandsUsed.length) return

      const nextIndex = Math.min(historyIndex + 1, commandsUsed.length - 1)
      setHistoryIndex(nextIndex)
      setInput(commandsUsed[commandsUsed.length - 1 - nextIndex])
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex <= 0) {
        setHistoryIndex(-1)
        setInput('')
        return
      }

      const commandsUsed = history.filter((item) => item.command).map((item) => item.command!)
      const nextIndex = historyIndex - 1
      setHistoryIndex(nextIndex)
      setInput(commandsUsed[commandsUsed.length - 1 - nextIndex])
    }
  }

  return (
    <section className="container section-padding developer-terminal-section">
      <div className="terminal-heading">
        <p className="mono-font terminal-eyebrow">A LITTLE INTERACTION / 001</p>
        <h2 className="display-font">
          Curious? <span className="text-gradient">Explore my terminal.</span>
        </h2>
        <p>
          A tiny command-line corner of my portfolio. Try a command and discover
          more about my work.
        </p>
      </div>

      <div className="developer-terminal">
        <div className="terminal-topbar">
          <div className="terminal-window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="terminal-window-title mono-font">
            <TerminalIcon size={14} />
            anu@portfolio:~
          </div>

          <span className="terminal-status mono-font">
            <span /> ONLINE
          </span>
        </div>

        <div
          className="terminal-body mono-font"
          ref={terminalBodyRef}
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((entry, index) => (
            <div className="terminal-entry" key={index}>
              {entry.command && (
                <p className="terminal-command">
                  <span>visitor@anu.dev:~$</span> {entry.command}
                </p>
              )}

              {entry.output.map((line, lineIndex) => (
                <p className="terminal-output" key={lineIndex}>
                  {line || '\u00a0'}
                </p>
              ))}
            </div>
          ))}

          <form className="terminal-input-row" onSubmit={handleSubmit}>
            <label htmlFor="terminal-command">
              visitor@anu.dev:~$
            </label>
            <input
              id="terminal-command"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-label="Enter a terminal command"
              placeholder="type a command..."
            />
            <span className="terminal-cursor" aria-hidden="true" />
          </form>
        </div>

        <div className="terminal-bottom">
          <span>TRY: {commands.slice(0, 5).join(' · ')}</span>
          <div>
            <a href="https://github.com/Anu1606-dev" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Code2 size={16} />
            </a>
            <a href="https://linkedin.com/in/anushka-sarkar-07b2502b9" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="terminal-command-chips" aria-label="Example commands">
        {['help', 'about', 'skills', 'projects', 'education', 'contact'].map((command) => (
          <button
            type="button"
            key={command}
            onClick={() => {
              executeCommand(command)
              inputRef.current?.focus()
            }}
          >
            {command}
          </button>
        ))}
      </div>
    </section>
  )
}
