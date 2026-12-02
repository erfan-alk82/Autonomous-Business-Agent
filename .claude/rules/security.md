# Security Rules

## Secrets Management
- Never commit secrets; use .env files (gitignored) with validation in code.
- Use secret managers (Vault, AWS Secrets Manager) in production.
- Rotate secrets regularly; implement secret scanning in CI (gitleaks).

## Authentication & Authorization
- Use JWT with proper validation (signature, expiration, audience).
- Implement role-based access control (RBAC) for API endpoints.
- Use OAuth 2.0 for third-party integrations.

## Vulnerability Management
- Run cargo audit (Rust) and pip-audit (Python) regularly.
- Fix critical vulnerabilities immediately; high priority within 48 hours.
- Use dependabot or enovate for automated dependency updates.

## Data Protection
- Encrypt sensitive data at rest (AES-256).
- Use TLS 1.3 for all external communications.
- Implement field-level encryption for PII (Personally Identifiable Information).

## Input Validation
- Validate all inputs at system boundaries (API endpoints, tool inputs).
- Use allowlists for file uploads and command execution.
- Implement rate limiting for API endpoints (prevent brute force).

## Project Specifics
- Check: SECURITY.md for vulnerability reporting process.
- Env Vars: Validate all required env vars at startup (fail fast).
- Auth: Implement proper JWT validation in pps/api-rust/.
