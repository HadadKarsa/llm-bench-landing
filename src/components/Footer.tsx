import { BENCHMARK_SNAPSHOT } from '../data/models';

export function Footer() {
  return (
    <footer className="bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-[var(--ink-primary)]">
              EvalGrid
            </p>
            <p className="mt-1 max-w-sm text-xs leading-relaxed text-[var(--ink-muted)]">
              Independent LLM benchmark index — reasoning, coding, math, throughput and blended
              API pricing, measured under one published protocol.
            </p>
            <p className="mt-3 font-mono-num text-[11px] text-[var(--ink-muted)]">
              Snapshot {BENCHMARK_SNAPSHOT.version} · updated {BENCHMARK_SNAPSHOT.updatedAt} ·{' '}
              {BENCHMARK_SNAPSHOT.runCount.toLocaleString('en-US')} runs
            </p>
          </div>

          <nav aria-label="Footer" className="flex gap-8 text-xs">
            <div className="flex flex-col gap-2">
              <p className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Sections
              </p>
              <a
                href="#leaderboard"
                className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                Leaderboard
              </a>
              <a
                href="#compare"
                className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                Compare
              </a>
              <a
                href="#methodology"
                className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                Methodology
              </a>
            </div>
          </nav>
        </div>

        <div className="mt-8 border-t border-[var(--border-hairline)] pt-4">
          <p className="text-[11px] leading-relaxed text-[var(--ink-muted)]">
            {BENCHMARK_SNAPSHOT.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}