export default function PageLoader() {
  return (
    <section
      className="page-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="page-loader-content">
        <div className="page-loader-mark display-font">
          ANU<span>.</span>
        </div>

        <div className="page-loader-flower" aria-hidden="true">
          🌻
        </div>

        <p className="page-loader-title">
          Preparing something lovely
        </p>

        <p className="page-loader-subtitle mono-font">
          LOADING YOUR NEXT VIEW...
        </p>

        <div className="page-loader-track" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}
