# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Refine dev server (Vite)
- `npm run build` — type-check (`tsc`) then build (`refine build`)
- `npm run start` — serve the production build
- `npm run refine` — Refine CLI passthrough (e.g. `npm run refine -- <command>` for codegen/add-ons)

There is no configured `lint` or `test` script, and no test framework is installed. ESLint config exists (`eslint.config.js`) but must be invoked directly, e.g. `npx eslint .`.

## Architecture

This is a [Refine](https://refine.dev) admin-panel frontend (React 19 + React Router v7 + shadcn/ui + Tailwind v4), scaffolded via `create-refine-app`.

- **`src/App.tsx`** is the composition root: wraps the app in `RefineKbarProvider` → `ThemeProvider` → `DevtoolsProvider` → `Refine`, and declares `resources` (name, `list`/`create`/... routes, sidebar meta) inline. Routes are wired separately via React Router's `<Routes>`/`<Route>` inside the same file — adding a resource requires updates in **both** the `resources` array and the `<Routes>` tree.
- **Data layer**: `src/providers/data.ts` exports a single `dataProvider` implementing Refine's `DataProvider` interface (`getList`, `getOne`, `create`, `update`, `deleteOne`, `getApiUrl`). It is currently a hand-written stub, not the `@refinedev/simple-rest`/`@refinedev/rest` provider that's installed as a dependency — most methods throw or return empty data. The base URL is passed as a literal in `App.tsx` (`dataProvider('https://api.fake-rest.refine.dev')`) rather than sourced from `src/providers/constants.ts` (`API_URL`) or the `VITE_API_URL` env var.
- **Two component families under `src/components/`**:
  - `components/ui/*` — shadcn/ui primitives (installed/configured via `components.json`: `new-york` style, `neutral` base color, no prefix). Regenerate/add these with the `shadcn` CLI rather than hand-rolling.
  - `components/refine-ui/*` — Refine's headless UI kit built on top of the shadcn primitives (buttons, data-table, form, layout, notification, theme, views). Page-level code should compose from here (e.g. `ListView`, `DataTable`, `CreateButton`) rather than assembling raw shadcn primitives.
- **Pages** live under `src/pages/<resource>/{list,create,edit,show}.tsx` matching the resource routes declared in `App.tsx`. `SubjectsList` (`src/pages/subjects/list.tsx`) is the fullest example: it drives `@refinedev/react-table`'s `useTable` with `refineCoreProps` (server-side pagination/filters/sorters) and `@tanstack/react-table` `ColumnDef`s, plus local UI state for search/department-filter that feeds into `filters.permanent`.
- **Domain types** live in `src/Types/index.ts` (capitalized directory — not the conventional lowercase `src/types/`) and app-specific constants (e.g. `DEPARTMENTS`, `DEPARTMENT_OPTIONS`) in `src/Constants/index.ts`, distinct from `src/providers/constants.ts` which only holds `API_URL`. Import via the `@/` path alias (mapped to `src/*` in both `tsconfig.json` and `vite.config.ts`).

### Known gaps in the current WIP state

- `App.tsx` imports `./pages/login`, `./pages/register`, and `./pages/forgot-password`, none of which exist under `src/pages/` yet — the app will not compile/run until these are added.
- `src/providers/data.ts` has a typo (`asyc` instead of `async`) in `getList`, and `getOne`/`create`/`update`/`deleteOne` are unimplemented (throw `Error('This funcion is not present in mock')`).
- `src/pages/dashboart.tsx` (typo'd filename) is the actual dashboard page component; `App.tsx` imports it under two different aliases (`Dashboart` and `Dashboard`) from two different paths (`@/pages/dashboard.tsx` and `@/pages/dashboart.tsx`), only one of which exists on disk.
