# Prompt Engineering Rules

## Token Efficiency
- System prompts must be under 500 tokens unless absolutely necessary.
- Use few-shot examples (2-3) instead of long instructional text when possible.
- Use structured output (JSON mode) to reduce parsing errors and retries.
- Remove redundant instructions; LLMs understand concise commands better.

## Context Management
- Implement dynamic context pruning: remove old messages when nearing token limit.
- Use conversation summarization when history exceeds 10 messages.
- Retrieve only top-3 relevant chunks in RAG by default; increase only if needed.
- Use RemoveMessage in LangGraph to prune history from state.

## Safety & Security
- Never include raw SQL, credentials, or internal URLs in prompts.
- Sanitize all user input before adding to context (prevent prompt injection).
- Use delimiters (e.g., ---) to separate user input from system instructions.
- Implement content filtering for user-generated content.

## Versioning
- Store all prompts in version control (pps/ai-python/app/prompts/).
- Use prompt versioning (v1, v2) for A/B testing and rollback capability.
- Document prompt changes in commit messages with rationale.
