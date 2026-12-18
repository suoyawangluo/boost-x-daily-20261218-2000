// Entry program for boost-x-daily-20261218-2000.
// The entry itself is four public X posts quoting four different
// @makefunai pool posts; this program carries the repository's
// POSTS.json list into the output directory, unchanged.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const listPath = join(repoDir, "POSTS.json");
const listText = readFileSync(listPath, "utf8");
const list: unknown = JSON.parse(listText);

if (typeof list !== "object" || list === null) {
  throw new Error("POSTS.json must contain a JSON object");
}
const posts = (list as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list between one and four posts");
}
for (const item of posts) {
  if (typeof item !== "string" || !item.startsWith("https://x.com/")) {
    throw new Error(`unexpected post address: ${String(item)}`);
  }
}

mkdirSync(outDir, { recursive: true });
const delivered = join(outDir, "POSTS.json");
copyFileSync(listPath, delivered);
if (readFileSync(delivered, "utf8") !== listText) {
  throw new Error("the delivered POSTS.json differs from the repository copy");
}
console.log(`listed ${posts.length} post(s) for the December 18 round`);
