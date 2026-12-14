// Every store's package, built from wizelens.json. Returns { path: content }; build.mjs writes them.
import { listingFiles } from "./listings.mjs";
import { openaiFiles } from "./openai.mjs";
import { json, read, source } from "./util.mjs";

const skillBody = (skill) => skill.replace(/^---[\s\S]*?---\n+/, "");

function cursor(w) {
  return {
    ".cursor-plugin/plugin.json": json({
      name: w.name, displayName: w.displayName, description: w.short, version: w.version,
      author: { name: w.developer.name, email: w.developer.email }, homepage: w.urls.website,
      repository: w.urls.repository, license: w.license, keywords: w.keywords, logo: "assets/logo.svg",
    }),
    "mcp.json": json({ mcpServers: { [w.name]: { url: w.mcpUrl } } }),
  };
}

function antigravity(w) {
  return {
    ".antigravity-plugin/plugin.json": json({
      name: w.name, displayName: w.displayName, description: w.short, version: w.version, logo: "assets/logo.png",
      author: { name: w.developer.name, email: w.developer.email }, suggestedPrompts: w.prompts.slice(0, 3),
      homepage: w.urls.website, license: w.license, keywords: w.keywords, repository: w.urls.repository,
    }),
    "mcp_config.json": json({ mcpServers: { [w.name]: { serverUrl: w.mcpUrl } } }),
  };
}

function gemini(w, skill) {
  return {
    "gemini-extension.json": json({ name: w.name, version: w.version, description: w.short, mcpServers: { [w.name]: { httpUrl: w.mcpUrl } }, contextFileName: "GEMINI.md" }),
    "GEMINI.md": skillBody(skill),
  };
}

/** Claude's directory reads .claude-plugin/icon.png (512 to 2048 px) once, on the first save. */
export const CLAUDE_ASSETS = { "plugins/wizelens/.claude-plugin/icon.png": "assets/logo.png" };

function claude(w, skill) {
  // The directory refuses any README text change (it has install commands), so keep its words fixed.
  const readme = [...w.description.slice(0, -1), `${w.description.at(-1)} ${w.claudeReadmeNote}`];
  const author = { name: w.developer.name, email: w.developer.email, url: w.developer.url };
  const meta = { version: w.version, author, homepage: w.urls.website, repository: w.urls.repository, license: w.license, keywords: w.keywords };
  return {
    ".claude-plugin/marketplace.json": json({
      name: w.name, owner: { name: w.developer.name, email: w.developer.email },
      metadata: { description: `${w.displayName} for Claude Code: ${w.short}`, version: w.version },
      plugins: [{ name: w.name, source: `./plugins/${w.name}`, description: w.claudePluginDescription, category: "monitoring", ...meta }],
    }),
    [`plugins/${w.name}/.claude-plugin/plugin.json`]: json({
      name: w.name, displayName: w.displayName, description: w.claudePluginDescription, ...meta, privacyPolicyUrl: w.urls.privacy,
      termsOfServiceUrl: w.urls.terms, supportUrl: w.urls.support, documentationUrl: w.urls.docs,
    }),
    [`plugins/${w.name}/.mcp.json`]: json({ mcpServers: { [w.name]: { type: "http", url: w.mcpUrl } } }),
    [`plugins/${w.name}/skills/investigate/SKILL.md`]: skill,
    [`plugins/${w.name}/README.md`]: `# ${w.displayName} for Claude Code\n\n${readme.join("\n\n")}\n\n` +
      `## Install\n\n\`\`\`\n/plugin install ${w.name} --marketplace ${w.urls.repository.replace("https://github.com/", "")}\n\`\`\`\n\n` +
      `## What you get\n\n- The ${w.displayName} MCP server at \`${w.mcpUrl}\`. Run \`/mcp\` and choose **${w.name}** to sign in.\n` +
      `- The \`investigate\` skill: how to go from "what broke?" to the request and the line of SQL behind it.\n\n` +
      `Docs: ${w.urls.docs}. Privacy: ${w.urls.privacy}.\n`,
  };
}

function registry(w) {
  return {
    "registry/server.json": json({
      $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
      name: w.registryName, title: w.displayName, description: w.short, version: w.version, websiteUrl: w.urls.docs,
      repository: { url: w.urls.repository, source: "github" },
      icons: [{ src: w.urls.icon, mimeType: "image/png", sizes: ["512x512"] }],
      remotes: [{ type: "streamable-http", url: w.mcpUrl }],
    }),
  };
}

function goose(w) {
  return {
    "goose/entry.json": json({
      id: w.name, name: w.displayName, description: w.short, type: "streamable-http", url: w.mcpUrl, link: w.urls.repository,
      installation_notes: `Streamable HTTP extension with OAuth browser authentication to your ${w.displayName} account.`,
      is_builtin: false, endorsed: false, environmentVariables: [],
    }),
  };
}

function cline(w) {
  return {
    "llms-install.md": `# Installing ${w.displayName} in Cline\n\n${w.displayName} is a remote MCP server. Nothing to download or build.\n\n` +
      `1. Add this to \`cline_mcp_settings.json\`:\n\n\`\`\`json\n${JSON.stringify({ mcpServers: { [w.name]: { type: "streamableHttp", url: w.mcpUrl } } }, null, 2)}\n\`\`\`\n\n` +
      `2. Cline opens the ${w.displayName} sign-in in the browser. Sign in, pick the organization and the projects, and click **Allow**.\n\n` +
      `No API key is needed. For a script or CI with no person to sign in, make a read key in ${w.displayName} under **Connect → AI read keys** ` +
      `and add \`"headers": { "Authorization": "Bearer wl_rk_..." }\` to the entry.\n`,
  };
}

export function allPackages() {
  const w = source();
  const skill = read("skills/investigate/SKILL.md");
  return { ...cursor(w), ...antigravity(w), ...gemini(w, skill), ...claude(w, skill), ...registry(w), ...goose(w), ...cline(w), ...openaiFiles(w, skill), ...listingFiles(w) };
}
