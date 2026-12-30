# Dyantra — Integration Register

> Status: Initial register. Integrations must be confirmed from source and business requirements.

## Integration inventory template

For each integration record:
- Name and business purpose
- Owner
- Environment
- API/base URL (no secrets)
- Authentication method (describe, do not disclose credentials)
- Data exchanged
- Trigger and direction
- Timeout and retry
- Idempotency
- Error handling
- Monitoring
- Data retention
- Test method

## ESG Platform

Source: `C:\docker\esg-platform`  
Desired route: `/esgplatform`

Audit and document:
- Frontend/backend components
- Existing API
- Authentication and session
- Database ownership
- File storage
- Background jobs
- Path-prefix support
- Callback and redirect URLs
- Deployment lifecycle

## Future integration candidates

Only add integrations after requirements are confirmed:
- Email delivery
- WhatsApp or messaging
- Analytics
- CRM or business systems
- Payment, if a real product requirement exists
- External ESG data providers

Do not create credentials or call external providers during audit.
