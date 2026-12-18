#!/usr/bin/env node
import {
  cpSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../skills/wjexstudio/', import.meta.url));
const destination = join('.agents', 'skills', 'wjexstudio');
const usage = `Usage: wjexstudio install

Install the bundled skill in ${destination} under the current directory.
Existing files are never updated in place.`;

function matches(dir, installed) {
  const entries = readdirSync(dir, { withFileTypes: true });
  if (entries.length !== readdirSync(installed).length) return false;
  return entries.every(entry => {
    const from = join(dir, entry.name);
    const to = join(installed, entry.name);
    const stat = lstatSync(to, { throwIfNoEntry: false });
    if (entry.isDirectory()) return stat?.isDirectory() && matches(from, to);
    if (!entry.isFile() || !stat?.isFile()) return false;
    const bundled = readFileSync(from);
    return bundled.length === stat.size && bundled.equals(readFileSync(to));
  });
}

function install() {
  const parent = join('.agents', 'skills');
  for (const dir of ['.agents', parent]) {
    const stat = lstatSync(dir, { throwIfNoEntry: false });
    if (!stat) mkdirSync(dir);
    else if (!stat.isDirectory()) throw new Error(`Expected a directory at ${dir}. Check for files or symbolic links.`);
  }

  const existing = lstatSync(destination, { throwIfNoEntry: false });
  if (existing) {
    if (existing.isDirectory() && matches(source, destination)) {
      console.log(`WJEXSTUDIO is already installed in ${destination}.`);
      return;
    }
    throw new Error(`Found a different installation at ${destination}. Review it and move it aside before retrying.`);
  }

  // Stage beside the target so an interrupted copy cannot leave a partial skill.
  const stage = mkdtempSync(join(parent, '.wjexstudio-'));
  try {
    cpSync(source, stage, { recursive: true });
    renameSync(stage, destination);
  } catch (error) {
    rmSync(stage, { recursive: true, force: true });
    throw error;
  }
  console.log(`Installed WJEXSTUDIO in ${destination}. Start a new Codex session and use $wjexstudio.`);
}

const [command, ...extra] = process.argv.slice(2);
try {
  if (extra.length) throw new Error(usage);
  if (command === 'install') install();
  else if (command === '--version' || command === '-v') {
    console.log(JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version);
  } else if (!command || command === '--help' || command === '-h') console.log(usage);
  else throw new Error(usage);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
