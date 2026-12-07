import { useState } from 'react';
import { Hero } from './components/Hero';
import { Leaderboard } from './components/Leaderboard';
import { Navbar } from './components/Navbar';
import { SectionPlaceholder } from './components/SectionPlaceholder';
import { MODELS } from './data/models';

const MAX_COMPARE_MODELS = 3;

export function App() {
  const [selectedCompareIds, setSelectedCompareIds] = useState<string[]>([
    'gemini-3-pro',
    'claude-4-5-sonnet',
    'deepseek-r2',
  ]);

  const handleToggleCompare = (id: string) => {
    setSelectedCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_COMPARE_MODELS) return prev;
      return [...prev, id];
    });
  };

  const selectedNames = MODELS.filter((m) => selectedCompareIds.includes(m.id))
    .map((m) => m.name)
    .join(', ');

  return (
    <div className="min-h-screen bg-[var(--bg-ground)] text-[var(--ink-primary)]">
      <Navbar selectedCount={selectedCompareIds.length} />

      <main>
        <Hero />

        <Leaderboard
          selectedCompareIds={selectedCompareIds}
          onToggleCompare={handleToggleCompare}
          maxCompare={MAX_COMPARE_MODELS}
        />

        <SectionPlaceholder
          id="compare"
          indexLabel="02 / Model Comparison"
          title="Side-by-Side Comparison Matrix"
          description="Upcoming section: compare up to 3 pinned models across accuracy categories, output speed, TTFT, context window, and cost-efficiency trade-offs."
          meta={`Currently pinned (${selectedCompareIds.length}/${MAX_COMPARE_MODELS}): ${selectedNames || 'None'}`}
        />

        <SectionPlaceholder
          id="methodology"
          indexLabel="03 / Methodology"
          title="Evaluation Protocol & Composite Weights"
          description="Upcoming section: transparent breakdown of GPQA Diamond, SWE-bench Verified, MATH-500, and LiveCodeBench weights plus 3:1 blended pricing formula."
        />
      </main>
    </div>
  );
}

export default App;
