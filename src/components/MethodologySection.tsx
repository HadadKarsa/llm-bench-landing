import { METRIC_DEFINITIONS } from '../data/models';

const RUN_PROTOCOL = [
  { label: 'Sampling', value: 'Temperature 0, top-p 1.0' },
  { label: 'Prompting', value: 'Zero-shot chain-of-thought' },
  { label: 'Throughput', value: 'Median across 50 prompts per model' },
  { label: 'Pricing', value: 'Listed API rates, 3:1 input:output blend' },
];

export function MethodologySection() {
  return (
    <section id="methodology" className="scroll-mt-20 border-b border-[var(--border-hairline)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="font-mono-num text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
          03 / Methodology
        </p>
        <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
          Evaluation Protocol &amp; Composite Weights
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
          The Overall Index is a weighted composite of four benchmarks. Weights are fixed and
          published so every ranking on this page can be recomputed from raw scores.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {METRIC_DEFINITIONS.map((metric) => (
            <article
              key={metric.key}
              className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {metric.label}
                </h3>
                <span className="font-mono-num text-lg font-semibold text-[var(--accent)]">
                  {Math.round(metric.weight * 100)}%
                </span>
              </div>
              <p className="mt-0.5 font-mono-num text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {metric.shortLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {metric.description}
              </p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-sm bg-[var(--bg-subtle)]">
                <div
                  className="h-full bg-[var(--accent)]"
                  style={{ width: `${metric.weight * 100}%` }}
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {/* Blended pricing card */}
          <article className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
              3:1 Blended Price
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Real workloads rarely read and write in equal measure, so we report a blended cost
              that mirrors a typical 3:1 input-to-output token ratio:
            </p>
            <div className="mt-4 rounded-sm bg-[var(--bg-subtle)]/70 p-4 text-center">
              <code className="font-mono-num text-sm text-[var(--ink-primary)]">
                blended = (3 × input + 1 × output) / 4
              </code>
            </div>
            <p className="mt-3 text-xs text-[var(--ink-muted)]">
              Expressed in USD per 1M tokens at each provider&apos;s listed API rate. Sort the
              leaderboard by this column to see cost-efficiency rankings.
            </p>
          </article>

          {/* Run protocol card */}
          <article className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Reproducible Run Protocol
            </h3>
            <dl className="mt-3 divide-y divide-[var(--border-hairline)]">
              {RUN_PROTOCOL.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="text-xs text-[var(--ink-secondary)]">{row.label}</dt>
                  <dd className="font-mono-num text-xs text-[var(--ink-primary)]">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-[var(--ink-muted)]">
              Every figure on this page comes from the same snapshot, so comparisons stay
              apples-to-apples until the next run.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}