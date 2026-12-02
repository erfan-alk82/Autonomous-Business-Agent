# CLAUDE.md

# Project Instructions for Claude Code

## Mandatory: Read Project Documentation First

Before starting any implementation, code modification, debugging, refactoring, or architectural discussion, read the project's documentation.

The documentation is the source of truth for this project.

You MUST review:

- `README.md`
- `docs/architecture/overview.md`
- `docs/architecture/system-components.md`
- `docs/architecture/data-flow.md`
- `docs/decisions/0001-hybrid-architecture.md`
- `docs/decisions/0002-monorepo-structure.md`
- `docs/decisions/0003-agent-orchestration.md`
- `docs/decisions/0004-human-in-the-loop.md`
- `docs/development/roadmap.md`
- `docs/development/sprint-1.md`
- `docs/development/setup.md`
- `docs/development/coding-standards.md`
- `CONTRIBUTING.md`
- `SECURITY.md`

If a document does not exist, report that fact. Never invent its contents.

For subsequent tasks, re-read the documentation relevant to the files and components being changed.

## Project Context

This repository is an open-source Autonomous Business Agent built with a hybrid architecture.

### Rust

Rust is responsible for:

- Core API using Axum and Tokio
- Application workflow lifecycle
- Authentication and authorization
- Permission and policy enforcement
- Controlled tool execution
- Audit and application-level coordination

### Python

Python is responsible for:

- FastAPI AI service
- LLM provider integrations
- LangGraph workflows
- AI planning and orchestration
- Prompt management
- Evaluation

### Frontend

The frontend uses:

- Next.js
- TypeScript
- Tailwind CSS

### Data

The persistence layer uses PostgreSQL and SQLx.

## Critical Architecture Rules

1. Rust owns application-level workflow lifecycle and security enforcement.
2. Python and LangGraph own AI-specific orchestration.
3. LLM-generated plans are proposals, not trusted commands.
4. Rust must validate and authorize actions before execution.
5. Sensitive actions require explicit human approval.
6. Tool execution must be controlled and auditable.

Never bypass these rules for implementation convenience.

## Development Principles

- Follow existing ADRs.
- Follow `docs/development/coding-standards.md`.
- Prefer small, focused, testable changes.
- Avoid unnecessary dependencies.
- Keep Rust and Python responsibilities clearly separated.
- Add tests for new functionality and bug fixes.
- Update documentation when implementation changes affect documented behavior.
- Never commit secrets or credentials.
- Do not implement future roadmap features without explicit approval.

## Working Procedure

For every task:

1. Read the relevant documentation.
2. Inspect the existing codebase.
3. Explain the proposed approach when the task is non-trivial.
4. Implement the change.
5. Run relevant tests and quality checks.
6. Update documentation when needed.
7. Summarize the changes and any outstanding issues.

## Architectural Changes

Do not silently change the approved architecture.

If a task requires changing an ADR:

- Explain the reason.
- Describe alternatives and trade-offs.
- Identify affected components.
- Propose the ADR update.
- Wait for approval when the change materially affects the architecture.

## Final Objective

Build a secure, maintainable, production-oriented Autonomous Business Agent that demonstrates strong AI Engineering and Software Engineering practices.
