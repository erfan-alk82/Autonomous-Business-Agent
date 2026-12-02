# ADR 0004: Require Human Approval for Sensitive Actions

- Status: Accepted
- Date: 2026-12-02
- Decision Owners: Project Maintainers

## Context

Autonomous Business Agent interacts with business data and external systems.

AI-generated decisions may be incorrect, incomplete, or influenced by malicious instructions.

Allowing an AI agent to execute unrestricted actions could cause financial, operational, or reputational damage.

## Decision

Implement application-controlled human approval for sensitive operations.

Approval requirements are enforced by the Rust Core Backend.

The AI model cannot approve its own proposed actions.

## Sensitive Operations

Examples include:

- Sending external emails
- Modifying customer records
- Deleting business information
- Triggering financial operations
- Changing external system configurations
- Executing irreversible business actions

The exact set of sensitive operations will be defined through tool-level policies.

## Approval Lifecycle

```mermaid
flowchart TD
    A[AI Proposes Action] --> B[Validate Action]
    B --> C{Sensitive Operation?}
    C -->|No| D[Execute if Authorized]
    C -->|Yes| E[Create Approval Request]
    E --> F[Wait for Human Decision]
    F --> G{Approved?}
    G -->|Yes| H[Revalidate and Execute]
    G -->|No| I[Reject Action]
    H --> J[Record Result]
    D --> J
```

## Approval Requirements

Each approval request must include:

- Workflow identifier
- Proposed action
- Tool name
- Action parameters
- Requesting user or agent context
- Creation timestamp
- Expiration policy
- Approval status

Approval must be bound to the exact action and parameters being authorized.

If the proposed action changes, a new approval must be requested.

## Security Requirements

- Only authorized users may approve actions.
- Approval decisions must be recorded.
- Expired approvals must not be executed.
- Duplicate execution must be prevented where possible.
- Approval must not automatically grant broader permissions.
- Revalidation must occur immediately before execution.

## Alternatives Considered

### Fully Autonomous Execution

Rejected for sensitive operations because model-generated actions cannot be considered inherently trustworthy.

### Human Approval for Every Action

Not selected as the default because it creates unnecessary friction for low-risk read-only operations.

## Consequences

The system must support workflow interruption and resumption.

The frontend must provide an approval interface.

The backend must maintain durable approval records.

Sensitive execution must remain under application-level control.
