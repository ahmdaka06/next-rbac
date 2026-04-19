# Repository Notes

## Stack
- Single Next.js 16.1 app with App Router and React 19.
- TypeScript is `strict`; root import alias is `@/*`.
- UI uses shadcn/Radix; component aliases are defined in `components.json` and point into `src/presentation/components`.

## Commands
- Install with one package manager per change set. `package-lock.json` and `bun.lock` both exist, but `package.json` scripts are standard npm/Next scripts.
- Main local loop: `npm run dev`
- Validation actually available in this repo: `npm run lint`, `npm run build`
- There is no test script configured in `package.json`.

## Known Gotchas
- `.husky/pre-commit` is stale for this checkout: it assumes sibling `backend/` and `frontend/` directories and runs `bun` plus `golangci-lint`. Do not treat it as valid verification for this repo.
- `README.md` is the default `create-next-app` template and is not a reliable source of repo behavior.
- `NEXT_PUBLIC_DEMO_MODE=true` activates `proxy.ts`, which redirects nearly every non-static route to `/demo`. If routing looks wrong in dev, check that env first.
- `.env.example` points the frontend at a backend API on `http://localhost:8080/api/v1`; many auth/RBAC screens depend on that backend being up.

## Structure
- `app/` contains route entrypoints. `app/page.tsx` renders `LandingPage` from `src/presentation/components/pages/landing-page.tsx`.
- `app/providers.tsx` is the main client bootstrap: React Query, theme, toast, and `next-intl` message loading all start there.
- `src/domain/services/*` holds axios-based API clients and auth/RBAC/user service calls.
- `src/infrastructure/stores/*` holds persisted Zustand stores; auth state and locale state hydrate on the client.
- `src/presentation/components/*` is the main UI layer. Shared shadcn UI lives in `src/presentation/components/ui`.
- `api-docs/*.md` documents the expected backend RBAC/auth contracts; keep it aligned with frontend service changes.

## i18n And State
- `i18n.ts` uses async `cookies()` and loads messages from `locales/en.json` and `locales/id.json`.
- `app/providers.tsx` also lazy-loads locale messages client-side from `../locales/${locale}.json`; if you add a locale, update both `i18n.ts` and `locales/`.
- Auth uses a persisted Zustand store in `src/infrastructure/stores/auth-store.ts`; axios auth header and token refresh behavior are wired through `src/domain/services/api-client.ts`.

## Agent Workflow
- Prefer verifying changes with `npm run lint` first, then `npm run build`.
- For auth, permissions, users, or API shape changes, inspect both `src/domain/services/*.ts` and the matching file in `api-docs/` before editing.
- When touching routes, remember that root layout hard-codes dark mode on `<html>` and wraps everything with `Providers`.
