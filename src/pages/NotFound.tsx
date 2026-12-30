import { ArrowLeft, ArrowUpRight, Home, FolderKanban } from 'lucide-react'
import { Link, useLocation } from 'react-router'

export default function NotFound() {
  const location = useLocation()

  return (
    <section className="not-found-page">
      <div className="not-found-orb not-found-orb-one" aria-hidden="true" />
      <div className="not-found-orb not-found-orb-two" aria-hidden="true" />

      <div className="not-found-content">
        <div className="not-found-eyebrow mono-font">
          <span className="not-found-status-dot" />
          ANUSHKA SARKAR / PORTFOLIO
        </div>

        <div className="not-found-number display-font" aria-label="Error 404">
          4<span>0</span>4
          <span className="not-found-flower" aria-hidden="true">
            🌻
          </span>
        </div>

        <div className="not-found-message">
          <p className="not-found-kicker mono-font">
            OOPS! WRONG TURN.
          </p>

          <h1 className="display-font">
            This page took a little detour.
          </h1>

          <p className="not-found-description">
            Looks like the page you're searching for doesn't exist,
            has moved, or the link might be incorrect.
          </p>
        </div>

        <div className="not-found-request surface-card">
          <span className="mono-font">REQUESTED PATH</span>
          <code>{location.pathname}</code>
        </div>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home-link">
            <Home size={17} />
            Back to Home
            <ArrowUpRight size={16} />
          </Link>

          <Link to="/projects" className="not-found-project-link">
            <FolderKanban size={17} />
            Explore Projects
          </Link>
        </div>

        <Link to="/" className="not-found-back-link">
          <ArrowLeft size={14} />
          Take me somewhere familiar
        </Link>
      </div>

      <div className="not-found-decoration mono-font" aria-hidden="true">
        <span>404 / PAGE_NOT_FOUND</span>
        <span>DON'T WORRY, KEEP EXPLORING ✳</span>
      </div>
    </section>
  )
}
