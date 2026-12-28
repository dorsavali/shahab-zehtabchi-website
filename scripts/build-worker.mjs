import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, relative, sep } from "node:path";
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
const payloadHashModule = fileURLToPath(new URL(
  "./auth/strategies/local/generatePasswordSaltHash.js",
  import.meta.resolve("payload"),
));
const hashShim = fileURLToPath(new URL("./worker-password-hash.mjs", import.meta.url));
const shimImport = relative(dirname(payloadHashModule), hashShim).split(sep).join("/");
const original = readFileSync(payloadHashModule, "utf8");
const helper = /export function pbkdf2Promisified\(\{ iterations, keyLength, password, salt \}\)\s*\{\r?\n[^\n]+crypto\.pbkdf2[^\n]+\r?\n\}/;

if (!helper.test(original)) {
  throw new Error("Payload’s password hash helper changed. Review the Worker compatibility shim before building.");
}

// Scope the fallback to Payload's password helper and leave local Node builds untouched.
const patched = `import { derivePasswordHash } from ${JSON.stringify(shimImport)};\n` +
  original.replace(helper, "export const pbkdf2Promisified = derivePasswordHash;");

try {
  writeFileSync(payloadHashModule, patched);
  const result = spawnSync(process.execPath, [cli, "build", ...process.argv.slice(2)], {
    cwd: root,
    env: { ...process.env, PAYLOAD_DATABASE: "d1" },
    stdio: "inherit",
  });
  if (result.error) console.error(result.error.message);
  process.exitCode = result.status ?? 1;
} finally {
  writeFileSync(payloadHashModule, original);
}
