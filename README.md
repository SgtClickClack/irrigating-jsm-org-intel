# Irrigating JSM Organization & Requester Intelligence (Atlassian Forge)

Pure Atlassian Forge (`nodejs22.x`, UI Kit 2) app for Jira Service Management Cloud that enriches every incoming support ticket and JSM Organization using official Atlassian OAuth scopes only (zero user PATs).

## Why This Architecture Passes 2026 Atlassian Marketplace Review
- **Official JSM Scopes Only:** `read:organization:jira-service-management`, `write:organization.property:jira-service-management`, `read:customer:jira-service-management`, `read:jira-work`.
- **Zero User Account API Tokens:** Uses Forge App-scoped `asApp().requestJira(...)` exclusively, complying with Atlassian's 2026 Marketplace Security Enforcement Policy.
- **0% Atlassian Forge Rev Share Eligible:** Pure Forge UI Kit 2 + Forge Remote egress strictly to `https://irrigatingintelligence.com`.

## What It Enriches Inside Every Ticket
1. **Email & Domain Security (`/api/domain-intel`):** MX provider (Google Workspace / M365), SPF/DMARC posture, disposable domain flag, RDAP age.
2. **Company Tech Stack (`/api/enrich`):** Public website title, detected frameworks/payment stack, and public contact links.
3. **Australian B2B Verification (`/api/au-kyb`):** Optional 11-digit ABN live ABR, GST registration, and ASIC company status lookup.

## Free AU Public Holidays `.ics` Generator
JSM admins looking for Australian 8-state public holiday calendars can generate Atlassian-ready single-day `.ics` files free at `https://irrigatingintelligence.com/integrations`.

## Verification
```bash
node tests/verify-forge-org-intel.mjs
```
