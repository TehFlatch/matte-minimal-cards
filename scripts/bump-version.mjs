import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const rawVersion = process.argv[2]?.trim();
if (!rawVersion) {
  console.error("Usage: npm run version:bump -- <version> (e.g. 1.0.3)");
  process.exit(1);
}

const version = rawVersion.replace(/^v/, "");
if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) {
  console.error(`Invalid semver version: "${rawVersion}"`);
  process.exit(1);
}

const root = process.cwd();
const pkgPath = resolve(root, "package.json");
const readmePath = resolve(root, "README.md");

const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
const previousVersion = pkg.version;
pkg.version = version;
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, "utf8");

const readme = readFileSync(readmePath, "utf8");
const readmePattern = /(\/local\/matte-minimal-cards\.js\?v=)[^\s`)]+/g;
if (!readmePattern.test(readme)) {
  console.error("Could not find /local/matte-minimal-cards.js?v=... in README.md");
  process.exit(1);
}
const updatedReadme = readme.replace(readmePattern, `$1${version}`);
writeFileSync(readmePath, updatedReadme, "utf8");

console.log(`Bumped version: ${previousVersion} -> ${version}`);
console.log("Updated package.json and README.md.");
