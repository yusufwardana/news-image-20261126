// mend-style copy program for the news-image-20261126 entry.
// It writes the entry image (stored in this repository as entry.jpg)
// to <output>/entry.png. The output folder is created if missing and
// is never deleted. Standard library only, no network.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`error: missing ${source}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
const bytes = statSync(target).size;
console.log(`ok: wrote ${target} (${bytes} bytes)`);
