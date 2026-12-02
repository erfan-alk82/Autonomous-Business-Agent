# ADR 0003: Use LangGraph for AI Workflow Orchestration

- Status: Accepted
- Date: 2026-12-02
- Decision Owners: Project Maintainers

## Context

The platform requires structured and stateful AI workflows.

These workflows may involve:

- Task planning
- Conditional execution
- Multiple AI processing stages
- Tool selection
- Error handling
- Workflow interruption
- Human approval
- Execution recovery

Implementing a complete AI orchestration framework from scratch would introduce significant complexity during the initial development phase.

## Decision

Use LangGraph in the Python AI Service for AI-specific workflow orchestration.

The Rust Core Backend remains responsible for application-level workflow lifecycle, permissions, and controlled tool execution.

## Responsibility Boundaries

### LangGraph

Responsible for:

- AI planning
- Graph-based execution
- Conditional AI routing
- AI-specific state
- AI workflow checkpoints
- Structured AI outputs

### Rust Core Backend

Responsible for:

- Workflow creation
- Application workflow status
- Authorization
- Tool permissions
- Sensitive action approval
- Tool execution
- Durable application records

## Alternatives Considered

### Custom Rust Workflow Engine

Advantages:

- Full control over execution
- Strong Rust type safety
- No additional AI orchestration service

Disadvantages:

- Significant implementation effort
- More custom state management
- Slower initial AI development

### LangGraph

Advantages:

- Mature Python-based agent orchestration
- Stateful graph execution
- Conditional routing
- Human-in-the-loop capabilities
- Faster experimentation

Disadvantages:

- Additional service boundary
- Python dependency
- Cross-service state coordination

## Consequences

LangGraph is not the source of truth for application authorization.

AI graph outputs must be validated by Rust before tool execution.

Workflow identifiers must be propagated across service boundaries.

The system must distinguish between AI execution state and application workflow state.

## References

- [LangGraph Documentation](https://docs.langchain.com/oss/python/langgraph/overview)
