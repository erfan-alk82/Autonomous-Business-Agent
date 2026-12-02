# AI/ML Engineering Rules

## LLM Integration
- Never hardcode API keys; use pydantic-settings with environment variables.
- Use structured output (JSON mode) for all LLM responses; validate with Pydantic.
- Implement retry logic with exponential backoff (max 3 retries) for LLM calls.
- Set max_tokens limits for all calls to prevent runaway costs.

## Prompt Engineering
- Version control all prompts in pps/ai-python/app/prompts/.
- Keep system prompts under 500 tokens unless absolutely necessary.
- Use few-shot examples over long instructions when possible.
- Sanitize all user input before adding to context (prompt injection prevention).

## RAG Implementation
- Use proper chunking strategies (recursive character splitting, 512 tokens default).
- Retrieve top-3 chunks by default; use MMR for diversity when needed.
- Implement conversation summarization when history exceeds 10 messages.
- Store embeddings in PostgreSQL with pgvector extension.

## Evaluation
- Maintain golden datasets for regression testing in 	ests/evaluation/.
- Use agas or custom evaluators for RAG quality assessment.
- Log all LLM calls with: model, tokens_used, latency, cost_estimate.

## Agent Patterns
- Use ReAct or Plan-and-Execute patterns for complex workflows.
- Implement max iteration limits (default: 10) to prevent infinite loops.
- Use LangGraph for stateful workflows with checkpointing.
