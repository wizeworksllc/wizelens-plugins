// Fails when a package is out of date with wizelens.json, or breaks a store's published limit (docs/AI-STORES-PLAN.md
// in wizeworksllc/wizelens has the sources, read 2026-12-03).
import { existsSync, readFileSync, statSync } from "node:fs";
import { OPENAI_TEST_CASES } from "./openai.mjs";
import { allPackages } from "./packages.mjs";
import { read, source } from "./util.mjs";

const w = source();
const errors = [];
const must = (ok, message) => void (ok || errors.push(message));
const max = (label, text, limit) => must(text.length <= limit, `${label}: ${text.length} characters, the limit is ${limit}`);
const words = (s) => s.trim().split(/\s+/).length;
const pngSize = (path) => { const b = readFileSync(new URL(`../${path}`, import.meta.url)); return [b.readUInt32BE(16), b.readUInt32BE(20), b.length]; };

// Every generated file matches what the source builds.
for (const [path, content] of Object.entries(allPackages())) must(existsSync(new URL(`../${path}`, import.meta.url)) && read(path) === content, `${path} is out of date: run npm run build`);

// Names.
must(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(w.name) && w.name.length <= 64, "name: lowercase letters, digits, single hyphens, ≤ 64 (Claude, OpenAI, Cursor)");
must(/^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/.test(w.registryName), "registryName: the MCP Registry's name pattern");
must(!/\bmcp\b|plugin/i.test(w.displayName), "displayName: OpenAI refuses the brand with \"MCP\" or \"Plugin\" added");
for (const t of w.tools) max(`tool ${t}`, t, 64);

// Text limits.
max("short (MCP Registry description)", w.short, 100);
max("displayName (OpenAI)", w.displayName, 30);
max("tagline (OpenAI subtitle)", w.tagline, 30);
max("oneLiner (Claude)", w.oneLiner, 200);
max("claudePluginDescription", w.claudePluginDescription, 200);
max("description (Claude)", w.description.join("\n\n"), 2000);
must(words(w.googleDescription) < 30 && (w.googleDescription.match(/[.!?](\s|$)/g) ?? []).length === 1, "googleDescription: one sentence under 30 words (Google)");
must(w.capabilities.length >= 3, "capabilities: at least 3 (Google)");
must(w.googlePrompts.length >= 3 && w.googlePrompts.filter((p) => p.startsWith(`@${w.displayName}`)).length >= 2, "googlePrompts: ≥ 3, ≥ 2 start with @WizeLens (Google)");
must(w.googlePrompts.some((p) => !p.startsWith("@") && p.includes(w.displayName)), "googlePrompts: ≥ 1 names WizeLens mid-sentence (Google)");
must(w.prompts.length >= 3 && w.prompts.length <= 3, "prompts: exactly 3 (Antigravity allows at most 3; Microsoft needs at least 3)");
must(w.keywords.length <= 25, "keywords: at most 25 (OpenAI)");
must(OPENAI_TEST_CASES.positive.length === 5 && OPENAI_TEST_CASES.negative.length === 3, "OpenAI: exactly 5 positive and 3 negative test cases");
for (const t of OPENAI_TEST_CASES.positive) for (const tool of t.tools_triggered.split(", ")) must(w.tools.includes(tool), `OpenAI test case names an unknown tool: ${tool}`);
must(Object.values(w.urls).every((u) => u.startsWith("https://")), "urls: every one HTTPS (OpenAI, Claude)");
must(w.mcpUrl.startsWith("https://"), "mcpUrl: HTTPS");

// Claude's plugin check: a README of 40+ words outside code blocks, and a license.
const readme = read(`plugins/${w.name}/README.md`).replace(/```[\s\S]*?```/g, "");
must(words(readme) >= 40, "Claude plugin README: at least 40 words");
must(!!w.license, "license: set (Claude plugin check)");

// Images.
const [lw, lh, lbytes] = pngSize("assets/logo.png");
must(lw === 512 && lh === 512 && lbytes <= 1024 * 1024, "assets/logo.png: 512×512 and ≤ 1 MB (Google, Claude)");
const [cw, ch] = pngSize("assets/logo-400.png");
must(cw === 400 && ch === 400, "assets/logo-400.png: 400×400 (Cline)");
const [iw, ih] = pngSize("assets/composer-icon.png");
must(iw === ih && iw >= 48, "assets/composer-icon.png: square, at least 48 (OpenAI)");

// The ChatGPT upload, when built.
const zipUrl = new URL("../dist/wizelens-openai.zip", import.meta.url);
if (existsSync(zipUrl)) must(statSync(zipUrl).size < 5 * 1024 * 1024, "dist/wizelens-openai.zip: keep it small");

if (errors.length) {
  for (const e of errors) console.error(`✗ ${e}`);
  process.exit(1);
}
console.log("check: every package is up to date and inside every store's limits");
