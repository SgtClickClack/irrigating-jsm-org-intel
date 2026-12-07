# Atlassian Marketplace Listing Packet: JSM Organization & Requester Intelligence

- **App Name:** Irrigating JSM Organization & Requester Intel
- **Runtime:** Pure Atlassian Forge (`nodejs22.x`, UI Kit 2 `@forge/react`)
- **Platform Billing:** Paid-via-Atlassian (`$1.50 - $2.50 / agent / month`, `$15 USD/mo` minimum up to 10 agents; qualifies for 0% Atlassian Forge rev share on the first `$1,000,000 USD`)
- **Official Scopes:** `read:organization:jira-service-management`, `write:organization.property:jira-service-management`, `read:customer:jira-service-management`, `read:jira-work`
- **External Fetch Allowlist:** `https://irrigatingintelligence.com`
- **Privacy Policy URL:** `https://irrigatingintelligence.com/privacy/atlassian-jira`
- **Homepage & Support:** `https://irrigatingintelligence.com/integrations` | `julian.g.roberts@gmail.com`
- **Forge App ID:** `ari:cloud:ecosystem::app/24124a4e-df96-4de7-9754-2e3d8f846874`
- **Live Direct Install Link:** `https://developer.atlassian.com/console/install/24124a4e-df96-4de7-9754-2e3d8f846874?signature=AYABeM2kOSU1DESvwZwh42C22lAAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucB8clgelqKVDvMJaQlueLR7wAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDF0evTm%2FEhuL%2BULIYgIBEIA7CKllWYkP8uNXWTsfPIJzJ%2FrYS83siECDbR8zZ%2FbSF%2B4iNzuUdJyFHMGGpsgItnNf6suepyVB9cMll7EAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgEg1hWVHQnUQC7MiHftIYmVAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM4WgruSaLR0ovbVvIAgEQgDv986J7epQSJPLSzW9EfZvXYwqQEo1FgPWGa8OyzkSPHaU7k6cIZjK7lIZEiT6Er3SwChH8XKUS53ocKQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAXT%2Bp%2B5dYFP47E9kWM70t7sAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAzofaU38TD%2FUzjj%2BSkCARCAO8AsC0stkFjKzgZQyvHVFGSeLrDb5ijOjV6MSKycJr4NpQPPH%2FTTiLL8p%2BV3CCFDKNzCK98IEfu1uGHFAgAAAAAMAAAQAAAAAAAAAAAAAAAAAFrxaotmCn79iBZubPQc8dr%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADII56xL7UU%2FNoNxl3gmggxh3t4l0HMc5MX7Ac1dpFvSZ0%2FNjQa9E%2BvwuRRD%2BfEFYNqOxRZ0qRlk8clTrQtulkkqMus%3D&product=jira`

## Forge CLI Registration & Deployment Steps
1. Ensure Developer Space (`Irrigating Intelligence`) billing card is on file for Forge's post-Jan-2026 free-tier guard (`200,000 GB-s/mo` free quota).
2. `npm install`
3. `forge login`
4. `forge register` (updates `app.id` in `manifest.yml`)
5. `forge deploy`
6. `forge install`
