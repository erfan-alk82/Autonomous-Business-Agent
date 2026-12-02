# Documentation Rules

These rules apply to all work performed in this repository.

## Documentation First

- Documentation must be reviewed before implementation.
- Existing ADRs must be respected.
- Do not assume undocumented behavior.
- If documentation conflicts with the code, identify the conflict before changing either.

## Keep Documentation Updated

Whenever a change affects any of the following, update the relevant documentation:

- System architecture
- Component responsibilities
- API endpoints or contracts
- Database schema
- Environment variables
- Installation or development setup
- Security and authorization behavior
- Agent workflows
- Tool execution and human approval

## ADR Policy

For significant architectural decisions:

1. Explain the problem.
2. List considered alternatives.
3. Explain the selected approach.
4. Document consequences and trade-offs.
5. Create or update an ADR under `docs/decisions/`.

Never silently replace an existing architectural decision.

## Language

All repository documentation must be written in English.

Keep documentation concise, accurate, and consistent with the actual implementation.
