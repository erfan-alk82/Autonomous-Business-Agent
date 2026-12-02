# API Design Rules

## Rust-Core API (Axum)
- Use utoipa for OpenAPI generation; annotate all handlers.
- Version all endpoints under /v1/ prefix.
- Implement consistent error responses following RFC 7807 (Problem Details).
- Use request IDs (X-Request-ID) for distributed tracing.
- Validate all inputs with alidator crate or custom extractors.

## Python AI Service (FastAPI)
- All routers must have esponse_model defined.
- Use APIRouter with proper tags for documentation grouping.
- Implement health check endpoints (/health, /ready) with dependency status.
- Use Depends() for dependency injection (DB sessions, auth).

## Frontend Integration
- Generate TypeScript types from OpenAPI specs using openapi-typescript.
- Use TanStack Query for server state management (caching, refetching).
- Implement optimistic updates only for non-critical UI operations.

## Error Handling
- Standard error format: { error: { code, message, details } }.
- Use proper HTTP status codes: 400 (validation), 401 (auth), 404 (not found), 500 (server error).
- Never expose internal stack traces in production responses.
