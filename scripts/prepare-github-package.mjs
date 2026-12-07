import {cp, mkdir, readFile, writeFile, readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(root,'packages/br-documents');
const target = path.join(root,'artifacts/github-package');
const owner = process.env.GITHUB_REPOSITORY_OWNER || 'vitoriape';
if (owner !== 'vitoriape') throw new Error('This publisher is configured for the vitoriape GitHub account.');
const manifest = JSON.parse(await readFile(path.join(source,'package.json'),'utf8'));
await mkdir(target,{recursive:true});
if ((await readdir(target)).length) throw new Error('Use a fresh artifacts/github-package directory to avoid stale published files.');
for (const name of ['src','assets','README.md','CHANGELOG.md','LICENSE','NOTICE'])
  await cp(path.join(source,name),path.join(target,name),{recursive:true});
manifest.name = `@${owner}/br-documents`;
manifest.private = false;
delete manifest.scripts;
manifest.publishConfig = {registry:'https://npm.pkg.github.com',access:'public'};
await writeFile(path.join(target,'package.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(`Prepared ${manifest.name}@${manifest.version}; original release package is unchanged.`);
