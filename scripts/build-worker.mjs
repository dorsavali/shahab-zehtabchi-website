import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const dotenvFiles = readdirSync(root).filter((name) =>
  /^\.env(?:$|\.local$|\.(?:production|development|test)(?:\.local)?$)/.test(name),
);

if (dotenvFiles.length) {
  console.error(`Build the Worker from a clean checkout without local dotenv files: ${dotenvFiles.join(", ")}`);
  process.exit(1);
}

const cli = fileURLToPath(new URL("node_modules/@opennextjs/cloudflare/dist/cli/index.js", root));
const result = spawnSync(process.execPath, [cli, "build", ...process.argv.slice(2)], {
  cwd: root,
  env: { ...process.env, PAYLOAD_DATABASE: "d1" },
  stdio: "inherit",
});

if (result.error) {
  console.error(result.error.message);
}

process.exitCode = result.status ?? 1;
