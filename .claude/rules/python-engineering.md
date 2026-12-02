# Python Engineering Rules

## Type Hints & Validation
- Mandatory type hints for all public functions; use mypy --strict compatibility.
- Use Pydantic v2 for all data validation; avoid manual validation.
- Use 	yping.Annotated for FastAPI dependency injection.

## Async Patterns
- Use sync/await for all I/O operations (database, HTTP, LLM calls).
- Prefer syncpg over sync SQLAlchemy for database access.
- Use syncio.gather for concurrent LLM calls; implement semaphore limits (max 5 concurrent).

## FastAPI Standards
- Use APIRouter for modular routes; prefix with /v1/.
- Always define esponse_model for type safety.
- Use Depends() for dependency injection (DB sessions, auth).
- Implement HTTPException with proper status codes (400, 401, 404, 500).

## Project Structure
- pps/ai-python/app/main.py: FastAPI app initialization.
- pps/ai-python/app/agents/: LangGraph agent definitions.
- pps/ai-python/app/services/: Business logic layer.
- pps/ai-python/app/core/: Config, security, logging.

## Error Handling
- Use custom exception handlers for consistent error responses.
- Log all exceptions with structlog (JSON format in production).
- Never catch Exception broadly; catch specific exceptions.
