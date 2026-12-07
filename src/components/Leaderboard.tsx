import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Plus, Search } from 'lucide-react';
import { BENCHMARK_SNAPSHOT, MODELS } from '../data/models';
import type { LicenseType, LLMModel, SortDirection, SortKey } from '../types/benchmark';

interface LeaderboardProps {
  selectedCompareIds: string[];
  onToggleCompare: (id: string) => void;
  maxCompare: number;
}

const COLUMNS: { key: SortKey; label: string; defaultDir: SortDirection; align?: 'right' }[] = [
  { key: 'overall', label: 'Overall', defaultDir: 'desc', align: 'right' },
  { key: 'gpqa', label: 'GPQA', defaultDir: 'desc', align: 'right' },
  { key: 'sweBench', label: 'SWE-bench', defaultDir: 'desc', align: 'right' },
  { key: 'math500', label: 'MATH-500', defaultDir: 'desc', align: 'right' },
  { key: 'tokensPerSec', label: 'Speed', defaultDir: 'desc', align: 'right' },
  { key: 'blendedPrice', label: 'Blended $/1M', defaultDir: 'asc', align: 'right' },
];

function getMetricValue(model: LLMModel, key: SortKey): number {
  switch (key) {
    case 'overall':
      return model.scores.overall;
    case 'gpqa':
      return model.scores.gpqa;
    case 'sweBench':
      return model.scores.sweBench;
    case 'math500':
      return model.scores.math500;
    case 'liveCode':
      return model.scores.liveCode;
    case 'tokensPerSec':
      return model.tokensPerSec;
    case 'blendedPrice':
      return model.blendedPricePerM;
  }
}

export function Leaderboard({
  selectedCompareIds,
  onToggleCompare,
  maxCompare,
}: LeaderboardProps) {
  const [query, setQuery] = useState('');
  const [licenseFilter, setLicenseFilter] = useState<'all' | LicenseType>('all');
  const [sortKey, setSortKey] = useState<SortKey>('overall');
  const [sortDir, setSortDir] = useState<SortDirection>('desc');

  const handleSort = (key: SortKey, defaultDir: SortDirection) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      setSortDir(defaultDir);
    }
  };

  const filteredModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODELS.filter((m) => {
      if (licenseFilter !== 'all' && m.license !== licenseFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.provider.toLowerCase().includes(q) ||
        m.notes.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      const diff = getMetricValue(a, sortKey) - getMetricValue(b, sortKey);
      return sortDir === 'desc' ? -diff : diff;
    });
  }, [query, licenseFilter, sortKey, sortDir]);

  const maxSpeed = Math.max(...MODELS.map((m) => m.tokensPerSec));

  return (
    <section id="leaderboard" className="scroll-mt-20 border-b border-[var(--border-hairline)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-num text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              01 / Benchmark Leaderboard
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
              Model Performance &amp; Inference Economics
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
              Click any column header to re-rank models. Select up to {maxCompare} models to pin
              them into the side-by-side comparison matrix below.
            </p>
          </div>
          <div className="font-mono-num text-xs text-[var(--ink-muted)]">
            Showing {filteredModels.length} of {MODELS.length} models
          </div>
        </div>

        {/* Filter toolbar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by model or provider..."
              aria-label="Filter models by name or provider"
              className="h-10 w-full rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] pl-9 pr-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div
            className="inline-flex rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
            role="group"
            aria-label="Filter by license"
          >
            {(
              [
                { id: 'all', label: 'All Models' },
                { id: 'proprietary', label: 'Proprietary' },
                { id: 'open-weight', label: 'Open-Weight' },
              ] as const
            ).map((opt) => {
              const active = licenseFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLicenseFilter(opt.id)}
                  className={`h-8 rounded-sm px-3 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[var(--ink-primary)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Table */}
        <div className="mt-5 overflow-hidden rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70">
                  <th
                    scope="col"
                    className="w-12 px-4 py-3 font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
                  >
                    #
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
                  >
                    Model
                  </th>
                  {COLUMNS.map((col) => {
                    const isSorted = sortKey === col.key;
                    return (
                      <th
                        key={col.key}
                        scope="col"
                        className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
                      >
                        <button
                          type="button"
                          onClick={() => handleSort(col.key, col.defaultDir)}
                          className={`inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-primary)] ${
                            isSorted ? 'text-[var(--ink-primary)]' : ''
                          }`}
                        >
                          <span>{col.label}</span>
                          {isSorted &&
                            (sortDir === 'desc' ? (
                              <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                            ) : (
                              <ArrowUp className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                            ))}
                        </button>
                      </th>
                    );
                  })}
                  <th
                    scope="col"
                    className="w-24 px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
                  >
                    Compare
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                {filteredModels.length === 0 ? (
                  <tr>
                    <td
                      colSpan={COLUMNS.length + 3}
                      className="px-4 py-10 text-center text-sm text-[var(--ink-muted)]"
                    >
                      No models match your filter. Clear search or switch license tab.
                    </td>
                  </tr>
                ) : (
                  filteredModels.map((model, idx) => {
                    const isSelected = selectedCompareIds.includes(model.id);
                    const atLimit = !isSelected && selectedCompareIds.length >= maxCompare;
                    return (
                      <tr
                        key={model.id}
                        className={`transition-colors hover:bg-[var(--bg-ground)]/70 ${
                          isSelected ? 'bg-[var(--accent-soft)]/35' : ''
                        }`}
                      >
                        <td className="px-4 py-3.5 font-mono-num text-xs text-[var(--ink-muted)]">
                          {String(idx + 1).padStart(2, '0')}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex flex-col">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-medium text-[var(--ink-primary)]">
                                {model.name}
                              </span>
                              <span
                                className={`rounded-sm px-1.5 py-0.5 text-[10px] font-medium ${
                                  model.license === 'open-weight'
                                    ? 'bg-[var(--open-soft)] text-[var(--open-ink)]'
                                    : 'bg-[var(--bg-subtle)] text-[var(--ink-secondary)]'
                                }`}
                              >
                                {model.license === 'open-weight' ? 'Open' : 'API'}
                              </span>
                            </div>
                            <span className="mt-0.5 font-mono-num text-[11px] text-[var(--ink-muted)]">
                              {model.provider} · {model.contextWindowK}k ctx
                            </span>
                          </div>
                        </td>

                        {/* Overall */}
                        <td className="px-4 py-3.5 text-right">
                          <div className="flex flex-col items-end gap-1">
                            <span className="font-mono-num font-semibold text-[var(--ink-primary)]">
                              {model.scores.overall.toFixed(1)}
                            </span>
                            <div className="h-1 w-16 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                              <div
                                className="h-full bg-[var(--accent)]"
                                style={{ width: `${Math.min(100, model.scores.overall)}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* GPQA */}
                        <td className="px-4 py-3.5 text-right font-mono-num text-[var(--ink-secondary)]">
                          {model.scores.gpqa.toFixed(1)}
                        </td>

                        {/* SWE-bench */}
                        <td className="px-4 py-3.5 text-right font-mono-num text-[var(--ink-secondary)]">
                          {model.scores.sweBench.toFixed(1)}
                        </td>

                        {/* MATH-500 */}
                        <td className="px-4 py-3.5 text-right font-mono-num text-[var(--ink-secondary)]">
                          {model.scores.math500.toFixed(1)}
                        </td>

                        {/* Speed */}
                        <td className="px-4 py-3.5 text-right">
                          <div className="flex flex-col items-end gap-1">
                            <span className="font-mono-num text-[var(--ink-primary)]">
                              {model.tokensPerSec}{' '}
                              <span className="text-[11px] text-[var(--ink-muted)]">t/s</span>
                            </span>
                            <div className="h-1 w-14 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                              <div
                                className="h-full bg-[var(--ink-secondary)]"
                                style={{
                                  width: `${Math.round((model.tokensPerSec / maxSpeed) * 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Blended price */}
                        <td className="px-4 py-3.5 text-right font-mono-num text-[var(--ink-primary)]">
                          ${model.blendedPricePerM.toFixed(2)}
                        </td>

                        {/* Compare toggle */}
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => onToggleCompare(model.id)}
                            disabled={atLimit}
                            aria-pressed={isSelected}
                            className={`inline-flex h-8 items-center gap-1 rounded-sm border px-2.5 text-xs font-medium transition-colors ${
                              isSelected
                                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                                : atLimit
                                  ? 'cursor-not-allowed border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-muted)] opacity-60'
                                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Pinned</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Add</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-xs text-[var(--ink-muted)]">{BENCHMARK_SNAPSHOT.disclaimer}</p>
      </div>
    </section>
  );
}
