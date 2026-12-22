import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { Menu, Moon, Sun, X } from "lucide-react";

const links = [
  { label: "Home", path: "/" },
  { label: "Projects", path: "/projects" },
  { label: "Journey", path: "/journey" },
  { label: "Skills", path: "/skills" },
  { label: "Cloud + AI", path: "/cloud-ai" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return localStorage.getItem("portfolio-theme") === "dark"
      ? "dark"
      : "light";
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `nav-link group relative rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
      isActive
        ? "bg-[var(--surface-secondary)] text-[var(--primary)] shadow-[var(--shadow)]"
        : "text-[var(--muted)] hover:-translate-y-0.5 hover:bg-[var(--surface)] hover:text-[var(--foreground)] hover:shadow-[var(--shadow)] active:scale-95"
    }`;

  return (
    <header className="container relative z-50 flex items-center justify-between gap-4 py-5">
      <NavLink
        to="/"
        onClick={() => setMenuOpen(false)}
        className="display-font text-2xl font-extrabold transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 active:scale-95"
      >
        ANU<span className="text-[var(--primary)]">.</span>
      </NavLink>

      <nav className="hidden items-center gap-2 md:flex">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={navLinkClass}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:rotate-12 hover:shadow-[var(--shadow)] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow)] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:hidden"
        >
          <span className="block transition-transform duration-300">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mobile-nav-panel absolute left-0 right-0 top-full flex flex-col gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow)] md:hidden"
        >
          {links.map((link, index) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              style={{ animationDelay: `${index * 55}ms` }}
              className={({ isActive }) =>
                `mobile-nav-item group relative flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
                  isActive
                    ? "bg-[var(--surface-secondary)] text-[var(--primary)] shadow-[var(--shadow)]"
                    : "text-[var(--muted)] hover:translate-x-1 hover:bg-[var(--surface-secondary)] hover:text-[var(--primary)] hover:shadow-[var(--shadow)] active:scale-[0.98]"
                }`
              }
            >
              <span>{link.label}</span>
              <span className="mobile-nav-arrow" aria-hidden="true">
                ↗
              </span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
