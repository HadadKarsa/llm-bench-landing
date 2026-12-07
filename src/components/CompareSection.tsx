import { useMemo } from 'react';
import { Plus, X } from 'lucide-react';
import { MODELS } from '../data/models';
import type { BenchmarkScores, LLMModel } from '../types/benchmark';

interface CompareSectionProps {
  selectedCompareIds: string[];
  onToggleCompare: (id: string) => void;
  onClearAll: () => void;
  maxCompare: number;
}

const SCORE_METRICS: { key: keyof BenchmarkScores; label: string }[] = [
  { key: 'overall', label: 'Overall Index' },
  { key: 'gpqa', label: 'GPQA Diamond' },
  { key: 'sweBench', label: 'SWE-bench Verified' },
  { key: 'math500', label: 'MATH-500' },
  { key: 'liveCode', label: 'LiveCodeBench' },
];

function winnerId(
  models: LLMModel[],
  pick: (m: LLMModel) => number,
  mode: 'max' | 'min' = 'max',
): string | null {
  if (models.length < 2) return null;
  let best = models[0];
  for (const m of models.slice(1)) {
    const isBetter = mode === 'max' ? pick(m) > pick(best) : pick(m) < pick(best);
    if (isBetter) best = m;
  }
  return best.id;
}

function MetricBar({
  value,
  max,
  isWinner,
}: {
  value: number;
  max: number;
  isWinner: boolean;
}) {
  return (
    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-sm bg-[var(--bg-subtle)]">
      <div
        className={`h-full ${isWinner ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'}`}
        style={{ width: `${Math.min(100, (value / max) * 100)}%` }}
      />
    </div>
  );
}

function SpecRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-2">
      <dt className="text-xs text-[var(--ink-secondary)]">{label}</dt>
      <dd className="font-mono-num text-sm text-[var(--ink-primary)]">
        {value}
        {unit && <span className="ml-1 text-[11px] text-[var(--ink-muted)]">{unit}</span>}
      </dd>
    </div>
  );
}

export function CompareSection({
  selectedCompareIds,
  onToggleCompare,
  onClearAll,
  maxCompare,
}: CompareSectionProps) {
  const pinnedModels = useMemo(
    () =>
      selectedCompareIds
        .map((id) => MODELS.find((m) => m.id === id))
        .filter((m): m is LLMModel => Boolean(m)),
    [selectedCompareIds],
  );

  const availableModels = MODELS.filter((m) => !selectedCompareIds.includes(m.id));

  const scoreWinners = useMemo(() => {
    const map = new Map<string, string | null>();
    for (const metric of SCORE_METRICS) {
      map.set(metric.key, winnerId(pinnedModels, (m) => m.scores[metric.key]));
    }
    return map;
  }, [pinnedModels]);

  const speedWinner = useMemo(
    () => winnerId(pinnedModels, (m) => m.tokensPerSec),
    [pinnedModels],
  );
  const ttftWinner = useMemo(
    () => winnerId(pinnedModels, (m) => m.ttftSec, 'min'),
    [pinnedModels],
  );
  const priceWinner = useMemo(
    () => winnerId(pinnedModels, (m) => m.blendedPricePerM, 'min'),
    [pinnedModels],
  );

  return (
    <section id="compare" className="scroll-mt-20 border-b border-[var(--border-hairline)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-num text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              02 / Model Comparison
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
              Side-by-Side Comparison Matrix
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
              Pin up to {maxCompare} models from the leaderboard above, or add and swap them right
              here. The leader of each metric is highlighted in teal.
            </p>
          </div>
          {pinnedModels.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex h-8 items-center gap-1 self-start rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:self-end"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all ({pinnedModels.length}/{maxCompare})
            </button>
          )}
        </div>

        {pinnedModels.length === 0 ? (
          <div className="mt-6 rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/70 p-10 text-center">
            <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              No models pinned yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--ink-secondary)]">
              Use the <span className="font-medium">Add</span> button in the leaderboard to pin up
              to {maxCompare} models, or pick them below.
            </p>
            {availableModels.length > 0 && (
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {availableModels.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onToggleCompare(m.id)}
                    className="inline-flex h-8 items-center gap-1 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    {m.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Quick add / swap selector */}
            {pinnedModels.length < maxCompare && availableModels.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Add to compare:
                </span>
                {availableModels.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onToggleCompare(m.id)}
                    className="inline-flex h-7 items-center gap-1 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    {m.name}
                  </button>
                ))}
              </div>
            )}

            {/* Comparison cards */}
            <div
              className={`mt-6 grid gap-4 ${
                pinnedModels.length === 1
                  ? 'sm:grid-cols-1 md:grid-cols-1 max-w-md'
                  : pinnedModels.length === 2
                    ? 'sm:grid-cols-2'
                    : 'sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {pinnedModels.map((model) => (
                <article
                  key={model.id}
                  className="flex flex-col rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                >
                  <header className="flex items-start justify-between gap-2 border-b border-[var(--border-hairline)] p-4">
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                        {model.name}
                      </h3>
                      <p className="mt-0.5 font-mono-num text-[11px] text-[var(--ink-muted)]">
                        {model.provider} ·{' '}
                        {model.license === 'open-weight' ? 'Open-Weight' : 'Proprietary'} ·{' '}
                        {model.releaseDate}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleCompare(model.id)}
                      aria-label={`Remove ${model.name} from comparison`}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] text-[var(--ink-muted)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </header>

                  {/* Benchmark scores */}
                  <div className="border-b border-[var(--border-hairline)] p-4">
                    {SCORE_METRICS.map((metric) => {
                      const value = model.scores[metric.key];
                      const isWinner = scoreWinners.get(metric.key) === model.id;
                      return (
                        <div key={metric.key} className="py-1.5">
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-xs text-[var(--ink-secondary)]">
                              {metric.label}
                            </span>
                            <span
                              className={`font-mono-num text-sm ${
                                isWinner
                                  ? 'font-semibold text-[var(--accent)]'
                                  : 'text-[var(--ink-primary)]'
                              }`}
                            >
                              {value.toFixed(1)}
                            </span>
                          </div>
                          <MetricBar value={value} max={100} isWinner={isWinner} />
                        </div>
                      );
                    })}
                  </div>

                  {/* Inference specs */}
                  <dl className="divide-y divide-[var(--border-hairline)] px-4 py-1">
                    <SpecRow
                      label="Output Speed"
                      value={`${model.tokensPerSec}`}
                      unit={`tok/s${speedWinner === model.id ? ' · fastest' : ''}`}
                    />
                    <SpecRow
                      label="Time to First Token"
                      value={`${model.ttftSec.toFixed(2)}`}
                      unit={`s${ttftWinner === model.id ? ' · lowest' : ''}`}
                    />
                    <SpecRow label="Context Window" value={`${model.contextWindowK}`} unit="k tokens" />
                  </dl>

                  {/* Pricing */}
                  <div className="mt-auto border-t border-[var(--border-hairline)] p-4">
                    <p className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Pricing ($ per 1M tokens)
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-sm bg-[var(--bg-subtle)]/70 py-2">
                        <div className="font-mono-num text-sm text-[var(--ink-primary)]">
                          ${model.inputPricePerM.toFixed(2)}
                        </div>
                        <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">Input</div>
                      </div>
                      <div className="rounded-sm bg-[var(--bg-subtle)]/70 py-2">
                        <div className="font-mono-num text-sm text-[var(--ink-primary)]">
                          ${model.outputPricePerM.toFixed(2)}
                        </div>
                        <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">Output</div>
                      </div>
                      <div
                        className={`rounded-sm py-2 ${
                          priceWinner === model.id
                            ? 'bg-[var(--accent-soft)]'
                            : 'bg-[var(--bg-subtle)]/70'
                        }`}
                      >
                        <div
                          className={`font-mono-num text-sm ${
                            priceWinner === model.id
                              ? 'font-semibold text-[var(--accent)]'
                              : 'text-[var(--ink-primary)]'
                          }`}
                        >
                          ${model.blendedPricePerM.toFixed(2)}
                        </div>
                        <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">
                          Blended 3:1{priceWinner === model.id ? ' · best' : ''}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}