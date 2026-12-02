# Git & Version Control Rules

## Commit Standards (Conventional Commits)
- Format: 	ype(scope): description
- Types: eat, ix, docs, style, efactor, 	est, chore, perf
- Scopes: ust, python, web, docs, infra, gent, db
- Examples: eat(rust): add auth middleware, ix(agent): resolve tool timeout

## Monorepo Management
- Rust: Use Cargo workspaces (root Cargo.toml includes pps/ and crates/).
- Python: Use uv or poetry with workspace support.
- Node.js: Use pnpm workspaces if adding shared UI packages.

## Branching Strategy
- main: Production-ready code.
- develop: Integration branch for features.
- eature/*: Feature branches (e.g., eature/agent-memory).
- ix/*: Bug fix branches.
- Use squash merge for feature branches to keep history clean.

## Code Review Requirements
- 1 approval required for docs, tests, and minor changes.
- 2 approvals required for architectural changes, security-related code, or database migrations.
- CI must pass (lint, test, build) before merge.
- Use PR templates with checklist (tests added, docs updated, ADR linked).
