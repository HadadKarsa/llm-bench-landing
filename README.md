# EvalGrid — LLM Benchmark Landing Page

Independent LLM benchmarking landing page built with Vite, React, TypeScript, and Tailwind CSS.

## Features
- **Hero Telemetry:** Automatically summarizes top overall index, best open-weight model, peak output throughput (`tok/s`), and lowest blended API cost from the benchmark dataset.
- **Interactive Leaderboard:** Search by model/provider, filter by Proprietary vs. Open-Weight, sort across 6 metrics, and pin up to 3 models for comparison.
- **Model Comparison & Methodology (WIP):** Side-by-side comparison matrix, composite weighting breakdown, and footer.

## Tech Stack
- Vite 6 + React 19 + TypeScript 5
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `lucide-react` icons

## Development
```bash
npm install
npm run dev
```

## Build & Typecheck
```bash
npm run typecheck
npm run build
```
