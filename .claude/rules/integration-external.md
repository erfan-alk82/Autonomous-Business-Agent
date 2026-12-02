# External Integration Rules

## API Integration
- All external API calls must have timeout (default: 30s) and retry logic.
- Use exponential backoff for retries (base delay 1s, max 3 retries).
- Implement circuit breaker pattern for unreliable external services.
- Verify webhook signatures (HMAC-SHA256) before processing.

## MCP (Model Context Protocol)
- MCP servers should be stateless when possible for scalability.
- Version all MCP tool schemas; maintain backward compatibility.
- Implement proper error handling for tool execution failures (don't expose internal errors).

## Data Transformation
- Use anti-corruption layer pattern for external data (translate to internal model).
- Validate all external data with Pydantic (Python) or Serde (Rust) before processing.
- Sanitize HTML/content from external sources to prevent XSS.

## Security
- Store API keys in environment variables or secret managers (never in code).
- Use OAuth 2.0 or API keys for authentication; implement refresh token logic.
- Log all external API calls with request/response metadata (not sensitive data).
