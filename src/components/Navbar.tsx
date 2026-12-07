import { ArrowUpRight } from 'lucide-react';
import { BENCHMARK_SNAPSHOT } from '../data/models';

interface NavbarProps {
  selectedCount: number;
}

export function Navbar({ selectedCount }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-ground)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-sm bg-[var(--ink-primary)] font-mono-num text-xs font-semibold text-white"
            aria-hidden="true"
          >
            EG
          </span>
          <span className="font-display text-base font-semibold tracking-tight">
            EvalGrid
          </span>
          <span className="hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-num text-[11px] text-[var(--ink-muted)] sm:inline-block">
            {BENCHMARK_SNAPSHOT.version}
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-7">
          <a
            href="#leaderboard"
            className="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Leaderboard
          </a>
          <a
            href="#compare"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            <span>Compare</span>
            {selectedCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-[var(--accent-soft)] px-1.5 font-mono-num text-[11px] font-semibold text-[var(--accent)]">
                {selectedCount}
              </span>
            )}
          </a>
          <a
            href="#methodology"
            className="hidden text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] sm:inline-block"
          >
            Methodology
          </a>
          <a
            href="#leaderboard"
            className="inline-flex h-9 items-center gap-1 rounded-sm bg-[var(--ink-primary)] px-3.5 text-xs font-medium text-white transition-transform hover:-translate-y-px hover:bg-black active:translate-y-0"
          >
            <span>Browse Index</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
