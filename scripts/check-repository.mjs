import {readFile, readdir, access} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJson = async file => JSON.parse(await readFile(path.join(root, file), 'utf8'));
const exists = async file => access(path.join(root, file));
const semver = /^\d+\.\d+\.\d+$/;
const excluded = new Set(['node_modules', '.git', 'artifacts', 'coverage', 'private']);
async function walk(folder = '') {
  const results = [];
  for (const entry of await readdir(path.join(root, folder), {withFileTypes: true})) {
    if (excluded.has(entry.name)) continue;
    const relative = path.posix.join(folder, entry.name);
    if (entry.isDirectory()) results.push(...await walk(relative));
    else results.push(relative);
  }
  return results;
}
function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const manifest = await readJson('package.json');
assert(manifest.private === true, 'The workspace root must remain private.');
assert(semver.test(manifest.version), 'Root version must follow MAJOR.MINOR.PATCH.');
for (const file of ['README.md', 'CHANGELOG.md', 'LICENSE', 'CONTRIBUTING.md', 'SECURITY.md', 'AGENTS.md', 'assets/lostlibrary-symbol.svg']) await exists(file);
assert((await readFile(path.join(root, 'CHANGELOG.md'), 'utf8')).includes(`## [${manifest.version}]`), 'Root changelog does not include the current version.');

const lock = await readJson('package-lock.json');
assert(lock.version === manifest.version && lock.packages[''].version === manifest.version, 'Root lockfile version is out of sync.');
let packages = 0;
for (const entry of await readdir(path.join(root, 'packages'), {withFileTypes: true})) {
  if (!entry.isDirectory()) continue;
  const prefix = `packages/${entry.name}`;
  const pkg = await readJson(`${prefix}/package.json`);
  assert(pkg.name === `@lostlibrary/${entry.name}`, `Unexpected package name: ${pkg.name}`);
  assert(semver.test(pkg.version), `Invalid package version: ${pkg.name}`);
  assert(pkg.type === 'module', `ESM is required for this JavaScript package: ${pkg.name}`);
  assert(lock.packages[prefix]?.version === pkg.version, `Lockfile package version is out of sync: ${pkg.name}`);
  for (const file of ['README.md', 'CHANGELOG.md', 'LICENSE', 'NOTICE', pkg.main, pkg.types]) await exists(`${prefix}/${file}`);
  assert((await readFile(path.join(root, prefix, 'CHANGELOG.md'), 'utf8')).includes(`## [${pkg.version}]`), `Missing package changelog entry: ${pkg.name}`);
  packages++;
}
assert(packages > 0, 'At least one implemented package is required.');

const files = await walk();
for (const file of files.filter(f => f.endsWith('.json'))) await readJson(file);
let links = 0;
for (const file of files.filter(f => f.endsWith('.md'))) {
  const text = await readFile(path.join(root, file), 'utf8');
  const references = [...text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map(m => m[1]);
  references.push(...[...text.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(m => m[1]));
  for (const reference of references) {
    if (/^(https?:|mailto:|#)/.test(reference)) continue;
    const target = reference.split('#')[0];
    if (!target) continue;
    const resolved = path.resolve(root, path.dirname(file), decodeURIComponent(target));
    const relative = path.relative(root, resolved);
    assert(relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative), `Link leaves the repository: ${file} -> ${reference}`);
    await access(resolved).catch(() => {throw new Error(`Broken local link: ${file} -> ${reference}`);});
    links++;
  }
}
console.log(`Repository OK: ${packages} package(s), ${files.filter(f => f.endsWith('.json')).length} JSON files, ${links} local links, version ${manifest.version}.`);
