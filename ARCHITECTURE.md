# Dyantra — Architecture

> **Status:** Target architecture baseline; current-state architecture is pending audit.  
> **Decision status:** Proposed, not yet approved for implementation.

## 1. Objectives

Refactor Dyantra into a maintainable digital platform supporting the public consulting website and a growing set of digital products. The architecture must support future product development without turning the main website into a tightly coupled monolith of unrelated features.

Primary objectives:

1. Clear separation between presentation, business logic, and persistence.
2. Next.js as the frontend framework.
3. Rust as the backend implementation language.
4. PostgreSQL as the relational data platform.
5. Secure identity, authorization, and administrative workflows.
6. A maintainable integration boundary for ESG Platform.
7. Production operations that support backup, observability, and controlled releases.

## 2. Architecture principles

- **Audit before replacement:** map the current application and preserve useful business rules, content, media, and data.
- **Modular monolith first:** prefer clear modules and deployable simplicity over premature microservices.
- **API contracts:** frontend and backend communicate through documented, versioned contracts.
- **Domain ownership:** modules own their business rules and data boundaries.
- **Least privilege:** users and services receive only the access they need.
- **Migration discipline:** schema changes are versioned, reviewed, and reversible where practical.
- **Operational safety:** production changes require a verified backup and deployment approval.

## 3. Target logical components

### 3.1 Next.js frontend

Responsibilities may include:

- Public pages and navigation
- Service and solution pages
- Portfolio and case-study presentation
- Publications and knowledge content
- Contact and lead-capture experiences
- Authenticated client or staff interfaces, if included in the approved scope
- ESG route integration or reverse-proxy entry point

Use server/client components intentionally. Keep privileged secrets and database access out of browser-delivered code.

### 3.2 Rust backend

Responsibilities may include:

- Business APIs
- Authentication and authorization integration
- Validation and domain rules
- Lead and inquiry workflows
- Consulting engagement workflows
- Administration endpoints
- Integration adapters
- Background processing where justified
- Audit events and structured application logging

The framework (for example Axum or another suitable Rust framework) is an open architecture decision. Select it after reviewing the existing source, ecosystem compatibility, team familiarity, and operational needs.

### 3.3 PostgreSQL

PostgreSQL is the target relational database. The final database topology must be chosen after auditing existing databases and ESG Platform.

Potential logical data domains:

- Identity and access
- Website content
- Services and offerings
- Portfolio and case studies
- Leads and inquiries
- Clients and engagements
- Projects and deliverables
- Product configuration
- Integration configuration
- Audit and operational records

Do not create all candidate tables simply because they appear in this list. Data modelling follows approved requirements.

## 4. ESG Platform integration

Source location: `C:\docker\esg-platform`

> Keputusan pemilik proyek 2026-12-30: ESG Platform masuk sebagai
> **tautan submenu** (mis. di bawah menu Produk), bukan reverse proxy
> di bawah path `/esgplatform`. Opsi reverse-proxy di bawah ini
> dipertahankan hanya sebagai arsip yang tidak dipilih.

Before choosing the deployment target for the submenu link, inspect:

- Framework and runtime
- Existing routes and base-path assumptions
- API availability
- Authentication and session model
- Database engine and schema
- File storage
- Background workers
- Deployment dependencies
- Build and release process

Evaluate these options:

1. **Submenu link (dipilih):** ESG berjalan sebagai aplikasi mandiri
   (domain/subdomain atau path sendiri di luar document root Dyantra),
   dijangkau lewat entri submenu navigasi situs utama. Tanpa URL
   rewriting, tanpa duplikasi logika autentikasi di situs utama.
2. ~~Reverse proxy under `/esgplatform`~~ — tidak dipilih: Next.js
   ESG tanpa `basePath` dan keterbatasan uji prefix (temuan audit).
3. **Next.js route integration:** hanya bila antarmuka ESG dapat
   diintegrasikan aman sebagai modul frontend yang kompatibel.
4. **Backend/API integration:** bila ESG tetap aplikasi independen
   dengan API boundary yang jelas (mis. untuk SSO atau data bersama).

Target hosting tautan submenu (subdomain vs path terpisah) dan model
autentikasi lintas aplikasi diputuskan setelah kebutuhan bisnis
disetujui. Hindari URL rewriting yang rapuh dan duplikasi logika
autentikasi.

## 5. Database topology

A single PostgreSQL server/cluster is the current preference, not a mandate to merge all data into one schema.

Evaluate:
- One database with separated schemas
- Separate databases in one cluster
- Separate database roles and credentials
- Backup and restore boundaries
- Migration ownership
- Tenant or client data isolation, if applicable

The choice must document blast radius, operational complexity, access control, and restore requirements.

## 6. Cross-cutting concerns

- Identity and access management
- Input validation
- CSRF/XSS protections as applicable
- Rate limiting
- Secure file handling
- Secrets management
- Structured logs and correlation IDs
- Health and readiness checks
- Error handling
- Backup and restore
- Monitoring and alerting
- Accessibility and SEO

## 7. Deployment topology

Production path: `/var/www/dyantra`

The actual VPS setup must be inspected before defining process managers, ports, Nginx configuration, containers, or release directories. Do not assume the current deployment topology.

A production design should define:
- Build and artifact process
- Runtime process supervision
- Reverse proxy and TLS
- Environment configuration
- Database connectivity
- Static and uploaded asset storage
- Health checks
- Logs and monitoring
- Rollback procedure
- Backup and restore procedure

## 8. Architecture decisions to resolve

| ID | Decision | Status |
|---|---|---|
| ADR-001 | Rust web framework | Audit/evaluation required |
| ADR-002 | Frontend/backend repository layout | Audit/evaluation required |
| ADR-003 | ESG path routing method | Diputuskan 2026-12-30: tautan submenu, bukan `/esgplatform` proxy |
| ADR-004 | PostgreSQL database/schema boundary | Database audit required |
| ADR-005 | Authentication and session architecture | Requirements/audit required |
| ADR-006 | Background job mechanism | Requirements/audit required |
| ADR-007 | File storage strategy | Audit required |
| ADR-008 | Production deployment model | VPS audit required |

## 9. Current-state evidence

No current source-code or database findings are asserted in this initial document. Add file paths, module names, schema names, and observed behavior only after direct inspection.
