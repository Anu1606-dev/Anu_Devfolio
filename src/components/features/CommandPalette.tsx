import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Cloud,
  Command,
  FolderKanban,
  Code2,
  GraduationCap,
  House,
  Mail,
  Search,
  Sparkles,
  X,
} from 'lucide-react'

type CommandItem = {
  id: string
  label: string
  description: string
  category: string
  path?: string
  url?: string
  keywords: string
  icon: typeof House
}

const commands: CommandItem[] = [
  {
    id: 'home',
    label: 'Home',
    description: 'Return to the portfolio homepage',
    category: 'Pages',
    path: '/',
    keywords: 'home introduction about',
    icon: House,
  },
  {
    id: 'projects',
    label: 'Projects',
    description: 'Explore full-stack and AI projects',
    category: 'Pages',
    path: '/projects',
    keywords: 'projects portfolio work development',
    icon: FolderKanban,
  },
  {
    id: 'journey',
    label: 'Journey',
    description: 'View education and professional journey',
    category: 'Pages',
    path: '/journey',
    keywords: 'journey education experience timeline',
    icon: GraduationCap,
  },
  {
    id: 'skills',
    label: 'Skills & Technologies',
    description: 'Explore the interactive skills constellation',
    category: 'Pages',
    path: '/skills',
    keywords: 'skills technologies frontend backend database tools',
    icon: Sparkles,
  },
  {
    id: 'cloud-ai',
    label: 'Cloud + AI',
    description: 'Explore cloud and artificial intelligence',
    category: 'Pages',
    path: '/cloud-ai',
    keywords: 'cloud ai aws automation devops artificial intelligence',
    icon: Cloud,
  },
  {
    id: 'contact',
    label: 'Contact',
    description: 'Get in touch through the contact form',
    category: 'Pages',
    path: '/contact',
    keywords: 'contact email message connect',
    icon: Mail,
  },
  {
    id: 'nexora',
    label: 'Nexora',
    description: 'Cloud + AI incident intelligence platform',
    category: 'Project case studies',
    path: '/projects/nexora',
    keywords: 'nexora incident intelligence monitoring gemini rag',
    icon: Sparkles,
  },
  {
    id: 'codeatlas',
    label: 'CodeAtlas',
    description: 'AI-powered GitHub codebase assistant',
    category: 'Project case studies',
    path: '/projects/codeatlas',
    keywords: 'codeatlas github repository rag vector search',
    icon: FolderKanban,
  },
  {
    id: 'devtinder',
    label: 'DevTinder',
    description: 'Full-stack developer networking platform',
    category: 'Project case studies',
    path: '/projects/devtinder',
    keywords: 'devtinder full stack networking socket chat',
    icon: FolderKanban,
  },
  {
    id: 'snapspend',
    label: 'SnapSpend',
    description: 'AI-powered personal finance application',
    category: 'Project case studies',
    path: '/projects/snapspend',
    keywords: 'snapspend finance receipt gemini firebase',
    icon: FolderKanban,
  },
  {
    id: 'github',
    label: 'GitHub',
    description: 'Open my GitHub profile in a new tab',
    category: 'Quick links',
    url: 'https://github.com/Anu1606-dev',
    keywords: 'github repositories source code',
    icon: Code2,
  },
]

export default function CommandPalette() {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filteredCommands = useMemo(() => {
    const search = query.trim().toLowerCase()

    if (!search) return commands

    return commands.filter((item) =>
      `${item.label} ${item.description} ${item.category} ${item.keywords}`
        .toLowerCase()
        .includes(search),
    )
  }, [query])

  useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      const isCommandShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'k'

      if (isCommandShortcut) {
        event.preventDefault()
        setIsOpen((current) => !current)
      }

      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown)

    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus()
    })

    return () => cancelAnimationFrame(frame)
  }, [isOpen])

  function openPalette() {
    setQuery('')
    setActiveIndex(0)
    setIsOpen(true)
  }

  function executeCommand(item: CommandItem) {
    if (item.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer')
    } else if (item.path) {
      navigate(item.path)
    }

    setIsOpen(false)
    setQuery('')
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((current) =>
        Math.min(current + 1, filteredCommands.length - 1),
      )
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((current) => Math.max(current - 1, 0))
    }

    if (event.key === 'Enter' && filteredCommands[activeIndex]) {
      event.preventDefault()
      executeCommand(filteredCommands[activeIndex])
    }
  }

  const groupedCommands = filteredCommands.reduce<Record<string, CommandItem[]>>(
    (groups, item) => {
      groups[item.category] ??= []
      groups[item.category].push(item)
      return groups
    },
    {},
  )

  let itemIndex = -1

  return (
    <>
      <button
        type="button"
        className="command-palette-trigger"
        onClick={openPalette}
        aria-label="Open command palette"
        title="Search pages and projects (Ctrl + K)"
      >
        <Search size={16} />
        <span>Quick search</span>
        <kbd>
          <Command size={11} /> K
        </kbd>
      </button>

      {isOpen && (
        <div
          className="command-palette-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false)
          }}
        >
          <section
            className="command-palette"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio command palette"
          >
            <div className="command-palette-search">
              <Search size={20} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActiveIndex(0)
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search pages, projects, and more..."
                aria-label="Search portfolio commands"
                autoComplete="off"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close command palette"
                className="command-palette-close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="command-palette-results">
              {filteredCommands.length > 0 ? (
                Object.entries(groupedCommands).map(([category, items]) => (
                  <div className="command-palette-group" key={category}>
                    <p className="command-palette-category mono-font">
                      {category}
                    </p>

                    {items.map((item) => {
                      itemIndex += 1
                      const currentIndex = itemIndex
                      const Icon = item.icon

                      return (
                        <button
                          type="button"
                          key={item.id}
                          className={`command-palette-item ${
                            activeIndex === currentIndex ? 'is-active' : ''
                          }`}
                          onMouseEnter={() => setActiveIndex(currentIndex)}
                          onClick={() => executeCommand(item)}
                        >
                          <span className="command-palette-item-icon">
                            <Icon size={17} />
                          </span>

                          <span className="command-palette-item-copy">
                            <span className="command-palette-item-title">
                              {item.label}
                            </span>
                            <span className="command-palette-item-description">
                              {item.description}
                            </span>
                          </span>

                          {item.url ? (
                            <ArrowUpRight size={16} className="command-palette-item-arrow" />
                          ) : (
                            <span className="command-palette-enter">↵</span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                ))
              ) : (
                <div className="command-palette-empty">
                  <Search size={24} />
                  <p>No matching results</p>
                  <span>Try another keyword or project name.</span>
                </div>
              )}
            </div>

            <footer className="command-palette-footer">
              <span><ArrowUp size={12} /><ArrowDown size={12} /> Navigate</span>
              <span><kbd>↵</kbd> Select</span>
              <span><kbd>Esc</kbd> Close</span>
            </footer>
          </section>
        </div>
      )}
    </>
  )
}
