# Web (Frontend)

Next.js (App Router) + TypeScript + Tailwind CSS frontend for Autonomous Business Agent.

Currently serves a single "coming soon" landing page. Product UI (chat, workflow status, approvals, reports) will be added in later phases — see [the roadmap](../../docs/development/roadmap.md).

## Libraries

Chosen per `.claude/rules/frontend-architecture.md` and `.claude/rules/api-design.md`:

| Concern                    | Library                                       |
| -------------------------- | --------------------------------------------- |
| Client state               | `zustand`                                     |
| Server state               | `@tanstack/react-query` (+ devtools, dev only) |
| Forms and validation       | `react-hook-form`, `zod`, `@hookform/resolvers` |
| Conditional class names    | `clsx`, `tailwind-merge`                      |
| Dark mode                  | `next-themes`                                 |
| API types from OpenAPI     | `openapi-typescript` (dev only)               |

List virtualization (`react-window`) will be added when a list over 100 items exists.

## Local development

Requires Node.js 24 LTS (or newer).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Docker

The app builds with `output: "standalone"` into a small, non-root runtime image (see `Dockerfile`). It is normally started from the repository root together with PostgreSQL and Redis:

```bash
docker compose up -d --build web
```

## Structure

```text
src/app/
├── layout.tsx    # Root layout, fonts, metadata
├── page.tsx      # Coming soon page
├── loading.tsx   # Route loading state
├── error.tsx     # Route error boundary
└── globals.css   # Design tokens (light/dark) and Tailwind theme
```

> This project uses Next.js 16. APIs may differ from older versions; consult `node_modules/next/dist/docs/` before changing framework-level code.
