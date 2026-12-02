# Agent Engineering Rules

## Design Principles
- Agents must have clear goals, tools, and memory scopes defined.
- Implement max iteration limits (default: 15) to prevent runaway loops.
- Use state machines for complex workflows; avoid circular graphs unless required.

## Tool Calling
- Tools must be idempotent where possible.
- Validate all tool inputs with Pydantic before execution.
- Implement timeout for tool execution (default: 30 seconds).
- Log all tool calls with inputs, outputs, and execution time.

## Workflow Orchestration
- Use LangGraph for stateful agent workflows.
- Implement interrupt() for human-in-the-loop checkpoints.
- Use PostgresSaver for checkpoint persistence in production.
- Implement error recovery: retry with exponential backoff for transient failures.

## Memory Management
- Use short-term memory (conversation buffer) for current session context.
- Use long-term memory (vector store) for user preferences and historical data.
- Implement memory summarization when context window exceeds 80% capacity.

## Safety
- Treat all LLM-generated plans as untrusted proposals.
- Rust-side validation must authorize all actions before execution.
- Sensitive actions (financial, deletions) require explicit human approval.
