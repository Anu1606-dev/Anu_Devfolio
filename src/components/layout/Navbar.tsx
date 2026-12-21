import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { Menu, Moon, Sun, X } from 'lucide-react'

const links = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Journey', path: '/journey' },
  { label: 'Skills', path: '/skills' },
  { label: 'Cloud + AI', path: '/cloud-ai' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => current === 'light' ? 'dark' : 'light')
  }

  return (
    <header className="container relative z-50 flex items-center justify-between gap-4 py-5">
      <NavLink to="/" className="display-font text-2xl font-extrabold">
        ANU<span className="text-[var(--primary)]">.</span>
      </NavLink>

      <nav className="hidden items-center gap-7 md:flex">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${
                isActive
                  ? 'text-[var(--primary)]'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--primary)] transition hover:bg-[var(--surface-secondary)]"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2.5 md:hidden"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="absolute left-0 right-0 top-full flex flex-col gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow)] md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-sm font-medium ${
                  isActive
                    ? 'bg-[var(--surface-secondary)] text-[var(--primary)]'
                    : 'text-[var(--muted)]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
