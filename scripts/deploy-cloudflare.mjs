import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Publish a version of the existing Worker; leave its domain/DNS triggers alone.
const require = createRequire(import.meta.url);
const packageFile = require.resolve("wrangler/package.json");
const wranglerPackage = JSON.parse(readFileSync(packageFile, "utf8"));
const cli = resolve(dirname(packageFile), wranglerPackage.bin.wrangler);
const config = resolve("wrangler.jsonc");
if (!existsSync("dist/index.html")) {
  throw new Error("Build the website with pnpm build:site before publishing.");
}
const dryRun = process.argv.includes("--dry-run");
const message = "GitHub main website update";
const upload = spawnSync(process.execPath, [cli, "versions", "upload", "--config", config,
  "--keep-vars", "--message", message, ...(dryRun ? ["--dry-run"] : [])], {
  encoding: "utf8", maxBuffer: 16 * 1024 * 1024,
});
process.stdout.write(upload.stdout ?? "");
process.stderr.write(upload.stderr ?? "");
if (upload.error) throw upload.error;
if (upload.status !== 0) process.exit(upload.status ?? 1);
if (dryRun) process.exit(0);
const version = upload.stdout.match(/Worker Version ID:\s*([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i)?.[1];
if (!version) throw new Error("No uploaded version ID found; production was not changed.");
const deploy = spawnSync(process.execPath, [cli, "versions", "deploy", `${version}@100%`,
  "--config", config, "--yes", "--message", message], { stdio: "inherit" });
if (deploy.error) throw deploy.error;
process.exit(deploy.status ?? 1);
