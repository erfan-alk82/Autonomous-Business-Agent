# Testing & TDD Rules

## TDD Principles
- Write tests before implementation for business logic (Red-Green-Refactor).
- Keep tests fast, isolated, and deterministic.
- Use test doubles (mocks, stubs) for external dependencies.

## Unit Testing
- **Rust**: #[cfg(test)] modules; use 	okio::test for async tests.
- **Python**: pytest with pytest-asyncio for async tests.
- Coverage target: >80% for business logic, >90% for critical paths.

## Integration Testing
- Use test containers (PostgreSQL, Redis) for database tests.
- Test API contracts end-to-end (request/response validation).
- Use httpx (Python) or eqwest (Rust) for API testing.

## Agent Testing
- Simulate tool responses; test edge cases (timeouts, malformed inputs).
- Test agent decision trees with mocked LLM responses.
- Implement golden dataset testing for prompt regression.

## E2E Testing
- Located in 	ests/ directory at root.
- Use Playwright for frontend E2E tests when applicable.
- Test critical user journeys (workflow creation, approval, execution).
