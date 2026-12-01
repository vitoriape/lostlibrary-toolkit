import {mkdir, readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
if (!process.env.npm_execpath) throw new Error('Run this script through npm run pack:documents.');
await mkdir(new URL('../artifacts/', import.meta.url), {recursive: true});
const result = spawnSync(process.execPath, [process.env.npm_execpath, 'pack', '--workspace', '@lostlibrary/br-documents', '--pack-destination', 'artifacts', '--ignore-scripts', '--json'], {cwd: root, encoding: 'utf8'});
if (result.status !== 0) throw new Error(result.stderr || result.error?.message || 'Packing failed.');
const [artifact] = JSON.parse(result.stdout);
const entries = artifact.files.map(f => f.path);
for (const required of ['src/index.js', 'src/index.d.ts', 'README.md', 'LICENSE', 'NOTICE', 'assets/lostlibrary-symbol.svg']) {
  if (!entries.includes(required)) throw new Error(`Missing package entry: ${required}`);
}
if (entries.some(file => /(^|\/)(test|node_modules|\.env|private)(\/|$)/.test(file) || /\.(db|key|pem)$/.test(file))) throw new Error('Unexpected content in package.');
const metadata = JSON.parse(await readFile(new URL('../packages/br-documents/package.json', import.meta.url), 'utf8'));
console.log(`Packed ${metadata.name}@${metadata.version}: artifacts/${artifact.filename} (${artifact.entryCount} files).`);
