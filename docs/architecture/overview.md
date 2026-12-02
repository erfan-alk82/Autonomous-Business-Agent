# Architecture Overview

## 1. Introduction

Autonomous Business Agent follows a hybrid architecture combining Rust and Python to build a reliable and extensible agentic business automation platform.

The architecture separates application infrastructure, AI orchestration, and external tool execution.

The primary design objective is to combine:

- Rust's performance, type safety, and concurrency capabilities.
- Python's mature AI and machine learning ecosystem.
- A modular frontend and infrastructure layer.
- Explicit authorization and controlled execution.

## 2. Architectural Principles

### Separation of Responsibilities

Each service owns a clearly defined set of responsibilities.

### Explicit Service Boundaries

Rust and Python communicate through documented service contracts.

### Security by Design

AI-generated decisions never bypass application-level authorization.

### Stateful Execution

Workflows must support persistence, recovery, and execution history.

### Observability

Agent decisions, workflow transitions, and tool executions should be traceable.

### Incremental Complexity

The architecture should evolve with actual product requirements rather than introducing unnecessary distributed systems complexity.

## 3. System Overview

```mermaid
flowchart TD
    U[User] --> F[Next.js Frontend]
    F --> R[Rust Core API]

    R --> DB[(PostgreSQL)]
    R --> T[Tool Execution Runtime]

    R <--> A[Python AI Service]

    A --> G[LangGraph]
    G --> L[LLM Provider]

    T --> CRM[CRM Integration]
    T --> E[Email Integration]
    T --> B[Business Database]

    R --> O[Observability]
    A --> O
    T --> O
```

## 4. Core Components

### Frontend

Technology: Next.js and TypeScript.

Responsibilities:

- User interaction
- Chat interface
- Workflow visualization
- Approval interface
- Report presentation
- Execution history

### Rust Core Backend

Technology: Rust, Tokio, Axum.

Responsibilities:

- HTTP API
- Authentication and authorization
- Workflow lifecycle management
- Tool permission enforcement
- Tool execution coordination
- Persistent application state
- Internal service communication
- Audit events

### Python AI Service

Technology: Python, FastAPI, LangGraph.

Responsibilities:

- LLM provider integration
- Task interpretation
- Structured planning
- Agent orchestration
- Business data analysis
- AI-specific validation
- Evaluation and experimentation

The Python service proposes plans and AI-generated decisions. It does not independently authorize sensitive business operations.

### Tool Execution Runtime

The Rust runtime provides controlled access to business capabilities.

Examples:

- Retrieve sales data
- Retrieve customer information
- Generate reports
- Prepare email drafts
- Execute approved actions

Each tool must have a defined schema, permission requirements, and execution policy.

### Database

PostgreSQL is the primary persistent data store.

It stores:

- Users
- Organizations
- Conversations
- Workflows
- Workflow executions
- Approval requests
- Tool execution records
- Audit events

### Cache and Background Coordination

Redis may be introduced for caching, distributed coordination, and background processing when required.

It is not a mandatory dependency for the initial MVP.

## 5. Service Communication

The Rust Core API and Python AI Service communicate through internal HTTP APIs.

Communication contracts should use validated JSON schemas.

Requirements:

- Explicit request and response models
- Request identifiers
- Workflow identifiers
- Timeout handling
- Structured error responses
- Authentication between internal services
- Versioned contracts when necessary

LLM provider credentials should remain within the Python service unless a future architecture decision explicitly changes this responsibility.

## 6. Workflow Ownership

The Rust service owns the application-level workflow lifecycle.

The Python service owns AI-specific graph execution through LangGraph.

This distinction is important:

- Rust determines whether a workflow may start, pause, resume, or complete.
- Python determines how AI reasoning and planning steps are orchestrated.
- Rust authorizes and executes business tools.
- PostgreSQL stores durable application state.

LangGraph checkpoints and Rust workflow records must be coordinated through explicit workflow identifiers and execution contracts.

## 7. Security Boundaries

The architecture must enforce the following boundaries:

- The frontend cannot directly execute privileged tools.
- The Python AI service cannot bypass Rust authorization.
- LLM-generated plans are untrusted proposals.
- Tool arguments must be validated before execution.
- Sensitive actions require explicit approval.
- Database access must use controlled application interfaces.
- Secrets must never be exposed to model prompts.

## 8. Deployment Model

During early development, all components may run through Docker Compose.

Expected services:

- Rust Core API
- Python AI Service
- PostgreSQL
- Next.js Frontend

Redis may be added later.

Production deployment should allow independent scaling of services when justified by workload requirements.

## 9. Future Extensions

Potential future capabilities include:

- Additional LLM providers
- MCP integrations
- Advanced workflow scheduling
- Multi-tenant organizations
- Background job processing
- Advanced evaluation pipelines
- Distributed execution
- Enterprise authentication
- Plugin-based tool integrations

These capabilities are not part of the initial MVP unless explicitly added to the roadmap.

## 10. Related Documentation

- [System Components](system-components.md)
- [Data Flow](data-flow.md)
- [Hybrid Architecture ADR](../decisions/0001-hybrid-architecture.md)
- [Agent Orchestration ADR](../decisions/0003-agent-orchestration.md)
