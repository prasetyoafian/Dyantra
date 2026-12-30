# Dyantra — API Specification

> Status: Contract outline only. No endpoint is claimed to exist until verified or implemented.

## API principles

- Backend implemented in Rust.
- Explicit request and response schemas.
- Consistent validation and error formats.
- Authentication and authorization enforced server-side.
- Versioning strategy documented before public API release.
- Idempotency for operations where retries could duplicate effects.
- Pagination, filtering, and sorting conventions documented.
- Sensitive values excluded from logs.

## Candidate API domains

| Domain | Candidate operations |
|---|---|
| Public content | Read pages, services, publications, portfolio |
| Inquiry | Submit inquiry, confirmation, authorized staff review |
| Leads | Assign, update status, record follow-up |
| Engagements | Manage approved client/project workflows |
| Administration | Manage content, roles, and configuration |
| ESG integration | Defined integration endpoints or gateway contract |

## Required contract details

For each endpoint specify:
- Method and path
- Purpose
- Authentication requirement
- Permission
- Request schema
- Response schema
- Validation rules
- Error cases
- Rate limit
- Audit event
- Idempotency behavior
- Tests

## Error model

Use a stable machine-readable error code and safe human-readable message. Do not expose SQL, stack traces, secrets, internal hostnames, or sensitive records.

## Open decisions

- REST conventions and API versioning
- Session/cookie or token model
- OpenAPI generation approach
- Pagination convention
- Webhook signing and retry policy
- Internal ESG API boundary
