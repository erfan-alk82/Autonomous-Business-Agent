# Security Policy

## Overview

Security is a fundamental requirement of Autonomous Business Agent.

The platform is designed to interact with business data, external services, and potentially sensitive operations. Security vulnerabilities can therefore affect data confidentiality, integrity, and system availability.

We welcome responsible security research and encourage users to report vulnerabilities.

## Supported Versions

During early development, only the latest version on the `main` branch is considered actively maintained.

| Version                     | Security Support |
| --------------------------- | ---------------- |
| Development branch (`main`) | Active           |
| Pre-release versions        | Best effort      |
| Older releases              | Not guaranteed   |

Support policies may change after the first stable release.

## Reporting a Vulnerability

Please do not disclose security vulnerabilities through public GitHub Issues.

To report a vulnerability:

1. Use GitHub's private vulnerability reporting feature if enabled.
2. Include a clear description of the vulnerability.
3. Provide reproduction steps when possible.
4. Include potential impact and affected components.
5. Avoid including real credentials, customer data, or sensitive business information.

If private vulnerability reporting is unavailable, contact the repository maintainers through their published security contact.

A security contact address will be published before the first public production release.

## Response Process

The maintainers aim to:

- Acknowledge valid reports within 5 business days.
- Assess severity and potential impact.
- Investigate and reproduce the reported issue.
- Develop and test a security fix.
- Coordinate disclosure with the reporter.
- Publish relevant security advisories when appropriate.

These are target response times rather than guaranteed service-level commitments during early development.

## Security Design Principles

### 1. Least Privilege

Every agent and tool should receive only the permissions required to perform its assigned task.

### 2. Human-in-the-Loop

Sensitive business operations must require explicit human authorization.

Examples include:

- Sending external emails
- Modifying customer records
- Deleting business data
- Triggering financial operations
- Making irreversible changes

### 3. Input Validation

All external inputs must be validated before processing.

This includes:

- User requests
- LLM-generated structured outputs
- Tool arguments
- API payloads
- External service responses

### 4. Prompt Injection Protection

The system must treat user-provided content, retrieved documents, and external tool outputs as untrusted data.

Instructions contained within retrieved content must not override system policies or tool permissions.

### 5. Tool Execution Safety

AI models must not have unrestricted access to the operating system, database, or external services.

Tool execution must be mediated by controlled application interfaces.

### 6. Secret Management

API keys, access tokens, database credentials, and other secrets must never be committed to the repository.

Use environment variables or an appropriate secret-management solution.

### 7. Auditability

Sensitive operations should produce structured audit records containing:

- Actor or requesting identity
- Workflow identifier
- Tool name
- Action type
- Authorization status
- Execution timestamp
- Execution result

Sensitive credentials and private business data must not be written to logs.

### 8. Execution Limits

Agent workflows should have configurable limits for:

- Maximum execution duration
- Maximum tool calls
- Maximum retries
- Maximum token consumption
- Maximum concurrent tasks

## Security Checklist for Contributors

Before submitting changes, verify that:

- [ ] No secrets or credentials are included.
- [ ] External inputs are validated.
- [ ] Tool permissions are enforced server-side.
- [ ] Sensitive actions require authorization.
- [ ] Errors do not expose secrets.
- [ ] Logs do not contain sensitive information.
- [ ] Dependencies are reviewed for known vulnerabilities.
- [ ] Tests cover relevant security conditions.

## Responsible Disclosure

We appreciate security researchers and contributors who help improve the safety and reliability of this project.

Please allow maintainers reasonable time to investigate and address vulnerabilities before public disclosure.
