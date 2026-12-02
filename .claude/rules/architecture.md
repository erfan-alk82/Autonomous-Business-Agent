# Architecture Rules

## System Design
- Follow the decisions in docs/decisions/ (ADRs).
- Update ADRs when changing fundamental patterns.
- Document data flow in docs/architecture/data-flow.md before implementing new features.

## Service Boundaries
- Clear separation between pps/ (applications) and crates/ (libraries).
- Rust owns: workflow lifecycle, security, tool execution, audit.
- Python owns: LLM interaction, planning, AI orchestration.
- Never move responsibilities between layers without ADR approval.

## Data Consistency
- Use Saga pattern or eventual consistency for distributed transactions.
- Implement idempotency keys for operations that must not be duplicated.
- Use outbox pattern for reliable event publishing.

## Project Specifics
- Hybrid Architecture: See docs/decisions/0001-hybrid-architecture.md.
- Monorepo: See docs/decisions/0002-monorepo-structure.md.
- Components: Documented in docs/architecture/system-components.md.
