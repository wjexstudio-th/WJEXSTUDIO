import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  cpSync, lstatSync, mkdtempSync, readdirSync, readFileSync, readlinkSync,
  renameSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../bin/wjexstudio.mjs', import.meta.url));
const source = fileURLToPath(new URL('../skills/wjexstudio', import.meta.url));
const destination = '.agents/skills/wjexstudio';

function project(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'wjexstudio-test-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  return cwd;
}

function run(cwd, ...args) {
  const result = spawnSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8' });
  assert.ifError(result.error);
  assert.equal(result.signal, null);
  return result;
}

function tree(root) {
  return Object.fromEntries(readdirSync(root, { withFileTypes: true }).map(entry => {
    const path = join(root, entry.name);
    if (entry.isSymbolicLink()) return [entry.name, readlinkSync(path)];
    return [entry.name, entry.isDirectory() ? tree(path) : readFileSync(path)];
  }));
}

test('install copies the exact bundle twice without changing project files', t => {
  const cwd = project(t);
  writeFileSync(join(cwd, 'AGENTS.md'), 'Local instructions\n');
  writeFileSync(join(cwd, 'skills-lock.json'), '{"skills":{}}\n');
  const expected = tree(cwd);
  expected['.agents'] = { skills: { wjexstudio: tree(source) } };

  for (let i = 0; i < 2; i++) {
    const result = run(cwd, 'install');
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(tree(cwd), expected);
  }
});

test('install leaves a locally edited skill intact', t => {
  const cwd = project(t);
  cpSync(source, join(cwd, destination), { recursive: true });
  writeFileSync(join(cwd, destination, 'references/engineering.md'), 'Local edits\n');
  const before = tree(cwd);
  assert.notEqual(run(cwd, 'install').status, 0);
  assert.deepEqual(tree(cwd), before);
});

for (const path of ['.agents', '.agents/skills', destination, destination + '/SKILL.md']) {
  test(`install refuses a symlink at ${path} even with identical content`, t => {
    const cwd = project(t);
    cpSync(source, join(cwd, destination), { recursive: true });
    const link = join(cwd, path);
    const target = join(cwd, 'original');
    renameSync(link, target);
    symlinkSync(target, link, lstatSync(target).isDirectory() ? 'dir' : 'file');
    const before = tree(cwd);
    assert.notEqual(run(cwd, 'install').status, 0);
    assert.deepEqual(tree(cwd), before);
  });
}

for (const args of [['unknown'], ['install', '--unknown']]) {
  test(`rejects ${args.join(' ')} without writing anything`, t => {
    const cwd = project(t);
    assert.notEqual(run(cwd, ...args).status, 0);
    assert.deepEqual(readdirSync(cwd), []);
  });
}
