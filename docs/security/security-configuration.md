# CYRAVOX Security Configuration

## 1. Overview

CYRAVOX uses Vercel hosting configuration to define HTTP security headers.

Configuration file: `vercel.json`

## 2. Implemented Security Headers

| Header | Configuration | Purpose |
|---|---|---|
| Content-Security-Policy | Restrictive policy | Controls permitted resource sources |
| X-Content-Type-Options | nosniff | Prevents MIME-type sniffing |
| Referrer-Policy | strict-origin-when-cross-origin | Limits referrer information shared externally |
| Permissions-Policy | camera=(), microphone=(), geolocation=() | Disables unused browser capabilities |
| X-Frame-Options | DENY | Prevents framing by other websites |

## 3. Content Security Policy

The current policy:

- Restricts default resources to the same origin.
- Allows local JavaScript only.
- Allows Google Fonts stylesheets and font files.
- Restricts images to the same origin and data URLs.
- Blocks plugins and embedded objects.
- Restricts the document base URL and form destinations.
- Prevents framing.
- Upgrades insecure resource requests.

Google Fonts are the only identified external website dependency.

## 4. Deferred Security Configuration

Strict-Transport-Security (HSTS) is intentionally not enabled yet.

It will be considered after:
- A production domain is configured.
- HTTPS is verified.
- All affected subdomains are confirmed HTTPS-ready.

## 5. Validation Record

- JSON parsing: Passed using PowerShell ConvertFrom-Json.
- UTF-8 BOM: Removed.
- Git tracking: Configuration committed and pushed.
- Vercel CLI: Installed and available.
- Vercel local build: Not completed because the CLI rejected the stored authentication token.
- Deployment: Not performed.
- Live HTTP security-header verification: Pending deployment.

## 6. Outstanding Security Tasks

1. Resolve Vercel CLI authentication when ready to link the project.
2. Validate the configuration with the Vercel CLI.
3. Deploy only after project and website readiness checks.
4. Inspect production response headers.
5. Test the Content Security Policy in a real browser.
6. Reassess HSTS after HTTPS and subdomain readiness are confirmed.
7. Repeat Lighthouse and accessibility checks after deployment.

## 7. Security Scope

These settings provide a baseline, not a complete security guarantee.

Security headers must be verified in actual HTTP responses after deployment. Local JSON validation does not prove that the hosting platform has applied them.