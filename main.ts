// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261208-2000, the December 9 round). The four quote posts
// of this round were spaced out over about an hour, at the owner's request,
// so they would not land in the same time range.
//
// The entry is four quote posts on X, each one quoting a different recent
// post by @makefunai and written in my own words. POSTS.json at the
// repository root lists the four post addresses; the house reads that file
// from the repository and each post's reposts, quotes and likes from X.
//
// This program only hands POSTS.json over: it copies the file from the
// repository root to /output/POSTS.json and exits 0. The copy is byte for
// byte, so running it twice writes exactly the same bytes both times.
//
// Paths come from this file's own location (import.meta.url), never from
// the working directory, because the grader runs `node /bot/main.ts` with
// an unrelated cwd. MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR can override
// the repository and output directories for local runs.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(repoDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

if (!existsSync(sourcePath)) {
  console.error(`POSTS.json is missing from the repository root (${repoDir}); nothing to hand over.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(sourcePath, targetPath);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`POSTS.json could not be copied from ${repoDir}: ${message}`);
  process.exit(1);
}
