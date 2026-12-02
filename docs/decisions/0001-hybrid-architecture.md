# ADR 0001: Adopt a Hybrid Rust and Python Architecture

- Status: Accepted
- Date: 2026-12-02
- Decision Owners: Project Maintainers

## Context

Autonomous Business Agent requires a backend capable of reliable workflow execution and an AI layer capable of interacting with modern LLM ecosystems.

Rust provides strong type safety, memory safety, and concurrency capabilities.

Python provides a mature ecosystem for LLM integration, machine learning, data processing, and agent orchestration.

Using only one language would introduce unnecessary limitations for the project's combined engineering goals.

## Decision

Adopt a hybrid architecture with clearly separated responsibilities.

### Rust

Rust will be responsible for:

- Core application API
- Workflow lifecycle management
- Application-level authorization
- Tool execution runtime
- Execution policies
- Persistent state coordination
- Internal service communication

### Python

Python will be responsible for:

- LLM provider integration
- Agent orchestration
- Task planning
- AI-specific analysis
- Prompt management
- Model evaluation

### Frontend

Next.js and TypeScript will provide the user interface.

## Alternatives Considered

### Python Only

Advantages:

- Mature AI ecosystem
- Faster initial AI prototyping
- Strong framework support

Disadvantages:

- Does not meet the project's Rust engineering objective.
- Provides less opportunity to explore Rust systems engineering.

### Rust Only

Advantages:

- Single-language backend
- Strong type safety
- High performance

Disadvantages:

- Smaller AI ecosystem
- More custom implementation required for AI-specific workflows
- Potentially slower AI experimentation

### Hybrid Rust and Python

Advantages:

- Clear separation of responsibilities
- Access to mature AI tools
- Strong systems engineering foundation
- Independent service development

Disadvantages:

- Additional operational complexity
- Internal API contracts must be maintained
- Cross-service debugging requires additional effort

## Consequences

The project will maintain two independently runnable backend services.

Communication between Rust and Python will use validated internal HTTP contracts.

Cross-service requests must include request identifiers and workflow identifiers.

Security and authorization remain the responsibility of the Rust Core Backend.

Python-generated plans and decisions must be validated before execution.

## References

- [Rust](https://www.rust-lang.org/)
- [Python](https://www.python.org/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview)
