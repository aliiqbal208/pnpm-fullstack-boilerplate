## pnpm Monorepo Starter

A minimal pnpm workspaces monorepo with:
- Portal: Vite + React (TypeScript)
- Server: Fastify + Prisma
- Shared: Reusable UI components and utilities (TypeScript)

Use this as a foundation and extend for production needs.

---

### Tech Stack
- pnpm workspaces
- TypeScript
- Vite + React
- Fastify
- Prisma ORM

---

### Workspace Layout
```
packages/
  portal/     # Vite + React SPA
  server/     # Fastify API + Prisma
  shared/     # Shared components and utilities
```

Workspace is configured via `pnpm-workspace.yaml` to include `./packages/**`.

---

### Prerequisites
- Node.js 18+ (LTS recommended)
- pnpm 8+
- A PostgreSQL (or your chosen) database for Prisma

---

### Quick Start
1) Install dependencies at the repo root
```
pnpm install
```

2) Prepare environment variables
- Create a `.env` in `packages/server/` with at least:
```
DATABASE_URL="postgresql://user:password@localhost:5432/appdb?schema=public"
API_PORT=3000
```

3) Set up the database schema
```
cd packages/server
pnpm db:gen
pnpm db:push      # or: pnpm db:migrate
```

4) Run the apps in development
- Portal
```
cd packages/portal
pnpm dev
```

- Server
```
cd packages/server
pnpm dev
```

---

### Scripts Reference

Root `package.json` (selected):
- `test`: placeholder

`packages/portal/package.json`:
- `dev`: Start Vite dev server
- `build`: Type-check and build for production
- `lint`: Lint source files
- `preview`: Preview production build

`packages/server/package.json`:
- `dev`: Start Fastify with nodemon (TypeScript)
- `db:migrate`: Run Prisma migrations (dev)
- `db:push`: Push Prisma schema to DB (no migration files)
- `db:gen`: Generate Prisma client
- `db:studio`: Open Prisma Studio

`packages/shared/package.json`:
- `build`: TypeScript build (composite)
- `clean`: Remove build output

Tip: you can run scripts across workspaces using filters, for example:
```
pnpm -r run build             # build all
pnpm --filter @pnpm-monorepo/portal dev
pnpm --filter "./packages/*" run lint
```

---

### API Overview (Server)
Base URL: `http://localhost:${API_PORT}` (default 3000)

Public routes:
- `POST /auth/signup` — register a user (Ajv-validated request body)

Private routes (require auth middleware):
- `GET /user/` — list users
- `GET /user/:id` — get user by id
- `GET /user/:id/drafts` — get draft posts for user

See `packages/server/src/routes/` and `packages/server/src/modules/**` for details.

---

### Prisma
- Schema: `packages/server/prisma/schema.prisma`
- Common workflow:
```
cd packages/server
pnpm db:gen       # generate client
pnpm db:migrate   # or: pnpm db:push
pnpm db:studio    # inspect data
```

---

### Development Notes
- The `shared` package exports UI components and utilities consumed by `portal`.
- Ensure `shared` is built before consuming precompiled artifacts, or rely on TS project references.
- Configure CORS/proxy if the portal calls the API during development (e.g., Vite devServer proxy).

---

### Suggested Improvements (to make it more advanced)
- Add root-level scripts: orchestrate `dev`, `build`, `lint`, and `test` with workspace filters.
- Introduce task caching with Turborepo or Nx for faster builds.
- Add CI (GitHub Actions): install, typecheck, lint, test, build, and prisma migration checks.
- Add Prettier + ESLint configs at the root and align per-package rules.
- Introduce `.env.example` and strict env validation (e.g., `zod` or `envalid`).
- Dockerize server and database; add `docker-compose` for local dev.
- Add testing:
  - Portal: Vitest + React Testing Library
  - Server: Vitest/Jest + supertest
- Versioning/release: Changesets + semantic-release for automated releases of `shared`.
- API typing: generate OpenAPI or adopt tRPC; derive client types for portal.
- Code quality: commitlint + husky pre-commit hooks (lint-staged).
- Observability: pino transport config per env, request logging, and error boundaries.
- Production builds: Vite preview behind reverse proxy, Fastify with proper CORS/helmet, and env-specific configs.

---

### Contributing
1) Create a feature branch
2) Keep edits scoped and lint cleanly
3) Update docs/README if behavior changes
4) Open a PR with a concise description

---

### License
ISC (see `package.json`)
