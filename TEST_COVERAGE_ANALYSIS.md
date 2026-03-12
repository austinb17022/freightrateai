# Test Coverage Analysis

## Current State

**Test coverage: 0%** — The codebase has no tests, no test framework, and no CI pipeline.

There are no:
- Test files (`*.test.*`, `*.spec.*`, `__tests__/`)
- Test dependencies (Jest, Vitest, Testing Library, Playwright, etc.)
- Test scripts in `package.json`
- CI/CD configuration (GitHub Actions, etc.)

---

## Recommended Testing Strategy

### Priority 1: Extract and Unit-Test Business Logic

The pricing calculations in `src/app/dashboard/page.tsx` (lines 34–39) are the core of the product and currently live inline inside a React component:

```ts
const base = miles * 2.15;
const fuel = miles * 0.42;
const accessorial = (weight / 1000) * 1.35;
const subtotal = base + fuel + accessorial;
const margin = (subtotal * marginPct) / 100;
const total = subtotal + margin;
```

**Recommendation:** Extract these into a pure `calculateQuote(miles, weight, marginPct)` function in a dedicated module (e.g. `src/lib/pricing.ts`) and add unit tests covering:

| Test case | Why it matters |
|---|---|
| Typical inputs (750 mi, 28k lbs, 12%) | Baseline correctness |
| Zero miles / zero weight | Edge case — no division-by-zero, no negative totals |
| Max-range inputs (2500 mi, 45k lbs, 30%) | Boundary values matching the UI sliders |
| 0% margin | Ensure total equals subtotal |
| Fractional / non-round inputs | Floating-point precision |
| Negative inputs (defensive) | Guard against invalid data if inputs ever come from an API |

This is the **highest-value, lowest-effort** testing target because it's pure logic with no DOM dependency.

### Priority 2: Component Rendering Tests

Use React Testing Library to verify the UI components render correctly:

| Component | What to test |
|---|---|
| `Dashboard` | Renders all stat tiles, input sliders, and breakdown rows |
| `Dashboard` | Changing a slider updates the displayed values |
| `StatTile` | Renders label, value, and icon; applies highlight class when `highlight=true` |
| `Field` | Renders label, help text, and children |
| `Row` | Renders label and value; applies bold styling when `bold=true` |
| `Home` (page.tsx) | Renders hero text, feature cards, and sample quote breakdown |
| `Home` | "Open Demo Dashboard" link points to `/dashboard` |

### Priority 3: Integration / E2E Tests

Use Playwright or Cypress to verify full user flows:

- **Landing → Dashboard navigation**: Click "Open Demo Dashboard" and verify the dashboard loads.
- **Interactive quoting flow**: Move sliders and verify the displayed total updates in real time.
- **Responsive layout**: Verify the grid layout adapts on mobile vs. desktop viewports.

### Priority 4: Build and Lint Verification

- **TypeScript compilation**: `next build` should pass with zero type errors.
- **ESLint**: `next lint` should pass with zero warnings/errors.
- These should be the first checks in any CI pipeline.

---

## Recommended Test Infrastructure Setup

### Test Framework: Vitest + React Testing Library

Vitest is the best fit for this Next.js 15 + React 19 project because it's fast, has native ESM/TypeScript support, and works well with the Next.js ecosystem.

**Install:**
```bash
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

**Add scripts to `package.json`:**
```json
"test": "vitest run",
"test:watch": "vitest",
"test:coverage": "vitest run --coverage"
```

### E2E Framework: Playwright

```bash
pnpm add -D @playwright/test
npx playwright install
```

### CI Pipeline (GitHub Actions)

A minimal `.github/workflows/ci.yml` should run:
1. `pnpm install`
2. `pnpm lint`
3. `pnpm build`
4. `pnpm test`

---

## Suggested File Structure

```
src/
├── lib/
│   ├── pricing.ts              ← extracted business logic
│   └── __tests__/
│       └── pricing.test.ts     ← unit tests for calculations
├── app/
│   ├── __tests__/
│   │   ├── page.test.tsx       ← Home page tests
│   │   └── dashboard.test.tsx  ← Dashboard page tests
│   ├── page.tsx
│   ├── layout.tsx
│   └── dashboard/
│       └── page.tsx
e2e/
└── quoting-flow.spec.ts        ← Playwright E2E tests
```

---

## Summary

| Priority | Area | Effort | Impact |
|---|---|---|---|
| **P1** | Unit tests for pricing logic | Low | High — catches calculation bugs before they reach users |
| **P2** | Component rendering tests | Medium | Medium — prevents UI regressions |
| **P3** | E2E tests for user flows | Medium | High — validates the full experience |
| **P4** | CI pipeline (lint + build + test) | Low | High — prevents broken code from being merged |
