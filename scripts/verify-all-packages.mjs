import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
if (!process.env.npm_execpath) throw new Error('Run this verifier through npm.');
const registry = process.argv.includes('--registry');
const entries = JSON.parse(await readFile(path.join(root,registry?'artifacts/github-manifest.json':'artifacts/package-manifest.json'),'utf8'));
const folder = await mkdtemp(path.join(tmpdir(),'lostlibrary-all-consumer-'));
try {
  const dependencies = Object.fromEntries(entries.map(entry=>[
    registry?entry.name.replace('@vitoriape/','@lostlibrary/'):entry.name,
    registry?`npm:${entry.name}@${entry.version}`:`file:${path.join(root,'artifacts',entry.filename).replaceAll('\\','/')}`
  ]));
  await writeFile(path.join(folder,'package.json'),JSON.stringify({name:'isolated-package-consumer',version:'1.0.0',private:true,type:'module',dependencies}));
  const install = spawnSync(process.execPath,[process.env.npm_execpath,'install','--ignore-scripts','--no-audit','--no-fund',...(registry?[]:['--offline'])],{cwd:folder,encoding:'utf8',windowsHide:true});
  if (install.status !== 0) throw new Error(install.stderr || 'Consumer install failed.');
  await writeFile(path.join(folder,'smoke.mjs'),await readFile(path.join(root,'resources/examples/consumer-smoke.mjs')));
  const smoke = spawnSync(process.execPath,[path.join(folder,'smoke.mjs')],{cwd:folder,encoding:'utf8',windowsHide:true});
  if (smoke.status !== 0) throw new Error(smoke.stderr || 'Consumer API validation failed.');
  console.log(smoke.stdout.trim());
  console.log(`Verified ${entries.length} ${registry?'registry aliases':'standalone archives'} in an isolated consumer.`);
} finally {
  if(path.dirname(path.resolve(folder))!==path.resolve(tmpdir()) || !path.basename(folder).startsWith('lostlibrary-all-consumer-')) throw new Error('Unexpected cleanup directory.');
  await rm(folder,{recursive:true,force:true});
}
