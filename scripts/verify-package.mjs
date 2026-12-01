import {mkdtemp, readFile, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

if (!process.env.npm_execpath) throw new Error('Run npm run verify:package.');
const pkg = JSON.parse(await readFile(new URL('../packages/br-documents/package.json', import.meta.url), 'utf8'));
const artifact = fileURLToPath(new URL(`../artifacts/lostlibrary-br-documents-${pkg.version}.tgz`, import.meta.url));
await readFile(artifact);
const folder = await mkdtemp(path.join(tmpdir(), 'lostlibrary-consumer-'));
try {
  await writeFile(path.join(folder, 'package.json'), JSON.stringify({name: 'lostlibrary-package-smoke', version: '1.0.0', private: true, type: 'module'}));
  const install = spawnSync(process.execPath, [process.env.npm_execpath, 'install', '--prefix', folder, '--ignore-scripts', '--offline', '--no-audit', '--no-fund', artifact], {cwd: folder, encoding: 'utf8'});
  if (install.status !== 0) throw new Error(install.stderr || install.error?.message || 'Tarball install failed.');
  const verify = spawnSync(process.execPath, ['--input-type=module', '-e', "import assert from 'node:assert/strict'; import {validateCnpj,formatDocument} from '@lostlibrary/br-documents'; assert.equal(validateCnpj('12ABC34501DE35'),true); assert.equal(formatDocument('52998224725'),'529.982.247-25');"], {cwd: folder, encoding: 'utf8'});
  if (verify.status !== 0) throw new Error(verify.stderr || verify.error?.message || 'Public exports failed.');
  console.log(`Standalone tarball install and public exports OK: ${pkg.name}@${pkg.version}.`);
} finally {
  const resolved = path.resolve(folder);
  if (path.dirname(resolved) !== path.resolve(tmpdir()) || !path.basename(resolved).startsWith('lostlibrary-consumer-')) throw new Error('Unexpected temporary cleanup target.');
  await rm(resolved, {recursive: true, force: true});
}
