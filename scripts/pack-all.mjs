import {mkdir,readFile,readdir,writeFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../',import.meta.url));
if (!process.env.npm_execpath) throw new Error('Run npm run pack:all.');
await mkdir(path.join(root,'artifacts'),{recursive:true});
const artifacts = [];
for (const entry of (await readdir(path.join(root,'packages'),{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))) {
  if (!entry.isDirectory()) continue;
  const pkg = JSON.parse(await readFile(path.join(root,'packages',entry.name,'package.json'),'utf8'));
  const packed = spawnSync(process.execPath,[process.env.npm_execpath,'pack','--workspace',pkg.name,'--pack-destination','artifacts','--ignore-scripts','--json'],{cwd:root,encoding:'utf8',windowsHide:true});
  if (packed.status !== 0) throw new Error(packed.stderr || packed.error?.message || 'Packing failed.');
  const [metadata] = JSON.parse(packed.stdout), files = metadata.files.map(file=>file.path);
  for (const required of ['src/index.js','src/index.d.ts','README.md','CHANGELOG.md','LICENSE','NOTICE','assets/lostlibrary-symbol.svg']) if (!files.includes(required)) throw new Error(`Missing ${required} in ${pkg.name}.`);
  if (files.some(file=>! /^(src\/|assets\/|README\.md$|CHANGELOG\.md$|LICENSE$|NOTICE$|package\.json$)/.test(file) || /\.(db|pem|key|pfx)$/.test(file))) throw new Error('Unexpected package content.');
  artifacts.push({name:pkg.name,version:pkg.version,filename:metadata.filename,integrity:metadata.integrity});
  console.log(`${pkg.name}@${pkg.version}: ${metadata.filename}`);
}
await writeFile(path.join(root,'artifacts/package-manifest.json'),JSON.stringify(artifacts,null,2)+'\n');
