# Print Hub website

Website + staff dashboard for Print Hub Printing Services (print shop, Abu Dhabi). npm workspaces:

- `client/`: React 19, TypeScript 5.9, Vite 8, Tailwind v4, React Router 7, TanStack Query 5, react-hook-form + zod 4, Vitest.
- `server/`: Node.js + Express 5 (TypeScript, ESM, run with `tsx` in dev), SQLite via built-in `node:sqlite`, multer, JWT httpOnly cookie for staff, zod. Not Next.js.

## Conventions

- Client imports use the `@/` alias. Pages go in `client/src/pages/` and are registered lazily in `client/src/router.tsx`.
- Client calls the API through `api()` in `client/src/lib/api.ts` (paths are relative to `/api`); wrap in TanStack Query hooks in `client/src/hooks/`.
- Business contact details live only in `client/src/content/business.ts`; the service catalogue only in `server/src/data/services.ts` (upserted by slug on server start).
- Schema changes: add `CREATE TABLE IF NOT EXISTS` / guarded `ALTER TABLE` in `server/src/db.ts`.
- Validate every request body with zod on the server. Staff routes go after `adminRouter.use(requireAdmin)`.
- Server imports use `.js` extensions (NodeNext).
- Never commit `.env*` files except `.env.example`; `server/data` and `server/uploads` are runtime data.

## Before finishing a change

From the root: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:run` must all pass.

## Notes

- ESLint, not oxlint: Windows Application Control on the dev machine blocks oxlint's native binary.
- TypeScript pinned to 5.9: typescript-eslint does not support TypeScript 7 yet.
- In `useEffect`, never return a call's result implicitly (`() => window.scrollTo(...)`); Chrome's scrollTo returns a Promise and React treats it as the cleanup.
