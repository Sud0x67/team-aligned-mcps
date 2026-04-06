import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const rootDir = resolve(import.meta.dirname, "..");
const serversDir = join(rootDir, "servers");
const catalogPath = join(rootDir, "catalog", "servers.json");

const slugs = readdirSync(serversDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort((left, right) => left.localeCompare(right, "en"));

const servers = slugs.map((slug) => {
  const filePath = join(serversDir, slug, "server.json");
  const payload = JSON.parse(readFileSync(filePath, "utf8"));
  return payload;
});

const catalog = {
  generatedAt: new Date().toISOString(),
  count: servers.length,
  servers,
};

writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");
console.log(`Built MCP catalog with ${servers.length} servers -> ${catalogPath}`);
