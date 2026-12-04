// Writes every package from wizelens.json, and zips the ChatGPT plugin into dist/.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { OPENAI_ASSETS } from "./openai.mjs";
import { allPackages, CLAUDE_ASSETS } from "./packages.mjs";
import { zip } from "./zip.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const write = (path, content) => (mkdirSync(dirname(join(root, path)), { recursive: true }), writeFileSync(join(root, path), content));
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));

const files = allPackages();
for (const [path, content] of Object.entries(files)) write(path, content);
for (const [to, from] of Object.entries({ ...OPENAI_ASSETS, ...CLAUDE_ASSETS })) mkdirSync(dirname(join(root, to)), { recursive: true }), copyFileSync(join(root, from), join(root, to));

const openai = join(root, "openai");
const entries = walk(openai).sort().map((f) => [relative(openai, f).split("\\").join("/"), readFileSync(f)]);
write("dist/wizelens-openai.zip", zip(entries));
console.log(`build: ${Object.keys(files).length} files, dist/wizelens-openai.zip (${entries.length} entries)`);
