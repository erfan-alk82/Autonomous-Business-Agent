# Observability Rules

## Distributed Tracing
- Use OpenTelemetry for tracing across Rust → Python → LLM boundaries.
- Propagate 	race_id through all service calls (HTTP headers or message metadata).
- Use Jaeger or Tempo for trace visualization in development.

## Logging Standards
- Use structured logging (JSON) in production; pretty logging in development.
- Rust: Use 	racing crate with 	racing-subscriber.
- Python: Use structlog with JSON formatter.
- Log all LLM calls with: model, tokens_used, latency_ms, cost_estimate.

## Agent Debugging
- Integrate LangSmith or Langfuse for agent tracing (prompts, completions, tool calls).
- Store intermediate agent states in debug mode for replay analysis.
- Implement DEBUG level logging for state transitions in LangGraph.

## Metrics & Alerting
- Track metrics: tool execution success/failure rates, workflow completion times, token consumption.
- Use Prometheus for metrics collection; Grafana for visualization.
- Alert on: error rate > 5%, p99 latency > 2s, token consumption spikes > 2x average.
