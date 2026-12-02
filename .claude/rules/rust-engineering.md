# Rust Engineering Rules

## Ownership & Borrowing
- Prefer borrowing (&T, &mut T) over cloning unless ownership transfer is semantically required.
- Use Arc<T> for shared ownership across async tasks; avoid Rc<T> in multi-threaded contexts.

## Error Handling
- Use 	hiserror for library errors (crates/) and nyhow for application errors (apps/).
- Never use .unwrap() or .expect() in production code paths; use ? operator.
- Implement From<Error> for error conversion between layers.

## Async Runtime (Tokio)
- Use 	okio::spawn for background tasks; always handle JoinHandle results.
- Prefer 	okio::sync::Mutex over std::sync::Mutex in async contexts.
- Use 	okio::select! for concurrent operations with timeouts.

## Web Framework (Axum)
- Handlers must be thin: extract state → call service → return response.
- Use xum::extract::State for dependency injection.
- Implement IntoResponse for custom error types.

## Database (SQLx)
- Use compile-time checked queries (query!) with the offline feature for CI.
- Implement connection pooling with sqlx::PgPool.
- Use transactions for multi-step operations (BEGIN, COMMIT).

## Project Structure
- pps/api-rust/: Binary crate with main.rs, routes, handlers.
- crates/domain/: Pure domain logic, no external dependencies.
- crates/database/: Database access layer, repositories.
- crates/tool-runtime/: Tool execution engine, sandboxing.
