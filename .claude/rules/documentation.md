# Documentation Rules

## ADRs (Architecture Decision Records)
- All architectural decisions must be recorded in docs/decisions/.
- Format: Context, Decision, Consequences (positive and negative).
- Number sequentially (0001, 0002, etc.).
- Update ADRs when decisions change; don't delete old ones.

## Code Documentation
- Explain "why" not "what" in comments.
- **Rust**: Public APIs must have doc comments (///).
- **Python**: Public functions must have docstrings (Google style).
- **TypeScript**: TSDoc for exported functions and components.

## API Documentation
- OpenAPI/Swagger for FastAPI (auto-generated).
- rustdoc for Rust crates (generate with cargo doc).
- Maintain docs/api/ for high-level API guides.

## Maintenance
- Documentation is part of Definition of Done.
- Review docs in every PR.
- Keep docs/development/roadmap.md synchronized with sprint progress.
- Update README.md when adding major features or changing setup instructions.
