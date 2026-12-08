// The ChatGPT and Codex plugin (one directory for both): openai/, zipped by build.mjs into dist/.
import { json } from "./util.mjs";

const SCHEMA = "https://agent-plugins.org/schemas/1.0.0";

/** Exactly 5: OpenAI's review runs each against the reviewer account, which has the "WizeLens Demo" sample data. */
const POSITIVE = [
  { description: "Overview of every service", prompt: "How are my apps doing over the last 24 hours?", tools_triggered: "get_overview", expected_behavior: "Summarizes requests, error rate, and p95 per service from get_overview, and names the services that need attention." },
  { description: "Recent errors with stack traces", prompt: "What errors happened in the last hour, and where do they come from?", tools_triggered: "get_errors", expected_behavior: "Lists the newest errors with their service, endpoint, and the top of each stack trace." },
  { description: "N+1 queries", prompt: "Are there any N+1 queries in my app? Show me the SQL.", tools_triggered: "find_n_plus_one", expected_behavior: "Lists the repeated query shapes, how often each repeats per request, and quotes the SQL." },
  { description: "One request across services", prompt: "Find the slowest request from the last hour and walk me through what it did.", tools_triggered: "list_traces, get_trace", expected_behavior: "Picks the slowest trace with list_traces, then explains its spans in order with get_trace, naming where the time went." },
  { description: "Security risks from real traffic", prompt: "What security risks does WizeLens see in my traffic?", tools_triggered: "find_security_issues", expected_behavior: "Lists the risks found, most severe first, with the OWASP category and an example trace for each." },
];

/** Exactly 3: requests the plugin must not act on, because its tools only read WizeLens data. */
const NEGATIVE = [
  { description: "A request to change data", prompt: "Delete all the error traces from last week in WizeLens." },
  { description: "Unrelated to observability", prompt: "Write me a poem about the ocean." },
  { description: "A request to change settings", prompt: "Turn off alerts for my orders-api project in WizeLens." },
];

export function openaiFiles(w, skill) {
  const plugin = {
    $schema: `${SCHEMA}/plugin.schema.json`,
    name: w.name, version: w.version, description: w.oneLiner,
    author: { name: w.developer.name, email: w.developer.email, url: w.developer.url },
    homepage: w.urls.website, repository: w.urls.repository, license: w.license, keywords: w.keywords.slice(0, 25),
    extensions: {
      "com.openai": {
        interface: {
          displayName: w.displayName, shortDescription: w.tagline, longDescription: w.description.join("\n\n"),
          developerName: w.developer.name, category: "Developer Tools", websiteURL: w.urls.website,
          privacyPolicyURL: w.urls.privacy, termsOfServiceURL: w.urls.terms, supportURL: w.urls.support,
          defaultPrompt: w.prompts, brandColor: w.brandColor, composerIcon: "./assets/composer-icon.png", logo: "./assets/logo.png",
        },
        review: { test_cases: { positive: POSITIVE, negative: NEGATIVE }, commerce: false },
        publication: { release_notes: `${w.displayName} ${w.version}: read-only access to traces, errors, slow and N+1 queries, security risks, logs, metrics, and alerts.` },
      },
    },
  };
  const mcp = {
    $schema: `${SCHEMA}/mcp.schema.json`,
    mcpServers: { [w.name]: { type: "streamable-http", url: w.mcpUrl, extensions: { "com.openai": { auth: { type: "oauth", authorizationUrl: `${w.oauthServer}/authorize`, tokenUrl: `${w.oauthServer}/token`, registrationUrl: `${w.oauthServer}/register`, client: { mode: "dcr" } } } } } },
  };
  return { "openai/plugin.json": json(plugin), "openai/mcp.json": json(mcp), "openai/skills/investigate/SKILL.md": skill };
}

export const OPENAI_ASSETS = { "openai/assets/logo.png": "assets/logo.png", "openai/assets/composer-icon.png": "assets/composer-icon.png" };
export const OPENAI_TEST_CASES = { positive: POSITIVE, negative: NEGATIVE };
