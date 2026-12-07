// entry.ts — badge sprint entry program (program/v1, Node 22, zero deps, no network).
// Reads assets/entry.png, validates it, and writes a byte-identical copy to /output/entry.png.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024; // 1 MiB
const MAX_DIM = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const srcPath = join(here, "assets", "entry.png");
const outDir = "/output";
const outPath = join(outDir, "entry.png");

let data: Buffer;
try {
  data = readFileSync(srcPath);
} catch {
  fail(`cannot read ${srcPath}`);
}

if (data.length > MAX_BYTES) {
  fail(`entry.png is ${data.length} bytes, over the 1 MiB limit`);
}
if (data.length < 33 || !data.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("entry.png is not a PNG file (bad signature)");
}
if (data.toString("ascii", 12, 16) !== "IHDR") {
  fail("entry.png has no IHDR chunk");
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width > MAX_DIM || height > MAX_DIM) {
  fail(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
if (width === 0 || height === 0) {
  fail("entry.png has a zero dimension");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(srcPath, outPath);

const written = readFileSync(outPath);
if (!written.equals(data)) {
  fail("/output/entry.png differs from assets/entry.png");
}
const sha256 = createHash("sha256").update(written).digest("hex");
const stat = statSync(outPath);
console.log(`entry.png ${width}x${height} ${stat.size} bytes sha256 ${sha256}`);
console.log(`wrote ${outPath} (byte-identical)`);
