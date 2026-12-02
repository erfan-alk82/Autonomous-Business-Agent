# Database Rules

## Schema Design
- Use UUIDs (v4) for primary keys; avoid auto-incrementing integers for distributed systems.
- Implement soft deletes (deleted_at timestamp) for critical business data.
- Use proper foreign key constraints for referential integrity.
- Normalize to 3NF by default; denormalize only for proven performance needs.

## Migrations
- All schema changes must be reversible (expand/contract pattern).
- Use sqlx-cli for Rust migrations; lembic for Python migrations.
- Never modify existing migrations; create new ones to correct issues.
- Test migrations on production-like data volumes before deployment.

## Query Standards
- No N+1 queries; use eager loading or JOINs.
- Use proper indexing for frequent query patterns; monitor with EXPLAIN ANALYZE.
- Use connection pooling (PgBouncer in production, sqlx pool in app).
- Parameterized queries only; never interpolate user input into SQL strings.

## Project Specifics
- Primary DB: PostgreSQL with pgvector extension for embeddings.
- Rust Access: sqlx with compile-time checking in crates/database/.
- Documentation: ERD diagrams in docs/architecture/.
