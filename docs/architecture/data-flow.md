# Data Flow

## 1. Purpose

This document explains how information moves through Autonomous Business Agent during a typical business workflow.

The initial example is a sales performance analysis request.

## 2. Example Request

A user submits:

"Analyze sales performance for the last 30 days, identify inactive customers, and prepare an action plan."

## 3. High-Level Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Next.js
    participant API as Rust API
    participant AI as Python AI
    participant DB as PostgreSQL
    participant Tool as Tool Runtime

    User->>UI: Submit business request
    UI->>API: Create workflow
    API->>DB: Persist workflow
    API->>AI: Request structured plan
    AI-->>API: Return execution plan
    API->>DB: Save plan

    loop For each authorized step
        API->>AI: Request analysis or next step
        AI-->>API: Return structured result
        API->>Tool: Request approved tool execution
        Tool->>DB: Retrieve business data
        Tool-->>API: Return tool result
        API->>DB: Persist execution record
    end

    API-->>UI: Workflow result
    UI-->>User: Display report
```

## 4. Detailed Execution Stages

### Stage 1: Request Submission

The frontend sends the user's request to the Rust Core API.

The API validates:

- Authentication
- Organization access
- Request structure
- Request size limits

### Stage 2: Workflow Creation

The Rust service creates a workflow record.

A workflow identifier is generated and used throughout the execution lifecycle.

Initial status:

`PENDING`

### Stage 3: AI Planning

The Rust service sends a structured request to the Python AI Service.

The AI service:

1. Interprets the business request.
2. Identifies required information.
3. Creates a structured execution plan.
4. Returns proposed steps and required tools.

The plan is untrusted until validated by the Rust service.

### Stage 4: Plan Validation

The Rust service validates:

- Supported operation types
- Available tools
- Required permissions
- Execution limits
- Organization access

Invalid plans are rejected.

### Stage 5: Data Retrieval

Authorized tools retrieve relevant business information.

Examples:

- Sales records
- Order history
- Customer activity
- Revenue trends

Tools return structured results.

### Stage 6: AI Analysis

The Python service analyzes the retrieved information.

Analysis outputs should include:

- Findings
- Supporting evidence
- Data limitations
- Recommendations
- Confidence or uncertainty information where appropriate

### Stage 7: Human Approval

If the workflow proposes a sensitive operation, the Rust service creates an approval request.

The workflow pauses until an authorized user approves or rejects the operation.

An approval must be associated with the exact proposed action and its parameters.

### Stage 8: Tool Execution

After authorization, the Rust Tool Runtime executes the operation.

The execution result is recorded.

### Stage 9: Final Report

The Python AI service may prepare a structured final report using the collected evidence.

The Rust service stores the result and marks the workflow as completed.

## 5. Workflow States

The initial workflow state model is:

```text
PENDING
   |
   v
PLANNING
   |
   v
READY
   |
   v
RUNNING
   |
   +------> AWAITING_APPROVAL
   |               |
   |               v
   |          APPROVED / REJECTED
   |               |
   +---------------+
   |
   v
COMPLETED

RUNNING ------> FAILED
RUNNING ------> CANCELLED
```

Additional states may be introduced as requirements evolve.

## 6. Failure Handling

The system must handle:

- LLM provider failures
- Invalid structured outputs
- Tool execution failures
- Database connection errors
- Timeouts
- Unauthorized operations
- Interrupted workflows

Failures must be recorded with appropriate diagnostic information without exposing sensitive data.

## 7. Idempotency and Recovery

Operations that modify external state should support idempotency where possible.

Workflow resumption must not blindly repeat previously completed side effects.

Execution records should distinguish between:

- Proposed actions
- Authorized actions
- Started executions
- Successful executions
- Failed executions

## 8. Data Trust Boundaries

All information returned by LLMs, external APIs, and retrieved documents must be treated as untrusted input.

Validation and authorization must happen outside the model.

The model can propose actions, but application policy determines whether those actions are allowed.

## 9. Related Documents

- [Architecture Overview](overview.md)
- [System Components](system-components.md)
- [Human-in-the-Loop ADR](../decisions/0004-human-in-the-loop.md)
