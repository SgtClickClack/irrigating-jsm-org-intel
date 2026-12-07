# Atlassian Marketplace Listing Packet: JSM Organization & Requester Intelligence

- **App Name:** Irrigating JSM Organization & Requester Intel
- **Runtime:** Pure Atlassian Forge (`nodejs22.x`, UI Kit 2 `@forge/react`)
- **Platform Billing:** Paid-via-Atlassian (`$1.50 - $2.50 / agent / month`, `$15 USD/mo` minimum up to 10 agents; qualifies for 0% Atlassian Forge rev share on the first `$1,000,000 USD`)
- **Official Scopes:** `read:organization:jira-service-management`, `write:organization.property:jira-service-management`, `read:customer:jira-service-management`, `read:jira-work`
- **External Fetch Allowlist:** `https://irrigatingintelligence.com`
- **Privacy Policy URL:** `https://irrigatingintelligence.com/privacy/atlassian-jira`
- **Homepage & Support:** `https://irrigatingintelligence.com/integrations` | `julian.g.roberts@gmail.com`

## Forge CLI Registration & Deployment Steps
1. Ensure Developer Space (`Irrigating Intelligence`) billing card is on file for Forge's post-Jan-2026 free-tier guard (`200,000 GB-s/mo` free quota).
2. `npm install`
3. `forge login`
4. `forge register` (updates `app.id` in `manifest.yml`)
5. `forge deploy`
6. `forge install`
