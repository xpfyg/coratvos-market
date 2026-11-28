import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registryPath = path.join(root, "registry.json");

const data = JSON.parse(fs.readFileSync(registryPath, "utf8"));
if (data.schema !== "coraos.market.v1") {
  throw new Error(`Invalid schema: ${data.schema}`);
}
if (!data.id || !data.name || !Array.isArray(data.apps) || data.apps.length === 0) {
  throw new Error("Missing id, name, or apps[]");
}

const seenIds = new Set();
for (const app of data.apps) {
  if (!/^[a-z0-9][a-z0-9-]{0,62}$/.test(app.id)) {
    throw new Error(`Invalid app.id: ${app.id}`);
  }
  if (seenIds.has(app.id)) {
    throw new Error(`Duplicate app.id: ${app.id}`);
  }
  seenIds.add(app.id);
  if (!["cora-react", "web-channel", "web-app"].includes(app.runtime)) {
    throw new Error(`Invalid runtime for ${app.id}: ${app.runtime}`);
  }
  if (!app.gitUrl || !app.gitUrl.startsWith("https://")) {
    throw new Error(`Invalid gitUrl for ${app.id}: ${app.gitUrl}`);
  }
  if (!app.version) {
    throw new Error(`Missing version for ${app.id}`);
  }
}

console.log(`Validated ${data.apps.length} apps in ${data.id} (${data.schema}).`);
