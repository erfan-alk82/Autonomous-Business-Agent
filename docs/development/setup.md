# Development Setup

## 1. Introduction

This document explains how to prepare a local development environment for Autonomous Business Agent.

The project uses a hybrid architecture with Rust and Python services.

The frontend and infrastructure components will be introduced incrementally.

## 2. Prerequisites

Install the following tools before starting development.

| Tool                  | Purpose                                  |
| --------------------- | ---------------------------------------- |
| Git                   | Version control                          |
| Rust                  | Core backend                             |
| Cargo                 | Rust package manager                     |
| Python                | AI service                               |
| uv                    | Python project and dependency management |
| Docker                | Containerization                         |
| Docker Compose        | Local infrastructure                     |
| VS Code or equivalent | Development environment                  |

Recommended versions:

- Rust stable toolchain
- Python 3.12 or newer
- A recent stable Docker release
- A recent Git release

Specific versions may be pinned as the project evolves.

## 3. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/autonomous-business-agent.git

cd autonomous-business-agent
```

Replace `YOUR_USERNAME` with the repository owner's GitHub username.

## 4. Rust Environment

Install Rust through rustup:

https://rustup.rs/

Verify the installation:

```bash
rustc --version
cargo --version
rustup show
```

Install formatting and linting components:

```bash
rustup component add rustfmt
rustup component add clippy
```

Verify formatting:

```bash
cargo fmt --all -- --check
```

Run Clippy:

```bash
cargo clippy --workspace --all-targets
```

## 5. Python Environment

Install Python:

https://www.python.org/downloads/

Install uv:

https://docs.astral.sh/uv/

Verify:

```bash
python --version
uv --version
```

Initialize the AI service:

```bash
uv init apps/ai-python
```

Install initial dependencies:

```bash
uv add --directory apps/ai-python fastapi "uvicorn[standard]" pydantic
```

Install development dependencies:

```bash
uv add --directory apps/ai-python --dev pytest httpx ruff
```

Run the service:

```bash
cd apps/ai-python

uv run uvicorn app.main:app --reload --port 8001
```

## 6. Rust API

Once the Rust workspace has been initialized, run:

```bash
cargo run -p api-rust
```

The API should listen on:

```text
http://localhost:8000
```

Health endpoint:

```text
http://localhost:8000/health
```

## 7. Python AI Service

Run:

```bash
cd apps/ai-python

uv run uvicorn app.main:app --reload --port 8001
```

Health endpoint:

```text
http://localhost:8001/health
```

## 8. Environment Configuration

Create a local environment file:

```bash
cp .env.example .env
```

The environment file may eventually contain:

```dotenv
APP_ENV=development

RUST_API_HOST=0.0.0.0
RUST_API_PORT=8000

AI_SERVICE_HOST=0.0.0.0
AI_SERVICE_PORT=8001

DATABASE_URL=postgres://postgres:postgres@localhost:5432/business_agent

OPENAI_API_KEY=
```

This is an illustrative development configuration.

Never commit `.env` or real credentials.

The `.env.example` file must contain placeholders only.

## 9. Docker Development

Docker Compose will be used to coordinate local services.

The initial infrastructure is expected to include:

- PostgreSQL
- Rust API
- Python AI Service

The frontend and Redis may be added later.

Start infrastructure:

```bash
docker compose up -d
```

Stop infrastructure:

```bash
docker compose down
```

Remove local database volumes only when intentionally resetting development data:

```bash
docker compose down -v
```

## 10. Running Tests

Rust:

```bash
cargo test --workspace
```

Python:

```bash
cd apps/ai-python

uv run pytest
```

## 11. Troubleshooting

### Rust compilation errors

Update and verify the stable toolchain:

```bash
rustup update stable
rustup default stable
```

### Python dependency errors

Synchronize the environment:

```bash
uv sync
```

### Port conflicts

Check whether ports 8000 or 8001 are already occupied and configure alternative local ports when necessary.

### Database connection errors

Verify that PostgreSQL is running and that the connection string matches the local configuration.

## 12. Development Philosophy

Keep the development environment simple.

Services should be runnable independently before they are orchestrated through Docker Compose.

Every new dependency should have a clear technical purpose.

Avoid introducing unnecessary infrastructure during the initial development stages.
