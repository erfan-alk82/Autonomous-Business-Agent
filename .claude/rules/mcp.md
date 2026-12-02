# MCP (Model Context Protocol) Rules

## Server Development
- Implement proper resource cleanup (use context managers or async cleanup).
- Use structured logging for all MCP operations (tool calls, resource access).
- Handle errors gracefully; return structured error responses to clients.

## Client Integration
- Always validate MCP server capabilities before invoking tools.
- Cache tool schemas to avoid repeated capability requests.
- Implement timeout for MCP tool calls (default: 30 seconds).

## Security
- Sanitize all data passed between MCP clients and servers.
- Validate JSON schemas rigorously before processing.
- Use authentication for MCP server access (API keys or OAuth).

## Project Specifics
- Integration points: crates/tool-runtime/ for Rust MCP servers.
- Configuration: Store MCP server configs in environment variables or config files.
