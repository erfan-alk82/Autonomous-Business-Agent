# AGENTS.md

# Project Instructions for OpenAI Codex

## 1. Mandatory Documentation Review

Before making any code changes, implementing features, fixing bugs, refactoring, or proposing architectural changes, you MUST read and understand the project's documentation.

The documentation is the primary source of truth for this repository.

Read the following files:

### Project Overview

- `README.md`

### Architecture

- `docs/architecture/overview.md`
- `docs/architecture/system-components.md`
- `docs/architecture/data-flow.md`

### Architecture Decision Records

- `docs/decisions/0001-hybrid-architecture.md`
- `docs/decisions/0002-monorepo-structure.md`
- `docs/decisions/0003-agent-orchestration.md`
- `docs/decisions/0004-human-in-the-loop.md`

### Development

- `docs/development/roadmap.md`
- `docs/development/sprint-1.md`
- `docs/development/setup.md`
- `docs/development/coding-standards.md`

### Repository Guidelines

- `CONTRIBUTING.md`
- `SECURITY.md`

If any referenced document is missing, report it instead of silently assuming its contents.

Re-read the relevant documentation whenever a task involves an area whose requirements or architecture may have changed.

## 2. Documentation Is the Source of Truth

- Follow the approved architecture and Architecture Decision Records (ADRs).
- Do not introduce architectural changes without explaining why they are necessary.
- Do not silently contradict existing documentation.
- If an implementation requires a change to an architectural decision, propose the change and update the relevant ADR after approval.
- Keep documentation synchronized with code changes.

## 3. Project Architecture

This project uses a hybrid architecture:

- Rust with Axum and Tokio for the core API, workflow lifecycle, authorization, policy enforcement, controlled tool execution, and application-level orchestration.
- Python with FastAPI and LangGraph for LLM integration, AI planning, agent graphs, prompts, and evaluation.
- Next.js, TypeScript, and Tailwind CSS for the frontend.
- PostgreSQL with SQLx for persistence.

Do not move responsibilities between Rust and Python without reviewing the architecture documentation and ADRs.

## 4. Specialized Rule Categories

When working on specific technical domains, you MUST consult the corresponding rule file in `.claude/rules/`:

| Domain                 | Rule File                             | Scope & Key Areas                                                                                |
| ---------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Rust Engineering**   | `.claude/rules/rust-engineering.md`   | Ownership, Error Handling, Axum, Tokio, Architecture patterns for `apps/api-rust/` and `crates/` |
| **Python Engineering** | `.claude/rules/python-engineering.md` | FastAPI, Type Hints, Async patterns, Modular structure for `apps/ai-python/`                     |
| **AI/ML Engineering**  | `.claude/rules/ai-ml-engineering.md`  | LLM integration, Prompt Engineering, RAG implementation, Evaluation frameworks                   |
| **Agent Engineering**  | `.claude/rules/agent-engineering.md`  | Agent design patterns, Workflow orchestration, Tool Calling mechanisms                           |
| **MCP**                | `.claude/rules/mcp.md`                | MCP Server/Client development, Integration patterns, Security considerations                     |
| **Database**           | `.claude/rules/database.md`           | PostgreSQL optimization, SQLx usage, Schema design, Migration strategies                         |
| **Testing/TDD**        | `.claude/rules/testing-tdd.md`        | Unit testing, Integration testing, Agent-specific testing approaches                             |
| **Security**           | `.claude/rules/security.md`           | Permission checks, Secrets management, Vulnerability scanning                                    |
| **Architecture**       | `.claude/rules/architecture.md`       | System design principles, Service boundaries, ADR maintenance                                    |
| **Code Review**        | `.claude/rules/code-review.md`        | Quality standards, Risk assessment, Review checklists                                            |
| **Documentation**      | `.claude/rules/documentation.md`      | ADR standards, Code documentation, README maintenance                                            |

**Implementation Requirement**: These rule files contain mandatory standards for their respective domains. Read and apply the relevant rule file(s) before implementing changes in that domain.

## 5. Agent Safety and Execution Rules

- Treat all LLM-generated plans and tool arguments as untrusted input.
- Never allow an AI-generated plan to bypass Rust-side validation and authorization.
- Sensitive or irreversible actions must require explicit human approval.
- Never execute external actions merely because an LLM suggested them.
- Keep tool execution controlled, auditable, and permission-aware.

## 6. Engineering Standards

- Prefer maintainable, modular, testable implementations.
- Follow the conventions in `docs/development/coding-standards.md`.
- **Follow the specialized rules in `.claude/rules/` relevant to the current task.**
- Add or update tests when changing behavior.
- Handle errors explicitly.
- Avoid unnecessary dependencies and abstractions.
- Do not introduce secrets, credentials, or real API keys into the repository.
- Keep `.env.example` updated when environment variables change.

## 7. Implementation Workflow

For each task:

1. Review the relevant documentation.
2. **Read the relevant rule file(s) from `.claude/rules/` based on the domain (Rust, Python, AI/ML, Agent, MCP, Database, Testing, Security, Architecture, or Documentation).**
3. Inspect the existing implementation before changing anything.
4. Identify the affected components and dependencies.
5. Explain the implementation approach for non-trivial changes.
6. Implement the smallest maintainable solution following both general and domain-specific rules.
7. Run relevant tests, formatting, and linting.
8. Update documentation if behavior, setup, APIs, or architecture changed.
9. Summarize changed files, validation results, and remaining concerns.

## 8. Scope Control

- Follow the current roadmap and sprint priorities.
- Do not implement future-phase features unless explicitly requested.
- Do not add Redis, MCP integrations, or additional infrastructure prematurely.
- Avoid unnecessary rewrites of working code.

## 9. Communication

When uncertain about an architectural decision, ask before making a potentially breaking change.

Always explain important trade-offs and assumptions.

The goal is to build a production-oriented, secure, maintainable open-source AI engineering project — not just a working demo.
