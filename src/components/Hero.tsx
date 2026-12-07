import { ArrowDownRight, GitCompareArrows } from 'lucide-react';
import { BENCHMARK_SNAPSHOT, MODELS } from '../data/models';

export function Hero() {
  const topOverall = [...MODELS].sort((a, b) => b.scores.overall - a.scores.overall)[0];
  const fastest = [...MODELS].sort((a, b) => b.tokensPerSec - a.tokensPerSec)[0];
  const topOpen = [...MODELS]
    .filter((m) => m.license === 'open-weight')
    .sort((a, b) => b.scores.overall - a.scores.overall)[0];
  const lowestCost = [...MODELS].sort((a, b) => a.blendedPricePerM - b.blendedPricePerM)[0];

  const highlights = [
    {
      label: 'Top Overall Index',
      value: `${topOverall.scores.overall.toFixed(1)}`,
      unit: '/ 100',
      model: topOverall.name,
      meta: topOverall.provider,
    },
    {
      label: 'Best Open-Weight',
      value: `${topOpen.scores.overall.toFixed(1)}`,
      unit: '/ 100',
      model: topOpen.name,
      meta: `$${topOpen.blendedPricePerM.toFixed(2)} / 1M`,
    },
    {
      label: 'Peak Output Speed',
      value: `${fastest.tokensPerSec}`,
      unit: 'tok/s',
      model: fastest.name,
      meta: `${fastest.ttftSec.toFixed(2)}s TTFT`,
    },
    {
      label: 'Lowest Blended Cost',
      value: `$${lowestCost.blendedPricePerM.toFixed(2)}`,
      unit: '/ 1M',
      model: lowestCost.name,
      meta: `${lowestCost.scores.overall.toFixed(1)} index`,
    },
  ];

  return (
    <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-ground)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--ink-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span className="font-mono-num">Snapshot {BENCHMARK_SNAPSHOT.updatedAt}</span>
              <span className="text-[var(--border-strong)]">|</span>
              <span className="font-mono-num">
                {MODELS.length} models · {BENCHMARK_SNAPSHOT.runCount.toLocaleString()} eval runs
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] text-[var(--ink-primary)] sm:text-5xl">
              Measure language models on reasoning, code, speed, and real cost.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Standardized benchmark scores across frontier and open-weight LLMs. Every accuracy
              metric is paired with median output throughput and 3:1 blended API pricing so
              engineering teams can pick the right model per workload.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#leaderboard"
                className="inline-flex h-11 items-center gap-2 rounded-sm bg-[var(--accent)] px-5 text-sm font-medium text-white transition-all hover:-translate-y-px hover:bg-[var(--accent-hover)] active:translate-y-0"
              >
                <span>Explore Leaderboard</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#compare"
                className="inline-flex h-11 items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--ink-primary)] transition-all hover:-translate-y-px hover:border-[var(--ink-primary)] active:translate-y-0"
              >
                <GitCompareArrows className="h-4 w-4 text-[var(--ink-secondary)]" aria-hidden="true" />
                <span>Compare Models</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-lab-grid rounded-md border border-[var(--border-hairline)] p-3 sm:p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                      {item.label}
                    </p>
                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="font-mono-num text-2xl font-semibold text-[var(--ink-primary)]">
                        {item.value}
                      </span>
                      <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                        {item.unit}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-xs">
                      <span className="font-medium text-[var(--ink-primary)]">{item.model}</span>
                      <span className="font-mono-num text-[var(--ink-muted)]">{item.meta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
