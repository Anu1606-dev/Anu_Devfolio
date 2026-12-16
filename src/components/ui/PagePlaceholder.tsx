export default function PagePlaceholder({ title }: { title: string }) {
  return (
    <section className="container py-24">
      <p className="mono-font text-sm text-[var(--primary)]">
        ANUSHKA SARKAR / PORTFOLIO
      </p>
      <h1 className="display-font mt-5 text-5xl font-extrabold">
        {title}
      </h1>
      <p className="mt-4 text-[var(--muted)]">
        This section is under development.
      </p>
    </section>
  )
}
