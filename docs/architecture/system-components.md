# System Components

## 1. Purpose

This document describes the responsibilities and boundaries of the major components in Autonomous Business Agent.

The system is organized as a monorepo containing multiple independently runnable applications and shared Rust libraries.

## 2. Component Structure

```text
autonomous-business-agent/
│
├── apps/
│   ├── api-rust/
│   ├── ai-python/
│   └── web/
│
├── crates/
│   ├── domain/
│   ├── database/
│   └── tool-runtime/
│
├── infrastructure/
├── docs/
└── tests/
```

## 3. Rust Core API

Location: `apps/api-rust/`

Responsibilities:

- Expose public application APIs.
- Authenticate users and organizations.
- Validate incoming requests.
- Manage workflow lifecycle.
- Coordinate AI service requests.
- Enforce execution permissions.
- Coordinate tool execution.
- Persist workflow and audit state.

Technology:

- Rust
- Tokio
- Axum
- Serde
- Tracing

## 4. Shared Rust Crates

### Domain

Location: `crates/domain/`

Contains application-level domain types.

Examples:

- Workflow
- WorkflowStatus
- Execution
- ApprovalRequest
- ToolDefinition
- ToolExecution
- UserContext

Domain logic should remain independent of HTTP frameworks and database implementation details wherever practical.

### Database

Location: `crates/database/`

Responsibilities:

- Database connection management
- SQL queries
- Repository implementations
- Transaction handling
- Database migrations integration

Technology:

- SQLx
- PostgreSQL

### Tool Runtime

Location: `crates/tool-runtime/`

Responsibilities:

- Tool registration
- Tool schema validation
- Permission checks
- Execution coordination
- Execution timeouts
- Retry policies
- Audit event generation

Tools must never receive unrestricted access to the host environment.

## 5. Python AI Service

Location: `apps/ai-python/`

Suggested structure:

```text
apps/ai-python/
│
├── app/
│   ├── api/
│   ├── agents/
│   ├── graphs/
│   ├── llm/
│   ├── prompts/
│   ├── schemas/
│   ├── evaluation/
│   └── main.py
│
├── tests/
├── pyproject.toml
└── README.md
```

Responsibilities:

- Interpret natural language requests.
- Generate structured execution plans.
- Orchestrate AI workflows.
- Interact with configured LLM providers.
- Analyze business data.
- Produce structured recommendations.
- Support AI evaluation.

The AI service must not directly execute privileged external business actions.

## 6. Frontend

Location: `apps/web/`

Technology:

- Next.js
- TypeScript
- Tailwind CSS

Responsibilities:

- Authentication interface
- Chat interface
- Workflow status visualization
- Approval requests
- Report presentation
- Execution history

## 7. External Integrations

External services are accessed through controlled tools.

Initial integration categories:

| Integration       | Purpose                            |
| ----------------- | ---------------------------------- |
| Business Database | Retrieve business data             |
| CRM               | Retrieve customer records          |
| Email             | Prepare and send approved messages |
| LLM Provider      | Language model inference           |
| MCP               | Standardized tool connectivity     |

All external integrations must follow explicit authorization and validation policies.

## 8. Data Storage

PostgreSQL is the source of truth for application-level state.

Suggested logical entities:

- User
- Organization
- Conversation
- Message
- Workflow
- WorkflowExecution
- ApprovalRequest
- ToolExecution
- AuditEvent

The initial database schema will be defined incrementally.

## 9. Component Independence

Each service should:

- Have its own configuration.
- Be independently testable.
- Expose documented interfaces.
- Fail gracefully when dependencies are unavailable.
- Avoid unnecessary shared internal state.

## 10. Future Components

The architecture may later introduce:

- Background worker services
- Dedicated scheduling service
- Redis-backed job queues
- Additional AI workers
- MCP gateway
- Evaluation dashboard

These components should only be introduced when justified by product requirements.
