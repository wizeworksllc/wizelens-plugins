# Installing WizeLens in Cline

WizeLens is a remote MCP server. Nothing to download or build.

1. Add this to `cline_mcp_settings.json`:

```json
{
  "mcpServers": {
    "wizelens": {
      "type": "streamableHttp",
      "url": "https://mcp.wizelens.com"
    }
  }
}
```

2. Cline opens the WizeLens sign-in in the browser. Sign in, pick the organization and the projects, and click **Allow**.

No API key is needed. For a script or CI with no person to sign in, make a read key in WizeLens under **Connect → AI read keys** and add `"headers": { "Authorization": "Bearer wl_rk_..." }` to the entry.
