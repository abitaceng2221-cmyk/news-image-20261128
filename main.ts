// Entry program for the make.fun bounty "Sum up 28 November's world
// news in one image". The finished front page lives in entry.png next
// to this file; this program simply hands it to the grader's output
// folder, unchanged, after a quick sanity check on its PNG header.
import { copyFileSync, existsSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.png");
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(picture)) {
  throw new Error("entry.png is missing next to main.ts");
}

const bytes = readFileSync(picture);
const pngMark = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < pngMark.length; i++) {
  if (bytes[i] !== pngMark[i]) {
    throw new Error("entry.png does not start with a PNG signature");
  }
}

mkdirSync(target, { recursive: true });
copyFileSync(picture, join(target, "entry.png"));

// Read the copy back and confirm it matches the source byte for byte,
// so a silent short write cannot slip through unnoticed.
const written = readFileSync(join(target, "entry.png"));
if (written.length !== bytes.length || !written.equals(bytes)) {
  throw new Error("the copied entry.png does not match the source");
}
console.log(`main.ts: copied entry.png (${bytes.length} bytes) to ${target}`);
