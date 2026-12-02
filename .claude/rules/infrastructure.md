# Infrastructure Rules

## Docker Standards
- Use multi-stage builds for Rust (chef → builder → runtime).
- Use distroless or slim images for production (reduces attack surface).
- Implement health checks in all containers (HEALTHCHECK instruction).
- Use .dockerignore to exclude target/, __pycache__, node_modules.

## Database & Migrations
- Use expand/contract pattern for zero-downtime migrations.
- All migrations must be backward compatible with previous app version.
- Use sqlx-cli (Rust) and lembic (Python) for migration management.
- Implement backup strategies with WAL archiving for PostgreSQL.

## CI/CD (GitHub Actions)
- Workflow order: fmt → clippy → test → build → deploy.
- Use cargo-chef for caching Rust dependencies in Docker builds.
- Run database migration checks in CI before allowing merge.
- Use uv or poetry for Python dependency caching.

## Environment Management
- Use .env.example as template; never commit real .env files.
- Validate all required environment variables at startup (fail fast pattern).
- Use different .env files for dev, staging, prod (.env.dev, .env.prod).
