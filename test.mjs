import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('writes the exact one-line entry within the 200-character gate', () => {
  const dir = mkdtempSync(join(tmpdir(), 'entry-'));
  execFileSync('node', ['main.ts'], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir } });
  const text = readFileSync(join(dir, 'entry.txt'), 'utf8');
  assert.equal(text, "The world ends 29 February 2027, when every calendar app insists that date does not exist and the servers believe them.\n");
  assert.ok([...text.trim()].length <= 200);
  assert.equal(text.trim().includes('\n'), false);
});
