# Manufacturing Learning Studio

An interactive, browser-only learning environment for building practical manufacturing fluency—from factory flow, Lean, Six Sigma, TPM, and OEE through ISA-95, supply chain, industrial data, AI, and OT governance.

The studio is deliberately **problem first**:

> Physical process → operational problem → manufacturing framework → measurable loss → required data → software or AI option → accountable action → verified outcome

It contains no backend, account, telemetry, production connection, API key, or hosted AI. Core learning, simulations, notes, assessments, and progress work locally in the browser.

## What is included

- A guided 11-lesson curriculum with simple, practical, and professional explanation levels.
- A truthful dashboard separating completion, knowledge checks, scenario readiness, and evidence.
- Interactive OEE, takt/flow, inventory, and maintenance simulators.
- OEE calculation trail, loss analysis, warnings, evidence tracking, and CSV export.
- Automotive, food and beverage, and pharmaceutical industry labs.
- ISA-95 activity map and edge/site/cloud workload decisions.
- Fifteen operational problem maps and a locally saved, exportable solution canvas.
- Representative technology landscape linked only to official product sources—without rankings.
- Knowledge and scenario assessments with immediate explanatory feedback.
- Global search (`/` or `Cmd/Ctrl+K`), glossary, references, field guide, bookmarks, and notes.
- Local progress export/import/reset with explicit validation and confirmation.
- Responsive navigation, keyboard focus, reduced motion, high contrast, chart text, and table alternatives.
- Installable offline PWA shell.

## Run locally

Requires Node.js 20 or newer.

```bash
npm ci --include=dev
npm run dev
```

Open `http://localhost:5314/demo/ai-manufacturing/`.

Other commands:

```bash
npm run build    # type-check and production bundle
npm run test     # formula and deterministic simulation tests
npm run lint     # static analysis
npm run preview  # production preview on port 4314
```

## Architecture

```text
src/
  App.tsx          route-based learning application and interaction components
  data.ts          typed local curriculum, industries, problems, glossary, tools
  formulas.ts      UI-independent calculations and seeded simulations
  formulas.test.ts formula, boundary, and reproducibility coverage
  store.ts         local learner preferences, notes, evidence, and progress
  styles.css       manufacturing design system and responsive/accessibility rules
```

State is persisted with Zustand to versioned `localStorage`. Export files contain `appVersion`, `schemaVersion`, `exportedAt`, and a learner-owned payload. Static assets and the application shell are precached by Workbox through `vite-plugin-pwa`.

## Formula boundaries

The calculation layer is independent of UI and includes OEE, takt, DPMO, MTBF, MTTR, approximate availability, reorder point, EOQ, and Little’s Law. Invalid denominators return non-results or explicit warnings. OEE performance over 100% is surfaced for investigation and is never silently capped.

The inventory simulation uses a stored integer seed. Identical inputs and seeds reproduce identical 180-day runs.

## Privacy and safety

- Nothing is uploaded, tracked, fingerprinted, or synchronized.
- External links are optional and open only when selected.
- No feature connects to or controls production equipment.
- Deterministic safety and control remain the responsibility of appropriately engineered systems.
- AI examples always include workflow integration, accountable review, fallback, and value/guardrail measures.

## Content guidance

This is an independent educational application, not an implementation standard, accredited certification, statistical package, safety system, or vendor recommendation. Standards and product positions change; verify authoritative requirements and current vendor scope before real-world decisions. Product links were reviewed in August 2026.

The implementation follows [`manufacturing_learning_studio_specification.md`](./manufacturing_learning_studio_specification.md). The specification remains the source of truth for future curriculum depth and advanced visual expansions.

## License

MIT. See [LICENSE](./LICENSE).
