# Autonomous Business Agent

<p align="center">
  <strong>An open-source platform for intelligent business workflow automation.</strong>
</p>

<p align="center">
  Built with Rust, Python, and Agentic AI.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Rust-Core-orange?logo=rust" alt="Rust Core">
  <img src="https://img.shields.io/badge/Python-AI%20Service-blue?logo=python" alt="Python AI Service">
  <img src="https://img.shields.io/badge/Next.js-Frontend-black?logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License">
  <img src="https://img.shields.io/badge/Status-Under%20Development-yellow" alt="Under Development">
</p>

---

## Overview

Autonomous Business Agent is an open-source platform designed to automate business workflows using Large Language Models (LLMs), agentic workflows, and external tools.

The platform enables users to describe business tasks using natural language. AI agents interpret requests, create execution plans, gather relevant information, analyze business data, and execute approved actions through controlled integrations.

The project focuses on building reliable, observable, and extensible AI-powered business automation systems.

## Vision

Our goal is to create a developer-friendly platform that makes it easier to build, orchestrate, and operate autonomous AI agents for real-world business processes.

Rather than building another chatbot, this project focuses on the engineering challenges behind production-ready agentic systems:

- Workflow orchestration
- Reliable tool execution
- Stateful agent workflows
- Human-in-the-loop approval
- Secure integrations
- AI evaluation and observability
- Cost and execution management

## Core Use Case

### Business Operations Assistant

A business manager submits the following request:

> Analyze our sales performance for the last 30 days, identify inactive customers, investigate possible reasons for the decline, and prepare an action plan.

The system should be able to:

1. Understand the user's request.
2. Generate a structured execution plan.
3. Retrieve relevant business data.
4. Identify inactive customers.
5. Analyze sales performance.
6. Generate evidence-based recommendations.
7. Propose follow-up actions.
8. Request human approval before executing sensitive operations.
9. Produce a final report with supporting evidence.

## Key Features

Planned capabilities include:

- Natural language task submission
- AI-powered task planning
- Stateful workflow execution
- Business data analysis
- Tool and API integrations
- Human-in-the-loop approval
- Execution history and traceability
- Structured reports
- Configurable LLM providers
- Workflow observability
- Extensible tool architecture

## Architecture

The project follows a hybrid architecture.

| Component       | Technology       | Responsibility                          |
| --------------- | ---------------- | --------------------------------------- |
| Core Backend    | Rust / Axum      | API, workflow lifecycle, permissions    |
| AI Service      | Python / FastAPI | LLM integration and agent orchestration |
| Agent Framework | LangGraph        | Stateful AI workflows                   |
| Frontend        | Next.js          | User interface                          |
| Database        | PostgreSQL       | Persistent application data             |
| Cache           | Redis (planned)  | Caching and background coordination     |
| Containers      | Docker           | Development and deployment              |

### High-Level Architecture

```text
                   Next.js Frontend
                          |
                          v
                  Rust Core Backend
                    /           \
                   v             v
            PostgreSQL      Tool Runtime
                   |
                   v
             Python AI Service
                   |
                   v
                LangGraph
                   |
                   v
             LLM Providers
```

The Rust backend owns application-level permissions, workflow lifecycle, and controlled tool execution.

The Python service handles LLM interactions, planning, and AI-specific orchestration.

For more details, see:

- [Architecture Overview](docs/architecture/overview.md)
- [System Components](docs/architecture/system-components.md)
- [Data Flow](docs/architecture/data-flow.md)
- [Architecture Decisions](docs/decisions/)

## Technology Stack

### Backend and Systems Engineering

- Rust
- Tokio
- Axum
- Serde
- SQLx
- Tracing

### AI Engineering

- Python
- FastAPI
- LangGraph
- Pydantic
- OpenAI API
- Pytest

### Infrastructure

- PostgreSQL
- Docker
- Docker Compose
- GitHub Actions
- OpenTelemetry (planned)

### Frontend

- Next.js
- TypeScript
- Tailwind CSS

Technology choices may evolve as the project develops. Major architectural changes will be documented through Architecture Decision Records.

## Project Structure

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
│   ├── docker/
│   └── migrations/
│
├── docs/
│   ├── architecture/
│   ├── decisions/
│   └── development/
│
├── tests/
├── .github/
├── Cargo.toml
├── docker-compose.yml
├── .env.example
├── CONTRIBUTING.md
├── SECURITY.md
└── README.md
```

This represents the intended project structure. Directories and services will be introduced incrementally.

## Development Roadmap

The project is developed incrementally through six major phases.

| Phase | Focus                         | Status  |
| ----- | ----------------------------- | ------- |
| 1     | Rust and Python Foundation    | Planned |
| 2     | Backend and Database          | Planned |
| 3     | LLM Engineering               | Planned |
| 4     | Agent Orchestration           | Planned |
| 5     | Business Integrations and MCP | Planned |
| 6     | Production Readiness          | Planned |

For detailed milestones, see [Development Roadmap](docs/development/roadmap.md).

## Getting Started

The project is currently under active development.

Development setup instructions will be maintained in:

[Development Setup](docs/development/setup.md)

The initial implementation will introduce the Rust Core API and Python AI service as independently runnable applications.

## Security Principles

Security is a core design requirement.

The platform is designed around the following principles:

- Least-privilege tool access
- Explicit authorization
- Human approval for sensitive actions
- Input validation
- Secure secret management
- Execution limits
- Auditable tool calls
- Protection against prompt injection

See [SECURITY.md](SECURITY.md) for security reporting and policy details.

## Contributing

Contributions, suggestions, bug reports, and discussions are welcome.

Before contributing, please read [CONTRIBUTING.md](CONTRIBUTING.md).

## Project Status

This project is in its early development stage.

APIs, internal interfaces, and architectural decisions may change before the first stable release.

The initial goal is to establish a reliable foundation before introducing advanced autonomous capabilities.

## License

This project is intended to be released under the MIT License.

See the [LICENSE](LICENSE) file for the full license text.

---

**Built as an open-source learning and engineering project focused on production-oriented Agentic AI systems**
