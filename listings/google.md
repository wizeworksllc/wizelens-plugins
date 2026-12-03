# Gemini app and Search: Google Connected Apps

Where: connected.google.com/console/help/?apply, then Connected Console → Create app → MCP server

**Endpoint**

https://mcp.wizelens.com

**Description (one sentence, < 30 words)**

WizeLens lets you ask about your apps' traces, errors, slow queries, logs, and metrics, read-only, for the projects you pick.

**Capabilities (≥ 3)**

- Summarize how every service is doing: traffic, error rate, p95 latency, and what changed
- Find what broke: errors and exceptions with stack traces, and problems with a suspected cause
- Find slow queries and N+1 queries and HTTP calls, with the SQL
- Open one request across every service it touched, with spans and logs
- Find security risks in real traffic, mapped to the OWASP Top 10
- Search requests, traces, spans, and logs, and read metrics and alerts

**Example prompts (≥ 3; ≥ 2 start with @WizeLens; ≥ 1 names it mid-sentence)**

- @WizeLens what broke in my apps in the last hour?
- @WizeLens which endpoints got slower today?
- Find the N+1 queries in orders-api with WizeLens.

**Icon**

assets/logo.png (512×512, < 1 MB)

**Privacy / terms**

- https://wizelens.com/privacy/
- https://wizelens.com/terms/

**Auth**

User-delegated, dynamic client registration (or CIMD)

**Category (cannot change later)**

Developer tools

**Domain proof**

The console's file goes in WIZELENS_CLOUD_STORE_PROOFS as "google-connected-apps"; served at https://mcp.wizelens.com/.well-known/google-connected-apps

**Test credentials**

reviewer@wizelens.com, no two-step sign-in, given to the Google representative
