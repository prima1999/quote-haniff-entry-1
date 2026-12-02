// This small program is the runnable part of the submission.
// It places the recorded post link where the checker expects it.
// Only built-in Node modules are used, with no downloads at all.
// Copying the bytes unchanged keeps every run perfectly repeatable.

import { chmodSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(repoDir, "POST.json");
const outputDir = "/output";
const targetFile = join(outputDir, "POST.json");

// Load the source bytes first, before altering anything at the target.
const payload = readFileSync(sourceFile);

// Make sure the destination folder exists, creating it when missing.
mkdirSync(outputDir, { recursive: true });

// Remove leftover entries inside the folder, preserving the folder itself.
for (const entryName of readdirSync(outputDir)) {
  rmSync(join(outputDir, entryName), { recursive: true, force: true });
}

// Emit the untouched source bytes, then set a predictable permission mode.
writeFileSync(targetFile, payload, { mode: 0o644 });
chmodSync(targetFile, 0o644);
