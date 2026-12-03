// The words to paste into each store's form, built from wizelens.json so every listing says the same thing.
import { OPENAI_TEST_CASES } from "./openai.mjs";

const field = (name, value, limit) => `**${name}**${limit ? ` (≤ ${limit})` : ""}\n\n${Array.isArray(value) ? value.map((v) => `- ${v}`).join("\n") : value}\n`;
const page = (title, where, fields) => `# ${title}\n\nWhere: ${where}\n\n${fields.join("\n")}`;
const long = (w) => w.description.join("\n\n");

function claude(w) {
  return page("Claude: MCP connector", "claude.ai/directory/manage → Submit new → MCP connector (an Owner on a paid plan)", [
    field("Server URL", w.mcpUrl), field("Name", w.displayName, 100), field("One-liner", w.oneLiner, 200), field("Description", long(w), 2000),
    field("Categories", ["Developer tools", "Monitoring"]), field("Docs URL", w.urls.docs), field("Privacy URL", w.urls.privacy),
    field("Support contact", w.developer.email), field("Icon", "assets/logo.png (512×512)"), field("Slug (permanent)", w.name),
    field("Use cases", w.useCases.map((u) => `${u.title}: "${u.prompt}"`)),
    field("Authentication", "OAuth 2.1: dynamic client registration and Client ID Metadata Documents, PKCE S256, scopes wizelens:read offline_access"),
    field("Data handling", "Read-only. Returns the person's own telemetry for the organization and projects they picked. Secrets are redacted before storage. Every call is audited."),
  ]) + `\nThen Submit new → Plugin bundle: this repository, folder \`plugins/${w.name}\`. Pair the two listings.\n`;
}

function chatgpt(w) {
  const pos = OPENAI_TEST_CASES.positive.map((t, i) => `${i + 1}. ${t.prompt} → ${t.tools_triggered.join(", ")}: ${t.expected_behavior}`);
  const neg = OPENAI_TEST_CASES.negative.map((t, i) => `${i + 1}. ${t.prompt} (${t.description})`);
  return page("ChatGPT and Codex: plugin", "platform.openai.com/plugins → Upload new or existing plugin → With MCP (an org owner, org verified)", [
    field("ZIP", "dist/wizelens-openai.zip (npm run build)"), field("Display name", w.displayName, 30), field("Subtitle", w.tagline, 30),
    field("Description", long(w), 4000), field("Website / support / privacy / terms", [w.urls.website, w.urls.support, w.urls.privacy, w.urls.terms]),
    field("Positive test cases (exactly 5)", pos), field("Negative test cases (exactly 3)", neg),
    field("Reviewer account", "reviewer@wizelens.com, password in the portal's Review details only. Organization \"WizeLens Demo\" with sample data. No two-step sign-in."),
    field("Domain proof", `Put the portal's token in WIZELENS_CLOUD_STORE_PROOFS as "openai-apps-challenge"; it is served at ${w.mcpUrl}/.well-known/openai-apps-challenge`),
    field("Countries", "All available"), field("Demo video", "A screen recording of the 5 positive cases against the reviewer account"),
  ]);
}

function google(w) {
  return page("Gemini app and Search: Google Connected Apps", "connected.google.com/console/help/?apply, then Connected Console → Create app → MCP server", [
    field("Endpoint", w.mcpUrl), field("Description (one sentence, < 30 words)", w.googleDescription), field("Capabilities (≥ 3)", w.capabilities),
    field("Example prompts (≥ 3; ≥ 2 start with @WizeLens; ≥ 1 names it mid-sentence)", w.googlePrompts), field("Icon", "assets/logo.png (512×512, < 1 MB)"),
    field("Privacy / terms", [w.urls.privacy, w.urls.terms]), field("Auth", "User-delegated, dynamic client registration (or CIMD)"),
    field("Category (cannot change later)", "Developer tools"),
    field("Domain proof", `The console's file goes in WIZELENS_CLOUD_STORE_PROOFS as "google-connected-apps"; served at ${w.mcpUrl}/.well-known/google-connected-apps`),
    field("Test credentials", "reviewer@wizelens.com, no two-step sign-in, given to the Google representative"),
  ]);
}

function smaller(w) {
  const line = `- [${w.displayName}](${w.urls.website}) - \`${w.mcpUrl}\` 🔐 - ${w.short}`;
  return page("Smaller directories", "each section names its own place", [
    field("Cursor (Grok Build)", `cursor.com/marketplace/publish → this repository. cursor.directory/plugins/new → paste ${w.urls.repository}`),
    field("Antigravity", "agy plugin validate --strict . (zero errors), then the partner intake form https://forms.gle/2EX5RFYPoJe1UgxR9"),
    field("Kiro", `kiro.dev/registry/submit/?type=mcp. Use case: "Read app traces". Repo: ${w.urls.repository}. Logo: assets/logo.svg`),
    field("Cline", `Issue on cline/mcp-marketplace (MCP server submission): repo ${w.urls.repository}, logo assets/logo-400.png, installs from llms-install.md`),
    field("Goose", "Pull request to aaif-goose/goose adding goose/entry.json to documentation/static/servers.json"),
    field("awesome-remote-mcp-servers (📊 Monitoring)", line),
    field("mcp.so / MCP Market", `Remote server, ${w.mcpUrl}, free listing (reviewed)`),
    field("Glama", `Picks the registry entry up within an hour. Claim with WIZELENS_CLOUD_STORE_PROOFS "glama.json"; add an OAuth test profile.`),
    field("GitHub MCP registry", `Email partnerships@github.com: "${w.registryName} is in the official MCP Registry; please include it at github.com/mcp."`),
  ]);
}

export function listingFiles(w) {
  return { "listings/claude.md": claude(w), "listings/chatgpt.md": chatgpt(w), "listings/google.md": google(w), "listings/others.md": smaller(w) };
}
