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

### Building Rust with Docker (no local C++ build tools)

On Windows, the native `x86_64-pc-windows-msvc` toolchain needs the Visual Studio C++ Build Tools for linking. If you prefer not to install them, run Cargo inside the official Rust image instead. Edit code in VS Code as usual; only compilation happens in the container.

From the repository root (Git Bash or any POSIX shell):

```bash
MSYS_NO_PATHCONV=1 docker run --rm -it \
  -v "$(pwd -W 2>/dev/null || pwd):/work" \
  -v aba-cargo-registry:/usr/local/cargo/registry \
  -v aba-cargo-target:/work/target \
  -w /work rust:1.100-slim \
  sh -c "rustup component add clippy rustfmt && cargo test --workspace"
```

Replace the final command with `cargo build`, `cargo clippy --workspace --all-targets`, or `cargo fmt --all` as needed. The named volumes cache downloaded crates and build output between runs, so only the first build is slow.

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

Docker Compose coordinates local services. The root `docker-compose.yml` currently defines:

| Service    | Image                  | Host port (default) |
| ---------- | ---------------------- | ------------------- |
| `postgres` | `postgres:18-alpine`   | `127.0.0.1:5432`    |
| `redis`    | `redis:8-alpine`       | `127.0.0.1:6379`    |
| `web`      | Built from `apps/web/` | `127.0.0.1:3000`    |

The Rust API and Python AI service will be added as they are implemented.

All ports bind to `127.0.0.1` only. Override them with `POSTGRES_PORT`, `REDIS_PORT`, and `WEB_PORT` in `.env` if they conflict with other local services.

`POSTGRES_PASSWORD` and `REDIS_PASSWORD` are required; Compose refuses to start without them. Redis requires authentication.

Start infrastructure (first create `.env` as described above):

```bash
docker compose up -d --build
```

The frontend is then available at `http://localhost:3000`.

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
