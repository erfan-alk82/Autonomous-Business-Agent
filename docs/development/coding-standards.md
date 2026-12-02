# Coding Standards

## 1. Purpose

This document defines coding conventions for Autonomous Business Agent.

The goal is to maintain readable, maintainable, testable, and secure code across Rust, Python, and TypeScript applications.

## 2. General Principles

All contributors should follow these principles:

- Write clear and descriptive code.
- Prefer simplicity over unnecessary abstraction.
- Keep functions and modules focused.
- Validate external inputs.
- Handle errors explicitly.
- Write tests for important behavior.
- Document non-obvious decisions.
- Avoid unnecessary dependencies.
- Keep business logic separate from infrastructure.
- Never commit secrets or credentials.

## 3. Rust Standards

### Formatting

Use rustfmt:

```bash
cargo fmt --all
```

### Linting

Run Clippy:

```bash
cargo clippy --workspace --all-targets
```

### Naming Conventions

| Element   | Convention           | Example           |
| --------- | -------------------- | ----------------- |
| Modules   | snake_case           | `workflow_engine` |
| Functions | snake_case           | `create_workflow` |
| Variables | snake_case           | `workflow_id`     |
| Types     | PascalCase           | `WorkflowStatus`  |
| Traits    | PascalCase           | `ToolExecutor`    |
| Constants | SCREAMING_SNAKE_CASE | `MAX_RETRIES`     |

### Error Handling

Prefer explicit and meaningful error handling.

Avoid unnecessary `.unwrap()` and `.expect()` in production code paths.

Use appropriate error types and propagate failures with context.

### Ownership and Borrowing

Prefer borrowing when ownership transfer is unnecessary.

Avoid unnecessary cloning.

Use shared ownership primitives only when justified by actual application requirements.

### Async Programming

Use Tokio for asynchronous application execution.

Avoid blocking operations inside asynchronous request handlers.

Use bounded concurrency when executing multiple external operations.

### Type Safety

Prefer domain-specific types over loosely typed strings and unstructured data.

Validate external data at system boundaries.

## 4. Python Standards

### Formatting and Linting

Use Ruff:

```bash
uv run ruff check .
uv run ruff format --check .
```

### Type Hints

Use type annotations for public functions and important internal interfaces.

Example:

```python
def calculate_revenue(
    orders: list[dict[str, object]],
) -> float:
    ...
```

### Validation

Use Pydantic for external request and response models.

Do not trust raw LLM outputs without validation.

### Async Programming

Use asynchronous operations for non-blocking external I/O.

Avoid mixing synchronous blocking operations into async request handlers.

### Error Handling

Handle provider errors, timeouts, validation failures, and unexpected responses explicitly.

Do not silently ignore failures.

### AI-Specific Guidelines

- Keep prompts separate from application logic.
- Version important prompts.
- Validate structured model outputs.
- Keep tool schemas explicit.
- Avoid unrestricted agent capabilities.
- Record model and token usage where appropriate.
- Add evaluation tests for important AI behavior.

## 5. API Design

API endpoints should use consistent naming and predictable response structures.

Prefer resource-oriented endpoints.

Example:

```http
POST /api/v1/workflows
GET /api/v1/workflows/{workflow_id}
GET /api/v1/workflows/{workflow_id}/executions
```

Requirements:

- Validate request payloads.
- Return appropriate HTTP status codes.
- Use consistent error responses.
- Document important endpoints.
- Avoid exposing internal implementation details.

## 6. Database Standards

- Use migrations for schema changes.
- Prefer explicit database constraints.
- Use transactions where appropriate.
- Avoid uncontrolled dynamic SQL.
- Use parameterized queries.
- Consider indexes based on actual query patterns.
- Record important workflow state transitions.

## 7. AI and Agent Standards

AI-generated outputs are untrusted inputs.

All proposed actions must be validated before execution.

Agents must not:

- Bypass application authorization.
- Access unrestricted system resources.
- Execute arbitrary database statements.
- Access secrets through model prompts.
- Perform sensitive operations without approval.

Agent workflows should include:

- Execution limits
- Timeouts
- Retry policies
- Structured outputs
- Error handling
- Traceability

## 8. Testing Standards

Important business logic must be tested independently of external LLM providers.

Recommended test categories:

### Unit Tests

Test individual functions and domain logic.

### Integration Tests

Test service boundaries, database operations, and API behavior.

### AI Evaluation Tests

Test agent behavior using predefined scenarios and expected outcomes.

### Security Tests

Test authorization, input validation, and unsafe execution scenarios.

AI tests should distinguish deterministic application behavior from probabilistic model behavior.

## 9. Documentation Standards

All project documentation must be written in English.

Public APIs and non-obvious architectural decisions should be documented.

Significant architectural changes require an Architecture Decision Record.

## 10. Git Standards

Use descriptive branch names and Conventional Commit messages.

Examples:

```text
feat(workflow): add workflow creation
fix(tool-runtime): validate tool permissions
docs(api): document workflow endpoints
test(agent): add planning evaluation cases
```

## 11. Security Standards

Never commit:

- API keys
- Passwords
- Private tokens
- Production credentials
- Personal customer data

Use environment variables and secure configuration mechanisms.

Sensitive operations must be authorized by application-level policies.

## 12. Code Review Expectations

Every Pull Request should be reviewed for:

- Correctness
- Maintainability
- Test coverage
- Security implications
- Performance implications
- Architectural consistency
- Documentation completeness

The purpose of code review is to improve both software quality and shared engineering knowledge.
