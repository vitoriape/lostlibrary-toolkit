import {cp, mkdir, readFile, writeFile, readdir, rm, lstat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const owner = process.env.GITHUB_REPOSITORY_OWNER || 'vitoriape';
if (owner !== 'vitoriape') throw new Error('Publishing is configured for the vitoriape account.');
const target = path.resolve(root,'artifacts/github-packages');
if (path.dirname(target) !== path.resolve(root,'artifacts') || path.basename(target) !== 'github-packages') throw new Error('Invalid staging directory.');
try { if ((await lstat(target)).isSymbolicLink()) throw new Error('Staging directory must not be a symlink.'); await rm(target,{recursive:true,force:true}); }
catch(error) { if(error.code !== 'ENOENT') throw error; }
await mkdir(target,{recursive:true});
const entries = [];
for (const entry of (await readdir(path.join(root,'packages'),{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))) {
  if (!entry.isDirectory() || !/^[a-z0-9-]+$/.test(entry.name)) continue;
  const source = path.join(root,'packages',entry.name), destination = path.join(target,entry.name);
  const manifest = JSON.parse(await readFile(path.join(source,'package.json'),'utf8'));
  if (manifest.name !== `@lostlibrary/${entry.name}` || !/^\d+\.\d+\.\d+$/.test(manifest.version)) throw new Error('Invalid package identity.');
  await mkdir(destination);
  for (const name of ['src','assets','README.md','CHANGELOG.md','LICENSE','NOTICE']) await cp(path.join(source,name),path.join(destination,name),{recursive:true});
  manifest.name = `@${owner}/${entry.name}`;
  manifest.private = false;
  delete manifest.scripts;
  manifest.publishConfig = {registry:'https://npm.pkg.github.com',access:'public'};
  await writeFile(path.join(destination,'package.json'),JSON.stringify(manifest,null,2)+'\n');
  entries.push({directory:`artifacts/github-packages/${entry.name}`,name:manifest.name,version:manifest.version});
}
await writeFile(path.join(root,'artifacts/github-manifest.json'),JSON.stringify(entries,null,2)+'\n');
console.log(`Prepared ${entries.length} GitHub Packages distributions; source/release names remain unchanged.`);
