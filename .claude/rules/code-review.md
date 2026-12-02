# Code Review Rules

## Review Checklist
- **Quality**: Is the code idiomatic to the language (Rust/Python/TS)?
- **Safety**: Any potential panics, unwraps, or unsafe blocks without justification?
- **Performance**: Any obvious N+1 queries or blocking operations in async contexts?
- **Security**: Proper input validation? Secrets exposed? Injection vulnerabilities?

## Focus Areas
- Error handling completeness (no silent failures).
- Test coverage for new logic (unit + integration).
- Documentation updates (README, ADRs, inline comments).
- Backward compatibility (API changes, database migrations).

## Language-Specific Checks
- **Rust**: No .unwrap() in production paths; proper error types; async safety.
- **Python**: Type hints present; no mutable default arguments; async/await consistency.
- **TypeScript**: No ny without justification; proper error boundaries.

## Risk Assessment
- Does this change break backward compatibility?
- Are there migration risks (database, API)?
- Performance impact on existing workflows?
- Security implications (new dependencies, exposed endpoints)?
