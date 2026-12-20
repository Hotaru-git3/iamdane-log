// Preview images are stored as .webp.b64 text because the repo is
// edited through tools that only write UTF-8. Decode them back to
// real .webp files before deploy; Netlify runs this in its build.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

for (const name of readdirSync("public")) {
  if (!name.endsWith(".webp.b64")) continue;
  const data = Buffer.from(readFileSync(`public/${name}`, "utf8"), "base64");
  writeFileSync(`public/${name.slice(0, -4)}`, data);
  console.log(`decoded public/${name} -> ${data.length} bytes`);
}
