import {readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
if (process.env.GITHUB_ACTIONS !== 'true' || process.env.GITHUB_REPOSITORY !== 'vitoriape/lostlibrary-toolkit' || process.env.GITHUB_REF !== 'refs/heads/main' || !process.env.NODE_AUTH_TOKEN) throw new Error('Publication requires the authorized main-branch GitHub Actions job.');
const entries = JSON.parse(await readFile(new URL('../artifacts/github-manifest.json',import.meta.url),'utf8'));
for (const entry of entries) {
  const identity = `${entry.name}@${entry.version}`;
  const existing = spawnSync(process.execPath,[process.env.npm_execpath,'view',identity,'version','--registry=https://npm.pkg.github.com','--json'],{cwd:root,encoding:'utf8',windowsHide:true});
  if (existing.status === 0) {console.log(`Already published, keeping immutable version: ${identity}`);continue;}
  if (!/E404|404 Not Found/.test(existing.stderr)) throw new Error(`Cannot check ${identity}: ${existing.stderr}`);
  const published = spawnSync(process.execPath,[process.env.npm_execpath,'publish','./'+entry.directory,'--ignore-scripts','--access=public','--registry=https://npm.pkg.github.com'],{cwd:root,encoding:'utf8',windowsHide:true});
  if (published.status !== 0) throw new Error(published.stderr || `Publish failed: ${identity}`);
  console.log(`Published ${identity}`);
}
