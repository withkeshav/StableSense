#!/usr/bin/env node
/**
 * Refuses a release whose research edition moved without its changelog entry.
 *
 * The failure this exists to stop: on 2026-11-29 the research hub was rewritten,
 * every figure in it re-measured, and the review date advanced to 2026-11-29,
 * while /research/changelog/ still ended at 2026-11-18. The site then told a
 * reader, in the section titled "What changed", that nothing had changed. The
 * entry was written by hand in an earlier edition and nothing coupled the two
 * pages, so the omission was invisible until someone looked.
 *
 * A date agreement is not proof of good prose. It is proof that the page a
 * reader checks for changes cannot silently lag the edition it describes.
 *
 * Exit codes: 0 agree, 1 disagree, 2 could not measure.
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(root, 'research/data.js');
const CHANGELOG = join(root, 'research/changelog/index.html');
const HUB = join(root, 'research/index.html');

function read(path, label) {
  try {
    return readFileSync(path, 'utf8');
  } catch (error) {
    console.error(`[edition] cannot measure: ${label} at ${path} (${error.code})`);
    process.exit(2);
  }
}

const data = read(DATA, 'research data');
const changelog = read(CHANGELOG, 'changelog page');
const hub = read(HUB, 'research hub');

const reviewed = data.match(/RESEARCH_REVIEWED\s*=\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
const editions = [...changelog.matchAll(/<div class="kicker">Edition (\d{4}-\d{2}-\d{2})<\/div>/g)].map((m) => m[1]);
const pill = changelog.match(/Last updated (\d{4}-\d{2}-\d{2})/)?.[1];
const hubDate = hub.match(/Review date (\d{4}-\d{2}-\d{2})/)?.[1];

const missing = Object.entries({ reviewed, editions: editions.length || null, pill, hubDate })
  .filter(([, value]) => !value)
  .map(([key]) => key);
if (missing.length) {
  console.error(`[edition] cannot measure: ${missing.join(', ')} not found, so the check proves nothing`);
  process.exit(2);
}

const newestEdition = editions.slice().sort().at(-1);
const problems = [];
if (newestEdition !== reviewed) {
  problems.push(`newest changelog edition is ${newestEdition}, review date is ${reviewed}`);
}
if (pill !== reviewed) {
  problems.push(`changelog "Last updated" says ${pill}, review date is ${reviewed}`);
}
if (hubDate !== reviewed) {
  problems.push(`hub footer says ${hubDate}, review date is ${reviewed}`);
}

if (problems.length) {
  console.error('[edition] FAIL');
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error('  Write the edition entry on /research/changelog/ before releasing this edition.');
  process.exit(1);
}

console.log(`[edition] ok: review date, changelog entry and hub footer all ${reviewed}`);
