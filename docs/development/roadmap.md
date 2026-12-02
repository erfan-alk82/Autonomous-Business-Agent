# Development Roadmap

## Project Goal

Build an open-source, production-oriented autonomous business workflow automation platform using Rust, Python, and Agentic AI.

The roadmap prioritizes practical engineering skills and incremental product development.

## Development Principles

- Build while learning.
- Prefer working software over unnecessary abstraction.
- Keep service boundaries explicit.
- Test important behavior.
- Document architectural decisions.
- Prioritize security and reliability.
- Introduce complexity only when needed.

## Phase 1: Foundation and Rust Fundamentals

**Target: Weeks 1–2**

### Learning Objectives

- Rust syntax
- Ownership and borrowing
- Structs and enums
- Traits
- Pattern matching
- Error handling
- Cargo and workspace management
- Python project fundamentals
- Basic asynchronous programming

### Implementation Tasks

- Initialize repository.
- Configure Rust workspace.
- Create Rust API application.
- Initialize Python AI service.
- Implement health endpoints.
- Add initial tests.
- Configure basic CI.

### Milestone

Both backend services run independently.

## Phase 2: Backend and Database Engineering

**Target: Weeks 3–4**

### Learning Objectives

- Axum routing
- Middleware
- SQLx
- PostgreSQL
- Database migrations
- Repository patterns
- Dependency management
- API error handling
- Docker Compose

### Implementation Tasks

- Create database schema.
- Implement user and conversation models.
- Add workflow domain types.
- Implement workflow creation endpoint.
- Add persistence.
- Add integration tests.
- Configure local infrastructure.

### Milestone

A user can create and retrieve persisted workflows.

## Phase 3: LLM Engineering

**Target: Weeks 5–6**

### Learning Objectives

- LLM fundamentals
- Tokens and context windows
- Prompt engineering
- Structured outputs
- JSON Schema
- Function calling
- Provider abstraction
- Token usage and cost tracking
- Model failures and retries

### Implementation Tasks

- Integrate an LLM provider.
- Create provider configuration.
- Implement structured planning outputs.
- Add request validation.
- Implement AI service endpoints.
- Add provider failure handling.
- Create initial AI evaluation cases.

### Milestone

The AI service can convert natural language requests into validated structured execution plans.

## Phase 4: Agent Orchestration

**Target: Weeks 7–8**

### Learning Objectives

- Agent architecture
- LangGraph
- Graph nodes and edges
- Conditional routing
- Stateful execution
- Checkpointing
- Interrupts
- Human-in-the-loop
- Workflow recovery

### Implementation Tasks

- Create the initial LangGraph workflow.
- Implement a planning node.
- Implement analysis nodes.
- Add structured state.
- Integrate AI workflow execution with Rust.
- Implement workflow status synchronization.
- Add approval requests.

### Milestone

A business request can move through a stateful agent workflow with approval checkpoints.

## Phase 5: Business Integrations and MCP

**Target: Weeks 9–10**

### Learning Objectives

- REST API integrations
- OAuth concepts
- Tool schemas
- MCP architecture
- MCP clients and servers
- Tool permissions
- Idempotency
- External API error handling

### Implementation Tasks

- Create business database tools.
- Implement a mock CRM integration.
- Implement email draft generation.
- Add controlled tool execution.
- Integrate MCP where useful.
- Add tool execution history.

### Milestone

The agent can retrieve business information and propose controlled external actions.

## Phase 6: Production Readiness

**Target: Weeks 11–12**

### Learning Objectives

- AI evaluation
- Observability
- Distributed tracing
- Prompt injection protection
- Execution limits
- Caching
- Rate limiting
- Docker deployment
- CI/CD

### Implementation Tasks

- Add evaluation datasets.
- Add workflow tracing.
- Implement security controls.
- Improve error handling.
- Add integration tests.
- Configure automated CI.
- Prepare documentation.
- Create the first release.

### Milestone

Release `v0.1.0` of the initial business operations assistant.

## Future Roadmap

Potential future development:

- Multi-tenant architecture
- Advanced scheduling
- More CRM integrations
- Advanced MCP support
- Additional LLM providers
- Background workers
- Workflow templates
- Advanced analytics
- Enterprise authentication
- Multi-agent collaboration

## Progress Tracking

The roadmap represents target milestones rather than fixed deadlines.

Actual completion depends on implementation quality, testing, and architectural validation.
