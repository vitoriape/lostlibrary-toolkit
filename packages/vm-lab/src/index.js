import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {stat} from 'node:fs/promises';
import path from 'node:path';
const run = promisify(execFile);
function text(value, label) {
  if (typeof value !== 'string' || !value.trim() || value.startsWith('-') || /[\x00-\x1f]/.test(value)) throw new TypeError(`Invalid ${label}.`);
  return value;
}
function unquote(value) {
  if (!value.startsWith('"') || !value.endsWith('"')) return value;
  return value.slice(1,-1).replace(/\\(["\\])/g,'$1');
}
export function parseMachineInfo(output) {
  if (typeof output !== 'string') throw new TypeError('Expected machine-readable output.');
  return Object.fromEntries(output.split(/\r?\n/).filter(Boolean).map(line => {
    const split = line.indexOf('=');
    if (split < 1) throw new SyntaxError('Malformed VBoxManage machine-readable output.');
    return [unquote(line.slice(0,split)), unquote(line.slice(split + 1))];
  }));
}
export function createVirtualBoxClient({executable = 'VBoxManage', execute = run, timeout = 30000} = {}) {
  text(executable, 'executable');
  if (typeof execute !== 'function' || !Number.isSafeInteger(timeout) || timeout < 1) throw new TypeError('Invalid execution options.');
  const command = async args => {
    const result = await execute(executable, args, {windowsHide:true, timeout, maxBuffer:1048576, shell:false});
    return String(result.stdout ?? '');
  };
  const info = async vm => parseMachineInfo(await command(['showvminfo',text(vm,'VM'),'--machinereadable']));
  const running = async vm => { const details = await info(vm); if (details.VMState !== 'running') throw new Error('VM must already be running.'); return details; };
  return Object.freeze({
    async list() {
      const output = await command(['list','vms']);
      return output.split(/\r?\n/).filter(Boolean).map(line => {
        const match = /^"((?:\\.|[^"\\])*)"\s+\{([0-9a-f-]+)\}$/i.exec(line);
        if (!match) throw new SyntaxError('Malformed VM listing.');
        return {name:unquote(`"${match[1]}"`), id:match[2]};
      });
    },
    info,
    async diagnose(vm) {
      const details = await info(vm);
      return {name:details.name ?? vm, state:details.VMState ?? 'unknown', guestAdditions:details.GuestAdditionsVersion ?? null, memoryMb:Number(details.memory) || null};
    },
    async start(vm, {headless = true} = {}) { return command(['startvm',text(vm,'VM'),'--type',headless ? 'headless' : 'gui']); },
    async requestShutdown(vm) { await running(vm); return command(['controlvm',vm,'acpipowerbutton']); },
    async screenshot(vm, filename) {
      text(filename,'screenshot path');
      if (!path.isAbsolute(filename) || path.extname(filename).toLowerCase() !== '.png') throw new TypeError('Use an absolute PNG destination.');
      await running(vm);
      await command(['controlvm',vm,'screenshotpng',filename]);
      return {vm, filename};
    },
    async copyToGuest(vm, {sources, destination, username, passwordFile, recursive = false} = {}) {
      if (!Array.isArray(sources) || !sources.length || new Set(sources).size !== sources.length) throw new TypeError('Specify source paths.');
      text(destination,'guest directory'); text(username,'guest username'); text(passwordFile,'password file');
      if (!/^(?:\/|[A-Za-z]:[\\/]|\\\\)/.test(destination) || !path.isAbsolute(passwordFile) || !(await stat(passwordFile)).isFile()) throw new TypeError('Guest destination and password file must be absolute.');
      for (const source of sources) {
        text(source,'source path');
        if (!path.isAbsolute(source)) throw new TypeError('Use absolute host source paths.');
        const details = await stat(source);
        if (!details.isFile() && !(recursive && details.isDirectory())) throw new TypeError('Directories require recursive: true.');
      }
      await running(vm);
      const args = ['guestcontrol',vm,'copyto',`--username=${username}`,`--passwordfile=${passwordFile}`,`--target-directory=${destination}`,'--no-replace'];
      if (recursive) args.push('--recursive');
      await command([...args,...sources]);
      return {vm, copied:sources.length, destination};
    }
  });
}
