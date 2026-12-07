import { useState } from 'react';
import { Hero } from './components/Hero';
import { Leaderboard } from './components/Leaderboard';
import { Navbar } from './components/Navbar';
import { CompareSection } from './components/CompareSection';
import { MethodologySection } from './components/MethodologySection';
import { Footer } from './components/Footer';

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

  const handleClearAll = () => setSelectedCompareIds([]);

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

        <CompareSection
          selectedCompareIds={selectedCompareIds}
          onToggleCompare={handleToggleCompare}
          onClearAll={handleClearAll}
          maxCompare={MAX_COMPARE_MODELS}
        />

        <MethodologySection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
