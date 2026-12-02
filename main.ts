// Entry program for the make.fun boost bounty boost-x-daily-20261201-0600.
//
// The entry itself is the four X posts listed in POSTS.json at the repo root:
// each one quotes a different recent @makefunai post. This program's only job
// is to hand that list to the grader: it reads POSTS.json from the bot
// directory and writes it into the output directory, then exits 0.
//
// Outside the grader's container the two directories come from the
// environment:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

// X share links arrive with tracking suffixes (?a=...&s=20). Parse each
// address properly and hand in the canonical form, so the list the house
// reads is exactly https://x.com/<handle>/status/<id> for every post.
function canonicalPostAddress(value: unknown): string {
  if (typeof value !== 'string') fail(`post address is not a string: ${String(value)}`);
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    fail(`not a URL: ${value}`);
  }
  const match = /^\/([^/]+)\/status\/(\d+)$/.exec(url.pathname);
  if (url.protocol !== 'https:' || (url.hostname !== 'x.com' && url.hostname !== 'twitter.com') || !match) {
    fail(`not an X post address: ${value}`);
  }
  return `https://x.com/${match[1]}/status/${match[2]}`;
}
function readPosts(dir: string): string[] {
  let raw: string;
  try {
    raw = readFileSync(join(dir, 'POSTS.json'), 'utf8');
  } catch (err) {
    fail(`could not read ${join(dir, 'POSTS.json')}: ${(err as Error).message}`);
  }
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    fail('file is not valid JSON');
  }
  if (typeof data !== 'object' || data === null || !('posts' in data)) {
    fail('expected an object with a "posts" list');
  }
  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
    fail('"posts" must list between 1 and 4 post addresses');
  }
  const canonical = posts.map(canonicalPostAddress);
  if (new Set(canonical).size !== canonical.length) {
    fail('the same post address appears more than once');
  }
  return canonical;
}

const posts = readPosts(botDir);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify({ posts }) + '\n');
