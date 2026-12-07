interface SectionPlaceholderProps {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  meta?: string;
}

export function SectionPlaceholder({
  id,
  indexLabel,
  title,
  description,
  meta,
}: SectionPlaceholderProps) {
  return (
    <section id={id} className="scroll-mt-20 border-b border-[var(--border-hairline)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/70 p-8">
          <p className="font-mono-num text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            {indexLabel}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)]">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">{description}</p>
          {meta && (
            <p className="mt-4 font-mono-num text-xs text-[var(--ink-muted)]">{meta}</p>
          )}
        </div>
      </div>
    </section>
  );
}
