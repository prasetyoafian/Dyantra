# Dyantra — Product Requirements Document

> **Status:** Initial product direction; requirements require validation against the current website, business owner input, and repository audit.

## 1. Product vision

Transform Dyantra into a coherent digital platform that presents its consulting capabilities, converts qualified visitors into business inquiries, supports consulting delivery, and provides a foundation for digital products.

The website must communicate what Dyantra actually offers, whom it serves, how it works, and what evidence supports its experience. Do not publish unverified claims, clients, projects, credentials, certifications, or results.

## 2. Project mandate

This is a **full refactoring** of the existing Dyantra platform. It includes reassessing information architecture, design system, frontend, backend, data model, integrations, and deployment. It is not permission to discard existing content or business logic without inventory and approval.

## 3. Users and audiences

Candidate audiences to validate:

- Prospective corporate and institutional clients
- Existing clients
- Consulting project stakeholders
- Dyantra administrators and staff
- Authors or content editors
- Users of Dyantra digital products

Personas, permissions, and user journeys must be refined after reviewing actual services and operating practices.

## 4. Product outcomes

- Clear explanation of consulting services and expertise
- Credible presentation of portfolio and case studies
- Friction-reduced inquiry and consultation request flow
- Maintainable content administration
- Traceable lead follow-up
- Consistent experience across desktop and mobile
- Foundation for client/project workflows where approved
- ESG Platform accessible through the primary domain, subject to technical feasibility

## 5. Functional scope

### 5.1 Public website

Candidate capabilities:
- Homepage
- About and organization profile
- Services and solution detail pages
- Methodology and approach
- Portfolio and case studies
- Publications, articles, and knowledge resources
- Team profiles
- Contact and inquiry forms
- Search and structured navigation

The final sitemap must be based on direct inspection of the current website and content inventory.

### 5.2 Consulting service presentation

Each service page should support:
- Service purpose and scope
- Client problem addressed
- Methodology or delivery stages
- Expected deliverables, where confirmed
- Relevant expertise
- Related case studies, where verified
- Clear inquiry CTA

### 5.3 Lead and inquiry management

Potential requirements:
- Capture inquiries with consent and privacy notice
- Validate and protect submitted data
- Record source and timestamp
- Route inquiries to authorized staff
- Track status and follow-up
- Prevent spam and abuse
- Provide controlled exports

### 5.4 Consulting engagement capabilities

Candidate future module, subject to business validation:
- Client records
- Engagement and proposal tracking
- Project milestones
- Deliverable register
- Document exchange
- Progress reporting
- Client access controls

Do not build a full CRM or project-management suite until workflows and ownership are confirmed.

### 5.5 ESG Platform

Keputusan 2026-12-30: ESG Platform dijangkau lewat **entri submenu**
situs utama (mis. di bawah menu Produk), bukan route `/esgplatform`.

Requirements:
- Preserve existing ESG functionality where viable.
- Establish a reliable link target and authentication boundary.
- Define API and data ownership.
- Avoid duplicate user identities where SSO is approved and feasible.
- Keep migrations and releases controlled.
- Verify the submenu entry, direct navigation to the ESG target,
  and callback URLs after the hosting target is approved.

### 5.6 Administration

Candidate capabilities:
- Content management
- Service and portfolio management
- Publication management
- Inquiry management
- User and role administration
- Product configuration
- Audit history

## 6. Non-functional requirements

- Responsive layouts
- Accessible interaction and semantic structure
- SEO-friendly public pages
- Secure authentication and authorization
- Input validation and abuse protection
- Reliable database migrations
- Observability and useful error reporting
- Backup and restore procedures
- Maintainable automated tests
- Performance budgets to be defined after baseline measurement

## 7. UX requirements

- Consistent navigation and visual hierarchy
- Clear primary and secondary calls to action
- Readable typography and restrained use of motion
- Meaningful empty, loading, success, and error states
- Mobile-first form usability
- No invented testimonials or visual evidence
- Design system documented before broad UI implementation

## 8. Acceptance criteria

A feature is complete only when:
- Requirements and scope are documented.
- UI states are implemented.
- Authorization is verified where applicable.
- API and validation behavior are tested.
- Relevant automated tests pass.
- Responsive behavior is checked.
- No secrets or personal data are exposed.
- Documentation and TASKS.md are updated.
- Changes are committed and pushed successfully, or push failure is explicitly reported.

## 9. Out of scope until approved

- Unverified service claims
- Fabricated case studies or client logos
- Unnecessary microservices
- Automatic migration of ESG data without mapping and validation
- Production deployment without approval
- Destructive replacement of the existing website or database

## 10. Open questions

- Confirm current service catalogue and preferred terminology.
- Confirm which content must be retained or rewritten.
- Confirm whether client portal and consulting project management are in initial scope.
- Confirm ESG user roles and authentication expectations.
- Confirm who administers content and leads.
- Confirm required integrations and operational ownership.
