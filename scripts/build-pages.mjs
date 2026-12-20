import { cpSync, lstatSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const output = join(project, 'dist');
const assets = [
  'index.html', '_headers', '_routes.json', 'robots.txt',
  'css', 'js', 'data', 'dl', 'tv', 'xdown', 'xd_plus.css', 'xd_plus.js',
];

const previousOutput = lstatSync(output, { throwIfNoEntry: false });
if (previousOutput?.isSymbolicLink() || (previousOutput && !previousOutput.isDirectory())) {
  throw new Error('Expected dist to be an ordinary build directory.');
}
rmSync(output, { recursive: true, force: true });
mkdirSync(output);

for (const asset of assets) {
  cpSync(join(project, asset), join(output, asset), { recursive: true });
}

console.log('Cloudflare Pages assets staged in dist.');
