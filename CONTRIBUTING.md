# Contributing Guide

Thank you for your interest in contributing to Autonomous Business Agent.

This project aims to build an open-source platform for reliable business workflow automation using Rust, Python, and Agentic AI.

Contributions of all sizes are welcome, including:

- Bug reports
- Documentation improvements
- Feature proposals
- Test coverage
- Performance improvements
- Architecture discussions
- Code contributions

## Code of Conduct

All contributors are expected to communicate respectfully and constructively.

Be considerate of different experience levels, technical opinions, and backgrounds.

## Before You Start

Before implementing a feature:

1. Check existing GitHub Issues.
2. Search for related Pull Requests.
3. Review the project documentation.
4. Open an issue for significant changes.
5. Discuss architectural changes before implementation.

For major architectural decisions, an Architecture Decision Record (ADR) may be required.

## Development Workflow

We use a feature-branch workflow.

### 1. Fork the Repository

Fork the project to your GitHub account.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/autonomous-business-agent.git

cd autonomous-business-agent
```

### 3. Create a Branch

Use descriptive branch names.

```bash
git checkout -b feat/add-workflow-engine
```

Recommended prefixes:

| Prefix      | Purpose               |
| ----------- | --------------------- |
| `feat/`     | New features          |
| `fix/`      | Bug fixes             |
| `docs/`     | Documentation         |
| `test/`     | Tests                 |
| `refactor/` | Code restructuring    |
| `chore/`    | Maintenance           |
| `security/` | Security improvements |

### 4. Implement Your Changes

Keep changes focused and reasonably small.

Follow the coding standards described in:

[Development Coding Standards](docs/development/coding-standards.md)

### 5. Run Tests

Before submitting changes, run the relevant checks.

Rust:

```bash
cargo fmt --all -- --check
cargo clippy --workspace --all-targets
cargo test --workspace
```

Python:

```bash
cd apps/ai-python

uv run pytest
```

Frontend checks will be documented when the frontend is introduced.

### 6. Commit Your Changes

Use clear and descriptive commit messages.

We recommend Conventional Commits.

Examples:

```text
feat(api): add health endpoint

fix(agent): handle invalid tool arguments

docs(architecture): update component diagram

test(api): add health endpoint tests

refactor(domain): simplify workflow state
```

### 7. Open a Pull Request

Submit your branch against the `main` branch.

A Pull Request should include:

- A clear title
- A concise description
- Related issue references
- Implementation details
- Testing information
- Screenshots when relevant

## Pull Request Checklist

Before submitting, ensure that:

- [ ] The changes have a clear purpose.
- [ ] Relevant tests have been added.
- [ ] Existing tests pass.
- [ ] Code formatting has been applied.
- [ ] No secrets or credentials are included.
- [ ] Documentation has been updated.
- [ ] Breaking changes are documented.
- [ ] Security implications have been considered.

## Rust Guidelines

Rust code should follow standard Rust conventions.

Requirements:

- Use `rustfmt`.
- Address relevant Clippy warnings.
- Prefer explicit error handling.
- Avoid unnecessary `.unwrap()` and `.expect()` in production paths.
- Use appropriate ownership and borrowing patterns.
- Keep domain logic independent of infrastructure where practical.
- Prefer strongly typed structures over loosely typed data.
- Document public APIs.

## Python Guidelines

Python code should follow modern Python conventions.

Requirements:

- Use type hints.
- Use Pydantic for external data validation.
- Keep functions focused and testable.
- Avoid unnecessary global state.
- Use structured error handling.
- Keep prompts separate from application logic.
- Validate LLM-generated outputs.
- Add tests for agent behavior.

## AI Engineering Guidelines

AI-related contributions must consider reliability and safety.

- Do not trust LLM output without validation.
- Avoid granting unrestricted tool access.
- Keep tool execution deterministic where possible.
- Add evaluation cases for significant prompt or workflow changes.
- Make agent execution traceable.
- Require explicit authorization for sensitive operations.
- Handle model failures and timeouts.

## Architecture Changes

Major changes to system architecture should include an Architecture Decision Record.

ADRs should document:

1. Context
2. Problem
3. Decision
4. Alternatives considered
5. Consequences

See the `docs/decisions/` directory.

## Documentation

Documentation is part of the implementation.

Update relevant Markdown files when changes affect:

- Architecture
- API contracts
- Setup instructions
- Security behavior
- Configuration
- Development workflows

All repository documentation should be written in English.

## Issues and Discussions

Use GitHub Issues for:

- Bug reports
- Feature requests
- Development tasks
- Documentation improvements

Use GitHub Discussions, if enabled, for broader technical discussions.

## Scope of Contributions

The project is in early development.

Before implementing large features, discuss the proposal with maintainers to avoid unnecessary complexity and conflicting architectural decisions.

Thank you for helping improve Autonomous Business Agent.
