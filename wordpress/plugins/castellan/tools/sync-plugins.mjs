#!/usr/bin/env node
/**
 * Scan wordpress/plugins/ folders that contain a valid plugin.json and write
 * wordpress/plugins/plugins.json so the static Castellan page can discover add-ons.
 *
 * Usage (from anywhere):
 *   node wordpress/plugins/castellan/tools/sync-plugins.mjs
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const pluginsRoot = path.resolve(here, '..', '..'); // wordpress/plugins
const manifestPath = path.join(pluginsRoot, 'plugins.json');

const entries = await readdir(pluginsRoot, { withFileTypes: true });
const folders = [];

for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
  const metaPath = path.join(pluginsRoot, entry.name, 'plugin.json');
  try {
    const raw = await readFile(metaPath, 'utf8');
    const meta = JSON.parse(raw.replace(/^\uFEFF/, ''));
    if (!meta || typeof meta !== 'object' || typeof meta.id !== 'string' || !meta.id.trim()) {
      console.warn(`[skip] ${entry.name}/plugin.json: missing string "id"`);
      continue;
    }
    folders.push(entry.name);
  } catch (err) {
    if (err.code !== 'ENOENT') console.warn(`[skip] ${entry.name}/plugin.json: ${err.message}`);
  }
}

folders.sort((a, b) => a.localeCompare(b, 'en'));

const out = JSON.stringify({ plugins: folders }, null, 2) + '\n';
await writeFile(manifestPath, out, 'utf8');
console.log(`plugins.json updated: ${folders.length} plugin(s)`);
for (const folder of folders) console.log(`  - ${folder}`);