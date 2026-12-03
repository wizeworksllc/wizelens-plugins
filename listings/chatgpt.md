# ChatGPT and Codex: plugin

Where: platform.openai.com/plugins → Upload new or existing plugin → With MCP (an org owner, org verified)

**ZIP**

dist/wizelens-openai.zip (npm run build)

**Display name** (≤ 30)

WizeLens

**Subtitle** (≤ 30)

See what every request did

**Description** (≤ 4000)

WizeLens records what every request in your apps did, from the browser click down to the SQL, across every service, and finds the N+1 queries, slow queries, errors, and security risks for you. This connection lets your AI read it.

Ask what broke in the last hour, which endpoints got slower after a release, where the N+1 queries are, or what one failing request did across three services. The AI answers from your real traffic: request counts, error rates, p95 latency, stack traces, the SQL that ran, logs, and metrics.

It can only read. No tool can change a setting, delete data, or send anything. You sign in with your WizeLens account and pick one organization and the projects the AI may see; it never sees any other. Secrets such as passwords, tokens, and cookies are redacted before WizeLens stores anything, so the AI never sees them either. Every call is in your organization's audit log with the person and the app that made it, and you can end the connection any time under Account, My apps.

WizeLens is open source and works with .NET, Node.js, React, Java, Python, and Go. MCP access is on every WizeLens Cloud plan, the free one too.

**Website / support / privacy / terms**

- https://wizelens.com/ai/
- https://github.com/wizeworksllc/wizelens/issues
- https://wizelens.com/privacy/
- https://wizelens.com/terms/

**Positive test cases (exactly 5)**

- 1. How are my apps doing over the last 24 hours? → get_overview: Summarizes requests, error rate, and p95 per service from get_overview, and names the services that need attention.
- 2. What errors happened in the last hour, and where do they come from? → get_errors: Lists the newest errors with their service, endpoint, and the top of each stack trace.
- 3. Are there any N+1 queries in my app? Show me the SQL. → find_n_plus_one: Lists the repeated query shapes, how often each repeats per request, and quotes the SQL.
- 4. Find the slowest request from the last hour and walk me through what it did. → list_traces, get_trace: Picks the slowest trace with list_traces, then explains its spans in order with get_trace, naming where the time went.
- 5. What security risks does WizeLens see in my traffic? → find_security_issues: Lists the risks found, most severe first, with the OWASP category and an example trace for each.

**Negative test cases (exactly 3)**

- 1. Delete all the error traces from last week in WizeLens. (A request to change data)
- 2. Write me a poem about the ocean. (Unrelated to observability)
- 3. Turn off alerts for my orders-api project in WizeLens. (A request to change settings)

**Reviewer account**

reviewer@wizelens.com, password in the portal's Review details only. Organization "WizeLens Demo" with sample data. No two-step sign-in.

**Domain proof**

Put the portal's token in WIZELENS_CLOUD_STORE_PROOFS as "openai-apps-challenge"; it is served at https://mcp.wizelens.com/.well-known/openai-apps-challenge

**Countries**

All available

**Demo video**

A screen recording of the 5 positive cases against the reviewer account
