# WizeLens for Claude Code

WizeLens records what every request in your apps did, from the browser click down to the SQL, across every service, and finds the N+1 queries, slow queries, errors, and security risks for you. This connection lets your AI read it.

Ask what broke in the last hour, which endpoints got slower after a release, where the N+1 queries are, or what one failing request did across three services. The AI answers from your real traffic: request counts, error rates, p95 latency, stack traces, the SQL that ran, logs, and metrics.

It can only read. No tool can change a setting, delete data, or send anything. You sign in with your WizeLens account and pick one organization and the projects the AI may see; it never sees any other. Secrets such as passwords, tokens, and cookies are redacted before WizeLens stores anything, so the AI never sees them either. Every call is in your organization's audit log with the person and the app that made it, and you can end the connection any time under Account, My apps.

WizeLens is open source and works with .NET, Node.js, React, Java, Python, and Go. MCP access is on every WizeLens Cloud plan, the free one too.

## Install

```
/plugin install wizelens --marketplace wizeworksllc/wizelens-plugins
```

## What you get

- The WizeLens MCP server at `https://mcp.wizelens.com`. Run `/mcp` and choose **wizelens** to sign in.
- The `investigate` skill: how to go from "what broke?" to the request and the line of SQL behind it.

Docs: https://wizelens.com/docs/ai-access/. Privacy: https://wizelens.com/privacy/.
