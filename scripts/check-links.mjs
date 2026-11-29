// Verify that every root-relative href/src in the static build resolves to a file in dist/.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("../dist", import.meta.url).pathname;
if (!existsSync(root)) {
  console.error("dist/ is missing; run the build first.");
  process.exit(2);
}

function* htmlFiles(directory) {
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith(".html")) yield path;
  }
}

function resolves(target) {
  const path = join(root, decodeURIComponent(target.split(/[?#]/)[0]));
  return existsSync(path) && (statSync(path).isFile() || existsSync(join(path, "index.html")));
}

const broken = [];
let checked = 0;
for (const file of htmlFiles(root)) {
  const html = readFileSync(file, "utf8");
  for (const [, target] of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    checked++;
    if (!resolves(target)) broken.push(`${relative(root, file)}: ${target}`);
  }
}

if (broken.length) {
  console.error(`Broken internal links:\n  ${broken.join("\n  ")}`);
  process.exit(1);
}
console.log(`Internal links OK (${checked} checked).`);
