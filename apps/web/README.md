# Web (Frontend)

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 frontend for Autonomous Business Agent.

It has two parts:

- **Public site** (`/`): landing page explaining the product, safety model, architecture and roadmap.
- **Product preview** (`/app`): the operator UI (overview, task submission, workflows, approvals, reports) running on an **in-browser mock API**. Nothing leaves the browser; it is excluded from search indexing.

## Routes

| Route                    | Purpose                                                        |
| ------------------------ | -------------------------------------------------------------- |
| `/`                      | Landing page                                                   |
| `/app`                   | Overview: counts, approvals waiting, recent workflows          |
| `/app/tasks/new`         | Submit a business task in plain language                       |
| `/app/workflows`         | All workflows, filterable by status and title (state in URL)   |
| `/app/workflows/[id]`    | Plan steps, live progress, approval callout, audit trail       |
| `/app/approvals`         | Approve or reject sensitive actions; decision history          |
| `/app/reports`, `/[id]`  | Reports with key figures, evidence-linked findings, next steps |

## Libraries

Chosen per `.claude/rules/frontend-architecture.md` and `.claude/rules/api-design.md`:

| Concern                 | Library                                         |
| ----------------------- | ----------------------------------------------- |
| Client state            | `zustand` (toasts)                              |
| Server state            | `@tanstack/react-query` (+ devtools, dev only)  |
| Forms and validation    | `react-hook-form`, `zod`, `@hookform/resolvers` |
| Conditional class names | `clsx`, `tailwind-merge`                        |
| Dark mode               | `next-themes`                                   |
| Icons                   | `lucide-react`                                  |
| API types from OpenAPI  | `openapi-typescript` (dev only)                 |
| Tests                   | Vitest, Testing Library, Playwright, axe-core   |

List virtualization (`react-window`) will be added when a list over 100 items exists.

## Structure

```text
src/
├── app/
│   ├── (marketing)/          # Public site: layout with header/footer, landing page
│   ├── app/                  # Product preview: shell layout + one folder per route
│   ├── layout.tsx            # Root: fonts, metadata, providers, toaster
│   ├── error.tsx, not-found.tsx
│   ├── robots.ts, sitemap.ts, opengraph-image.tsx
│   └── globals.css           # Design tokens (light/dark), animations
├── components/
│   ├── ui/                   # Primitives: button, badge, card, field, dialog, toaster…
│   ├── marketing/            # Landing page sections
│   └── app/                  # Product views and their parts
├── lib/
│   ├── api/
│   │   ├── schemas.ts        # Zod contracts; every response is validated
│   │   ├── client.ts         # ApiClient interface + ApiError
│   │   ├── queries.ts        # TanStack Query hooks; the one place the client is chosen
│   │   └── mock/             # In-memory mock API and synthetic seed data
│   ├── stores/               # Zustand stores
│   └── format.ts, status.ts, site.ts, use-now.ts, cn.ts
└── test/                     # Test helpers
```

### Connecting the real backend

Pages depend only on the `ApiClient` interface. When the Rust Core API exposes these endpoints, add an HTTP implementation of `ApiClient` (parsing responses with the schemas in `schemas.ts`) and switch the `api` constant in `lib/api/queries.ts`. Generate request/response types with `openapi-typescript` from the Core API's OpenAPI spec and keep the Zod schemas aligned with them. Remember to add the API origin to `connect-src` in the CSP (`next.config.ts`).

### Safety behaviour in the UI

The approval flow follows ADR 0004 and `.claude/rules/safety-hitl.md`:

- Each request shows the action, the agent's reason, risk level, who is affected (count and names) and the rollback plan.
- **Approve** asks for confirmation that restates the consequence; the safe option (Cancel) has focus.
- **Reject** happens immediately and can be undone for a few seconds.
- Unanswered requests auto-reject after 15 minutes, with a visible countdown that escalates in the last 5.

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
npm run typecheck
npm test                  # unit + component tests (Vitest)
npm run test:coverage     # with coverage thresholds (80% lines)
npm run build
```

End-to-end tests build the app and run against the production server, on desktop, mobile and dark mode. They include axe accessibility scans (WCAG 2.2 AA, no serious or critical violations) and a horizontal-overflow check for every main page:

```bash
npx playwright install chromium   # first time only
npm run test:e2e
```

## Security headers

`next.config.ts` sends a Content Security Policy and standard hardening headers on every response. The CSP is static (no nonce) so pages stay statically prerendered; it therefore allows inline scripts for Next.js bootstrapping. Revisit this when the app handles real user data.

## Docker

The app builds with `output: "standalone"` into a small, non-root runtime image (see `Dockerfile`). It is normally started from the repository root together with PostgreSQL and Redis:

```bash
docker compose up -d --build web
```

> This project uses Next.js 16. APIs may differ from older versions; consult `node_modules/next/dist/docs/` before changing framework-level code.
