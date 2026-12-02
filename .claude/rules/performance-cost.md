# Performance & Cost Optimization Rules

## LLM Cost Management
- Implement caching for repeated prompts (Redis or in-memory LRU with TTL).
- Use smaller models (Haiku, 4o-mini) for routing, classification, and extraction tasks.
- Batch tool calls when possible instead of sequential execution.
- Set max_tokens limits for each LLM call (default: 4096).
- Monitor token usage per workflow; alert on abnormal spikes.

## Rust Optimization
- Use connection pooling (deadpool-postgres or sqlx::PgPool).
- Implement backpressure with 	okio::sync::Semaphore for concurrent tool execution.
- Avoid unnecessary cloning in hot paths; use references and borrowing.
- Use 	okio::task::spawn_blocking for CPU-intensive operations.

## Python Optimization
- Use syncpg for database operations; avoid sync drivers in async code.
- Implement streaming responses for large data processing (SSE or WebSockets).
- Profile with py-spy before optimizing; measure first.
- Use orjson instead of standard json for serialization.

## Database Optimization
- Use connection pooling (pgBouncer in production).
- Implement proper indexing; monitor with EXPLAIN ANALYZE.
- Use read replicas for heavy analytical queries if needed.
