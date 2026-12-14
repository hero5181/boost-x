// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261213-2000). The entry itself is the four X posts named
// in POSTS.json; the house reads that file from the repository and reads the
// posts' reposts, quotes and likes from X. This program only has to run
// cleanly twice and produce identical output, so it validates the shape of
// POSTS.json and copies it byte for byte into the output directory.
// Node 22, standard library only, no network, deterministic.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POSTS.json');
const raw = readFileSync(sourcePath, 'utf8');
const parsed: unknown = JSON.parse(raw);

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('expected an object like {"posts": [...]}');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array of X post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected 1 to 4 posts, found ${posts.length}`);
}

const addressPattern = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const seenIds = new Set<string>();
const handles = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string' || !addressPattern.test(post)) {
    fail(`not a canonical X post address: ${String(post)}`);
  }
  // The house reads a post named twice as one, and refuses posts spread over
  // more than one X account, so catch both here where the fix is obvious.
  const match = post.match(/\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/);
  const handle = (match?.[1] ?? '').toLowerCase();
  const id = match?.[2] ?? post;
  if (seenIds.has(id)) {
    fail(`duplicate post id: ${id}`);
  }
  seenIds.add(id);
  handles.add(handle);
}
if (handles.size !== 1) {
  fail(`posts must all come from one X account, found: ${[...handles].join(', ')}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, 'POSTS.json'));
