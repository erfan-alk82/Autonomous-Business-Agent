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

## Available Rule Files

Check `.claude/rules/` for domain-specific rules. Read only the file relevant to your current task:

- Rust work → rust-engineering.md
- Python/AI work → python-engineering.md + ai-ml-engineering.md
- Database changes → database.md
- New features → architecture.md + testing-tdd.md

## Specialized Rule Categories

When working on specific domains, you MUST consult the corresponding rule file in `.claude/rules/`:

| Domain                 | Rule File                             | Scope                                                                |
| ---------------------- | ------------------------------------- | -------------------------------------------------------------------- |
| **Rust Engineering**   | `.claude/rules/rust-engineering.md`   | `apps/api-rust/`, `crates/` - Ownership, Error Handling, Axum, Tokio |
| **Python Engineering** | `.claude/rules/python-engineering.md` | `apps/ai-python/` - FastAPI, Type Hints, Async patterns              |
| **AI/ML Engineering**  | `.claude/rules/ai-ml-engineering.md`  | LLM integration, Prompt Engineering, RAG, Evaluation                 |
| **Agent Engineering**  | `.claude/rules/agent-engineering.md`  | Agent design, Workflow orchestration, Tool Calling                   |
| **MCP**                | `.claude/rules/mcp.md`                | MCP Server/Client development and integration                        |
| **Database**           | `.claude/rules/database.md`           | PostgreSQL, SQLx, Schema design, Migrations                          |
| **Testing/TDD**        | `.claude/rules/testing-tdd.md`        | Unit tests, Integration tests, Agent testing                         |
| **Security**           | `.claude/rules/security.md`           | Permissions, Secrets management, Vulnerability checks                |
| **Architecture**       | `.claude/rules/architecture.md`       | System design, Service boundaries, ADRs                              |
| **Code Review**        | `.claude/rules/code-review.md`        | Quality checks, Risk assessment, PR reviews                          |
| **Documentation**      | `.claude/rules/documentation.md`      | ADR maintenance, Code docs, README updates                           |

**Usage**: Before implementing features in any of these domains, read the corresponding rule file and follow its specific guidelines in addition to these general instructions.

## Development Principles

- Follow existing ADRs.
- Follow `docs/development/coding-standards.md`.
- Follow the specialized rules in `.claude/rules/` relevant to your current task.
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
2. **Read the relevant rule file(s) from `.claude/rules/` based on the domain you're working in.**
3. Inspect the existing codebase.
4. Explain the proposed approach when the task is non-trivial.
5. Implement the change following both general and domain-specific rules.
6. Run relevant tests and quality checks.
7. Update documentation when needed.
8. Summarize the changes and any outstanding issues.

## Architectural Changes

Do not silently change the approved architecture.

If a task requires changing an ADR:

- Explain the reason.
- Describe alternatives and trade-offs.
- Identify affected components.
- Propose the ADR update.
- Wait for approval when the change materially affects the architecture.

## Final Objective

Build a secure, maintainable, production-oriented Autonomous Business Agent that demonstrates strong AI Engineering and Software Engineering practice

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
