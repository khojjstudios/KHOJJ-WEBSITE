import { cp, readdir, rm, mkdir, stat } from "node:fs/promises";
import { join, relative } from "node:path";

const source = "out";
const destination = "dist";
const archived = new Set([
  "videos/broke-meals/at-the-table.mp4",
  "videos/broke-meals/dessert.mp4",
  "videos/broke-meals/postcards.mp4",
]);
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(source, destination, {
  recursive: true,
  filter: (path) => {
    const local = relative(source, path).replaceAll("\\", "/");
    const brandPreview = local.startsWith("brand/") && local !== "brand/logo" && !local.startsWith("brand/logo/");
    return !brandPreview && !local.startsWith("colour-study") && !archived.has(local);
  },
});
// The eye masks and social image are live website assets, not brand previews.
for (const required of ["brand/logo/khojj-eye-current.svg", "brand/logo/khojj-lockup-horizontal-ink.png"]) {
  await stat(join(destination, required));
}
let count = 0;
let bytes = 0;
async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) await inspect(file);
    else {
      const { size } = await stat(file);
      if (size > 25 * 1024 * 1024) throw new Error(`Website asset exceeds 25 MiB: ${file}`);
      count++;
      bytes += size;
    }
  }
}
await inspect(destination);
console.log(`Website package: ${count} files, ${(bytes / 1024 / 1024).toFixed(1)} MiB`);
