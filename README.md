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

## Install Directly on Jira Cloud (Production Forge App)
- **Live One-Click Install:** https://developer.atlassian.com/console/install/24124a4e-df96-4de7-9754-2e3d8f846874?signature=AYABeM2kOSU1DESvwZwh42C22lAAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucB8clgelqKVDvMJaQlueLR7wAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDF0evTm%2FEhuL%2BULIYgIBEIA7CKllWYkP8uNXWTsfPIJzJ%2FrYS83siECDbR8zZ%2FbSF%2B4iNzuUdJyFHMGGpsgItnNf6suepyVB9cMll7EAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgEg1hWVHQnUQC7MiHftIYmVAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM4WgruSaLR0ovbVvIAgEQgDv986J7epQSJPLSzW9EfZvXYwqQEo1FgPWGa8OyzkSPHaU7k6cIZjK7lIZEiT6Er3SwChH8XKUS53ocKQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAXT%2Bp%2B5dYFP47E9kWM70t7sAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAzofaU38TD%2FUzjj%2BSkCARCAO8AsC0stkFjKzgZQyvHVFGSeLrDb5ijOjV6MSKycJr4NpQPPH%2FTTiLL8p%2BV3CCFDKNzCK98IEfu1uGHFAgAAAAAMAAAQAAAAAAAAAAAAAAAAAFrxaotmCn79iBZubPQc8dr%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADII56xL7UU%2FNoNxl3gmggxh3t4l0HMc5MX7Ac1dpFvSZ0%2FNjQa9E%2BvwuRRD%2BfEFYNqOxRZ0qRlk8clTrQtulkkqMus%3D&product=jira

## Verification
```bash
node tests/verify-forge-org-intel.mjs
```
