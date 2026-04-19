# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js 16 application using the App Router. Route entry points live in `app/`, including feature areas such as `app/admin`, `app/auth`, `app/demo`, `app/docs`, `app/home`, and `app/settings`. Shared application code is organized under `src/`: `application/hooks` for app-level hooks, `domain/services` for API and RBAC services, `infrastructure/stores` for Zustand stores, `lib` for utilities and demo support, and `presentation/components` for UI, layouts, forms, and page components. Static assets live in `public/`, translations in `locales/`, and endpoint notes in `api-docs/`.

## Build, Test, and Development Commands

- `npm run dev`: start the local Next.js development server.
- `npm run build`: create a production build and run Next.js type/build checks.
- `npm run start`: serve the production build after `npm run build`.
- `npm run lint`: run ESLint with the Next.js core-web-vitals and TypeScript presets.
- `npm install`: install dependencies from `package-lock.json`.

The repository also contains `bun.lock`; keep one package manager workflow consistent in a change set and avoid mixing lockfile updates unless dependency updates require it.

## Coding Style & Naming Conventions

Use TypeScript and React function components. Keep route files aligned with Next.js conventions: `page.tsx`, `layout.tsx`, and colocated route folders under `app/`. Use kebab-case for component filenames such as `protected-route.tsx`; use PascalCase for exported React components and camelCase for hooks, functions, and variables. Prefer the `@/*` path alias from `tsconfig.json` for root-relative imports. Follow the existing Tailwind CSS and shadcn/Radix component style in `src/presentation/components/ui`.

## Testing Guidelines

No app-level test runner is currently configured. Before submitting changes, run `npm run lint` and `npm run build`. When adding tests, place them near the code they cover or in a clear test directory, and use `*.test.ts` or `*.test.tsx` naming. Prioritize RBAC permission logic, auth flows, form validation, and service-layer behavior.

## Commit & Pull Request Guidelines

Git history is not available in this checkout, so use clear, imperative commit subjects such as `Add role permission editor` or `Fix auth redirect state`. Keep commits focused and avoid bundling unrelated formatting churn. Pull requests should include a short summary, validation steps (`npm run lint`, `npm run build`), linked issues when applicable, and screenshots or screen recordings for UI changes.

## Security & Configuration Tips

Copy `.env.example` to `.env` for local configuration and never commit real credentials. Keep API client changes centralized in `src/domain/services/api-client.ts`, and update `api-docs/` when request or response contracts change.
