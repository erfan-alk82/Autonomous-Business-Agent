# Sprint 1: Foundation and Rust Workspace

## Sprint Overview

**Duration:** 2 Weeks

**Primary Goal:** Establish the initial development environment and create the first runnable Rust and Python services.

## Sprint Objectives

By the end of this sprint:

- The GitHub repository is initialized.
- The Rust development environment is configured.
- The Rust workspace is operational.
- The first Axum API is implemented.
- The Python AI service is initialized.
- Both services expose health endpoints.
- Basic tests are implemented.
- Initial CI checks are configured.

## Prerequisites

Required tools:

- Git
- Rust and Cargo
- Python
- uv
- Docker
- Docker Compose
- A code editor
- GitHub account

## Task Breakdown

### Task 1: Initialize Repository

- [ ] Create public GitHub repository.
- [ ] Add README.md.
- [ ] Add MIT License.
- [ ] Add SECURITY.md.
- [ ] Add CONTRIBUTING.md.
- [ ] Create documentation directories.
- [ ] Add initial architecture documents.

**Expected Result:** A documented and initialized repository.

### Task 2: Configure Rust Environment

- [ ] Install Rust using rustup.
- [ ] Install the stable toolchain.
- [ ] Verify Cargo installation.
- [ ] Configure rustfmt.
- [ ] Run Clippy.
- [ ] Install Rustlings.
- [ ] Review Rust project structure.

Useful commands:

```bash
rustc --version
cargo --version
rustup show
cargo fmt --version
cargo clippy --version
```

**Expected Result:** A working Rust development environment.

### Task 3: Learn Rust Fundamentals

Topics:

- [ ] Variables and mutability
- [ ] Primitive data types
- [ ] Functions
- [ ] Ownership
- [ ] Borrowing
- [ ] References
- [ ] Structs
- [ ] Enums
- [ ] Pattern matching
- [ ] Option and Result
- [ ] Basic error handling

Practice project:

Create a command-line business task manager.

Required operations:

- Create a task.
- List tasks.
- Update task status.
- Remove a task.
- Handle invalid input.

The purpose is to understand Rust fundamentals before introducing application complexity.

### Task 4: Create Rust Workspace

Expected structure:

```text
autonomous-business-agent/
│
├── Cargo.toml
│
├── apps/
│   └── api-rust/
│       ├── Cargo.toml
│       └── src/
│           └── main.rs
│
└── crates/
    └── domain/
        ├── Cargo.toml
        └── src/
            └── lib.rs
```

Tasks:

- [ ] Create workspace manifest.
- [ ] Initialize Rust API application.
- [ ] Create domain library.
- [ ] Configure shared dependencies.
- [ ] Verify workspace compilation.

### Task 5: Build Initial Axum API

Topics:

- Tokio runtime
- Async functions
- HTTP methods
- Axum routing
- HTTP status codes
- JSON responses

Required endpoints:

```http
GET /health
```

Expected response:

```json
{
  "status": "ok",
  "service": "api-rust"
}
```

Tasks:

- [ ] Configure Tokio.
- [ ] Create Axum router.
- [ ] Implement health handler.
- [ ] Configure server binding.
- [ ] Add endpoint tests.

### Task 6: Initialize Python AI Service

Tasks:

- [ ] Install Python.
- [ ] Install uv.
- [ ] Initialize project.
- [ ] Configure FastAPI.
- [ ] Configure Pydantic.
- [ ] Add Uvicorn.
- [ ] Create application entry point.
- [ ] Implement health endpoint.

Required endpoint:

```http
GET /health
```

Expected response:

```json
{
  "status": "ok",
  "service": "ai-python"
}
```

### Task 7: Run Both Services

Tasks:

- [ ] Run Rust API on port 8000.
- [ ] Run Python service on port 8001.
- [ ] Verify both health endpoints.
- [ ] Confirm independent startup.
- [ ] Document local execution commands.

### Task 8: Add Initial Testing

Rust:

- [ ] Test health endpoint.
- [ ] Test response status.
- [ ] Test response structure.

Python:

- [ ] Test health endpoint.
- [ ] Test response status.
- [ ] Test response structure.

### Task 9: Configure GitHub Actions

Initial CI checks:

Rust:

- Formatting
- Clippy
- Cargo tests

Python:

- Pytest
- Import and basic application checks

CI should run automatically on Pull Requests and pushes to `main`.

### Task 10: Documentation Review

- [ ] Update README.
- [ ] Add local setup instructions.
- [ ] Review architecture overview.
- [ ] Document environment requirements.
- [ ] Record initial architecture decisions.

## Definition of Done

Sprint 1 is complete when:

- [ ] The repository is publicly accessible.
- [ ] The Rust workspace compiles successfully.
- [ ] The Axum API starts successfully.
- [ ] The Python AI service starts successfully.
- [ ] Both health endpoints return successful responses.
- [ ] Basic automated tests pass.
- [ ] GitHub Actions runs successfully.
- [ ] Development documentation is updated.

## Sprint Deliverable

A clean, documented, independently runnable hybrid backend foundation.

No LLM integration or autonomous execution is required in this sprint.

## Notes

Learning and implementation should happen together.

Understanding ownership, borrowing, async execution, and service boundaries is more important than completing all tasks quickly.
