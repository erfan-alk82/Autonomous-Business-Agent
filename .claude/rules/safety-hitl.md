# Safety & Human-in-the-Loop Rules

## Risk Classification
- **Safe** (auto-execute): Read-only operations, data retrieval, analysis.
- **Sensitive** (requires approval): Financial transactions, data modifications, external communications.
- **Dangerous** (forbidden): Deleting production data, executing arbitrary code, accessing unauthorized systems.

## Approval Workflow
- Use structured approval requests containing:
  - ction: What is being requested
  - eason: Why it's needed (LLM rationale)
  - isk_level: Safe/Sensitive/Dangerous
  - ollback_plan: How to reverse if needed
- Implement approval timeout (default: 15 minutes; auto-reject after timeout).
- Log all approvals/rejections with timestamp, user, and rationale for audit.

## Sandbox & Isolation
- Execute untrusted code (LLM-generated scripts) in isolated environments (gVisor, Firecracker, or Docker with restrictions).
- No direct shell access from LLM-generated commands; use allowlisted commands only.
- Implement resource limits (CPU, memory, execution time) for sandboxed operations.

## Data Protection
- Encrypt sensitive data at rest (AES-256) and in transit (TLS 1.3).
- Implement field-level encryption for PII (Personally Identifiable Information).
- Use data retention policies; auto-delete sensitive data after retention period.

## Audit & Compliance
- Maintain immutable audit logs for all sensitive operations.
- Implement audit log integrity checks (hash chaining or digital signatures).
- Regular security audits and penetration testing for production deployments.
