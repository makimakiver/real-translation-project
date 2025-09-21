# Repository Guidelines

## Project Structure & Module Organization
- App Router (Next.js): `src/app/` holds routes like `page.tsx`, nested routes (e.g., `src/app/room/[pin]/page.tsx`), and layout in `src/app/layout.tsx`.
- UI components: `src/app/components/` (e.g., `TranslationBox.tsx`, `CameraPreview.tsx`).
- Styles: global styles in `src/app/globals.css`, component styles via CSS Modules (e.g., `ui.module.css`). Tailwind v4 is enabled through PostCSS.
- Static assets: `public/` (SVGs, icons).
- Config: `next.config.ts`, `eslint.config.mjs`, `tsconfig.json` (path alias `@/*` → `src/*`).

## Build, Test, and Development Commands
- `npm run dev` — start local dev server at http://localhost:3000.
- `npm run build` — production build (Next.js).
- `npm start` — run the built app.
- `npm run lint` — run ESLint with Next.js/TypeScript config.

## Coding Style & Naming Conventions
- Language: TypeScript, strict mode enabled (`tsconfig.json`).
- React: functional components; use Server Components by default. Add `"use client"` only when needed (state, effects, browser APIs).
- Naming: components `PascalCase` (e.g., `RoomQR.tsx`); hooks `useX.ts`; utilities `camelCase.ts`.
- Routing: follow Next.js file rules (`page.tsx`, `layout.tsx`, dynamic segments like `[pin]`).
- Imports: use `@/` alias (e.g., `@/app/components/TranslationBox`).
- Styling: prefer Tailwind utilities and CSS Modules for component-scoped styles. Keep global CSS minimal.
- Linting: fix issues surfaced by `npm run lint` before committing.

## Testing Guidelines
- Current status: no test suite committed yet.
- Recommended: Jest + React Testing Library for unit/UI tests; Playwright for E2E as the app grows.
- Conventions: co-locate tests as `*.test.ts(x)` next to source or under `src/__tests__/`.
- Coverage: target 80%+ for new/changed code once testing is introduced.

## Commit & Pull Request Guidelines
- Commits: prefer Conventional Commits (e.g., `feat: add QR room join`, `fix(room): handle invalid pin`). Keep changes scoped and clear.
- PRs: include a concise summary, screenshots or clips for UI changes, and mention related issues (e.g., `Closes #123`). Ensure CI (lint/build) passes.
- Review: address feedback with follow-up commits; avoid force-push after review starts unless requested.

## Security & Configuration Tips
- Environment: use `.env.local` for secrets; never commit `.env*` files. Access via `process.env` or Next public vars (`NEXT_PUBLIC_*`).
- Build artifacts: `.next/` and `out/` are ignored; do not commit.
- Performance: prefer server-side data work; keep client bundles lean.
