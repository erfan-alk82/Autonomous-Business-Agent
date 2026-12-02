# Graph & Workflow Rules

## LangGraph Standards
- State schemas must be TypedDict with explicit reducers for field updates.
- Use Command pattern for conditional edges instead of complex if-else in nodes.
- Implement checkpointing with PostgresSaver for long-running workflows.
- Use interrupt() before sensitive operations for human approval.

## State Management
- Keep state objects minimal; store only necessary fields (token efficiency).
- Use RemoveMessage to prune old messages from state when context is large.
- Implement MessagesState for conversational agents; custom states for business workflows.

## Visualization & Debugging
- Generate Mermaid diagrams for all agent graphs in docs/architecture/.
- Use langgraph dev for local debugging with visual inspection.
- Log state transitions at DEBUG level for troubleshooting.

## Performance
- Use Map-Reduce patterns for large document processing instead of linear chains.
- Implement parallel node execution where possible (independent branches).
- Cache expensive tool results in state to avoid duplicate calls.
