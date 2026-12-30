# Dyantra — Database Design and Audit

> Target database: PostgreSQL. Current database state: **not yet audited**.

## Objectives

Define a durable data model for the Dyantra platform while preserving and mapping existing data. This document is not a schema migration instruction.

## Audit requirements

Record:
- PostgreSQL version and hosting location
- Database and schema names
- Table inventory and row counts (aggregate only)
- Primary and foreign keys
- Unique and check constraints
- Indexes
- Migration framework and migration history
- Extensions
- Roles and privileges
- Backup schedule and retention
- File/blob storage relationships
- Data classification and retention needs

Do not place passwords, connection strings, private records, or raw personal data in this document.

## Candidate domain boundaries

| Domain | Candidate responsibility |
|---|---|
| identity | Accounts, roles, permissions, sessions |
| content | Pages, articles, media metadata |
| consulting | Service catalogue and engagement definitions |
| portfolio | Approved case studies and project references |
| leads | Inquiries, qualification, follow-up |
| engagements | Client projects, milestones, deliverables |
| products | Digital product configuration |
| integrations | Provider configuration references and delivery state |
| audit | Administrative and security events |

These are conceptual boundaries. Final schemas and tables require PRD validation.

## PostgreSQL topology decision

Evaluate one database with separate schemas versus separate databases in one cluster. Consider:
- Least-privilege roles
- Backup/restore scope
- Migration ownership
- ESG Platform isolation
- Connection pooling
- Operational simplicity
- Failure and recovery boundaries

## Migration requirements

- Version every migration.
- Prefer additive changes before destructive changes.
- Backfill in controlled batches.
- Define rollback or restore strategy.
- Verify constraints and indexes.
- Test against a sanitized representative dataset.
- Never run unreviewed migrations against production.

## ESG data boundary

Determine whether ESG Platform owns its own schema/database or consumes shared platform services through APIs. Do not couple its internal tables to Dyantra core tables without a documented ADR.

## Pending evidence

Add the actual schema inventory, migration tool, table relationships, and verified findings after repository/database audit.
