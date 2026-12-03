# Claude: MCP connector

Where: claude.ai/directory/manage → Submit new → MCP connector (an Owner on a paid plan)

**Server URL**

https://mcp.wizelens.com

**Name** (≤ 100)

WizeLens

**One-liner** (≤ 200)

Ask your AI what broke. WizeLens gives it read-only access to your traces, errors, slow queries, N+1s, security risks, logs, and metrics, for only the projects you pick.

**Description** (≤ 2000)

WizeLens records what every request in your apps did, from the browser click down to the SQL, across every service, and finds the N+1 queries, slow queries, errors, and security risks for you. This connection lets your AI read it.

Ask what broke in the last hour, which endpoints got slower after a release, where the N+1 queries are, or what one failing request did across three services. The AI answers from your real traffic: request counts, error rates, p95 latency, stack traces, the SQL that ran, logs, and metrics.

It can only read. No tool can change a setting, delete data, or send anything. You sign in with your WizeLens account and pick one organization and the projects the AI may see; it never sees any other. Secrets such as passwords, tokens, and cookies are redacted before WizeLens stores anything, so the AI never sees them either. Every call is in your organization's audit log with the person and the app that made it, and you can end the connection any time under Account, My apps.

WizeLens is open source and works with .NET, Node.js, React, Java, Python, and Go. MCP access is on every WizeLens Cloud plan, the free one too.

**Categories**

- Developer tools
- Monitoring

**Docs URL**

https://wizelens.com/docs/ai-access/

**Privacy URL**

https://wizelens.com/privacy/

**Support contact**

hello@wizelens.com

**Icon**

assets/logo.png (512×512)

**Slug (permanent)**

wizelens

**Use cases**

- Triage an incident: "Something is wrong in production. What broke in the last hour, and where?"
- Find a performance regression: "Which endpoints got slower since yesterday's release, and what changed in them?"
- Fix N+1 queries: "Find the N+1 queries in orders-api and tell me how to fix the worst one."
- Morning report: "Give me a short report of the last 24 hours: which services need attention, and which errors are new."

**Authentication**

OAuth 2.1: dynamic client registration and Client ID Metadata Documents, PKCE S256, scopes wizelens:read offline_access

**Data handling**

Read-only. Returns the person's own telemetry for the organization and projects they picked. Secrets are redacted before storage. Every call is audited.

Then Submit new → Plugin bundle: this repository, folder `plugins/wizelens`. Pair the two listings.
