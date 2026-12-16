import { NavLink } from 'react-router'

const links = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Journey', path: '/journey' },
  { label: 'Skills', path: '/skills' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  return (
    <header className="container flex flex-wrap items-center justify-between gap-4 py-6">
      <NavLink to="/" className="display-font text-2xl font-extrabold">
        ANU<span className="text-[var(--primary)]">.</span>
      </NavLink>

      <nav className="flex flex-wrap items-center gap-5">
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
    </header>
  )
}
