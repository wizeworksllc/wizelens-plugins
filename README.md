# WizeLens for every AI tool

[WizeLens](https://wizelens.com) records what every request in your apps did, from the browser click down to the SQL,
across every service, and finds the N+1 queries, slow queries, errors, and security risks for you. This repository
connects your AI to it: read-only, only the projects you pick, every call in your audit log.

The server is `https://mcp.wizelens.com`. Each tool below signs you in with your WizeLens account (OAuth), and you pick
the organization and the projects it may read. [How it works and what it can see](https://wizelens.com/docs/ai-access/).

## Install

| Tool | How |
|---|---|
| Claude | Settings → Connectors → Add custom connector → `https://mcp.wizelens.com` |
| Claude Code | `/plugin install wizelens --marketplace wizeworksllc/wizelens-plugins` |
| ChatGPT | On the web: Plugins → + → Add custom MCP server → `https://mcp.wizelens.com` |
| Codex | `codex mcp add wizelens --url https://mcp.wizelens.com`, then `codex mcp login wizelens` |
| VS Code and GitHub Copilot | [Add to VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522wizelens%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fmcp.wizelens.com%2522%257D) |
| Cursor | [Add to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=wizelens&config=eyJ1cmwiOiJodHRwczovL21jcC53aXplbGVucy5jb20ifQ%3D%3D), or install this repository as a plugin |
| Antigravity | `agy plugin install https://github.com/wizeworksllc/wizelens-plugins` |
| Gemini CLI | `gemini extensions install https://github.com/wizeworksllc/wizelens-plugins` |
| Kiro | [Add to Kiro](https://kiro.dev/launch/mcp/add?name=WizeLens&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.wizelens.com%22%7D) |
| Cline | See [llms-install.md](llms-install.md) |
| Anything else | Add `https://mcp.wizelens.com` as a remote (streamable HTTP) MCP server |

For a script or CI with no person to sign in, make a read key under **Connect → AI read keys** and send it as
`Authorization: Bearer wl_rk_...`.

## What your AI can ask

"What broke in the last hour?" "Which endpoints got slower today, and why?" "Find the N+1 queries in orders-api." It
gets 18 read-only tools: an overview of every service, problems with a suspected cause, traffic over time, the busiest
and slowest endpoints, traces across services, errors with stack traces, slow and N+1 queries, security risks, search,
logs, metrics, and alerts. The plugins also bring the `investigate` skill, which teaches the AI to go from "what broke?"
to the request and the line of SQL behind it.

## What is in here

Every package is built from one file, [`wizelens.json`](wizelens.json), so the stores never disagree.

| Path | For |
|---|---|
| `.claude-plugin/`, `plugins/wizelens/` | Claude Code plugin marketplace and plugin |
| `.cursor-plugin/`, `mcp.json`, `skills/` | Cursor (Grok Build) plugin |
| `.antigravity-plugin/`, `mcp_config.json`, `skills/` | Antigravity plugin |
| `gemini-extension.json`, `GEMINI.md` | Gemini CLI extension |
| `openai/` | ChatGPT and Codex plugin (zipped to `dist/` by the build) |
| `registry/server.json` | The official MCP Registry, as `com.wizelens/mcp` |
| `goose/`, `llms-install.md` | Goose and Cline |
| `listings/` | The words for each store's form |

```bash
npm run build   # write every package from wizelens.json, and dist/wizelens-openai.zip
npm run check   # fail on anything out of date or over a store's limit
```

## Privacy and support

[Privacy policy](https://wizelens.com/privacy/) · [Terms](https://wizelens.com/terms/) ·
[Issues](https://github.com/wizeworksllc/wizelens/issues) · hello@wizelens.com

MIT licensed. WizeLens is made by WizeWorks LLC.
