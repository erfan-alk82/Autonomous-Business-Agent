# ADR 0002: Adopt a Monorepo Structure

- Status: Accepted
- Date: 2026-12-02
- Decision Owners: Project Maintainers

## Context

The project consists of multiple applications and shared libraries:

- Rust Core API
- Python AI Service
- Next.js Frontend
- Shared Rust crates
- Infrastructure configuration
- Documentation
- Integration tests

These components are closely related and must evolve together.

## Decision

Use a monorepo structure.

All applications, shared libraries, infrastructure files, and project documentation will be maintained in a single Git repository.

## Proposed Structure

```text
autonomous-business-agent/
│
├── apps/
│   ├── api-rust/
│   ├── ai-python/
│   └── web/
│
├── crates/
│   ├── domain/
│   ├── database/
│   └── tool-runtime/
│
├── infrastructure/
├── docs/
├── tests/
└── .github/
```

## Alternatives Considered

### Multiple Repositories

Advantages:

- Independent repository permissions
- Independent release cycles
- Separate project histories

Disadvantages:

- More complex development coordination
- More difficult cross-service changes
- Duplicated documentation and configuration

### Monorepo

Advantages:

- Centralized documentation
- Easier integration testing
- Shared development workflows
- Simplified cross-component changes

Disadvantages:

- Repository complexity increases over time
- CI configuration requires careful filtering
- Service-specific ownership may need additional conventions

## Consequences

Each application must remain independently testable.

The repository should maintain clear ownership boundaries between applications and shared libraries.

Build and test workflows should eventually support component-specific execution.

## Future Considerations

If a component becomes independently maintained or requires a separate release lifecycle, extracting it into a separate repository may be considered.
