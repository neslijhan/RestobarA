import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? files(join(dir, e.name))
      : e.name.endsWith(".ts")
        ? [join(dir, e.name)]
        : [],
  );
}
const violations = [];
for (const file of files("src/app")) {
  const source = readFileSync(file, "utf8");
  const imports = [
    ...source.matchAll(/(?:from\s*|import\s*\()\s*['"]([^'"]+)/g),
  ].map((m) => m[1]);
  for (const imp of imports) {
    if (file.includes("/features/") && imp.includes("mocks"))
      violations.push(`${file}: UI imports mock ${imp}`);
    if (file.includes("/components/") && /services|session/.test(imp))
      violations.push(`${file}: presentational component imports service`);
    if (file.includes("/shared/") && /features|mocks/.test(imp))
      violations.push(`${file}: shared imports domain`);
    if (file.includes("/core/") && /features|mocks|shared/.test(imp))
      violations.push(`${file}: core imports higher layer`);
  }
}
if (violations.length) {
  console.error(violations.join("\n"));
  process.exit(1);
}
console.log("Architecture boundaries: OK");
