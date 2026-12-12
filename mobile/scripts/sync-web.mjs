import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const mobileDir = path.resolve(scriptDir, '..');
const repoRoot = path.resolve(mobileDir, '..');
const webDir = path.join(mobileDir, 'www');

const excluded = new Set([
  '.git',
  '.github',
  'mobile',
  'node_modules',
  'android',
  'ios',
  'dist',
  'coverage'
]);

async function copySite(source, destination) {
  await mkdir(destination, { recursive: true });
  for (const entry of await readdir(source, { withFileTypes: true })) {
    if (excluded.has(entry.name)) continue;
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      await copySite(from, to);
    } else if (entry.isFile()) {
      await cp(from, to);
    }
  }
}

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });
await copySite(repoRoot, webDir);

const indexPath = path.join(webDir, 'index.html');
const html = await readFile(indexPath, 'utf8');
if (!html.includes('name="mobile-web-app-capable"')) {
  const meta = [
    '<meta name="mobile-web-app-capable" content="yes">',
    '<meta name="apple-mobile-web-app-capable" content="yes">',
    '<meta name="apple-mobile-web-app-status-bar-style" content="default">'
  ].join('\n  ');
  await writeFile(indexPath, html.replace('</head>', `  ${meta}\n</head>`));
}

console.log(`Copied the current website into ${webDir}`);
console.log('The source website files were not modified.');
