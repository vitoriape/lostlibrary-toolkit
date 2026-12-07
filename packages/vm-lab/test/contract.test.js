import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,mkdir,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {parseMachineInfo,createVirtualBoxClient} from '../src/index.js';
function fixture(state='running') {
  const calls=[];const execute=async(file,args,options)=>{calls.push({file,args,options});return {stdout:args[0]==='list'?'"Lab VM" {12345678-1234-1234-1234-123456789abc}\n':args[0]==='showvminfo'?`name="Lab VM"\nVMState="${state}"\nmemory=6144\nGuestAdditionsVersion="7.2.0"\n`:''};};
  return {calls,client:createVirtualBoxClient({execute})};
}
test('imports and client construction execute nothing; diagnostics parse machine-readable state',async()=>{
  const {client,calls}=fixture();assert.equal(calls.length,0);
  assert.equal((await client.list())[0].name,'Lab VM');assert.equal((await client.diagnose('Lab VM')).memoryMb,6144);
  assert.equal(parseMachineInfo('description="x=y"\n').description,'x=y');
  assert.ok(calls.every(x=>x.options.shell===false));
});
test('screenshots and graceful shutdown require an already running VM; no forced power-off API',async()=>{
  const {client,calls}=fixture();const filename=path.resolve('screen.png');
  await client.screenshot('Lab VM',filename);assert.deepEqual(calls.at(-1).args,['controlvm','Lab VM','screenshotpng',filename]);
  await client.requestShutdown('Lab VM');assert.equal(calls.at(-1).args.at(-1),'acpipowerbutton');assert.equal(client.poweroff,undefined);
  await assert.rejects(fixture('poweroff').client.screenshot('Lab VM',filename));
  await assert.rejects(client.info('--help'));await assert.rejects(client.screenshot('Lab VM','relative.png'));
});
test('guest copies use password files and argument arrays, preserve spaces and do not overwrite',async()=>{
  const folder=await mkdtemp(path.join(os.tmpdir(),'lostlibrary-vm-test-'));
  try {
    const source=path.join(folder,'installer with spaces.msi'), passwordFile=path.join(folder,'credentials.txt');await writeFile(source,'fixture');await writeFile(passwordFile,'test-only');
    const {client,calls}=fixture();await client.copyToGuest('Lab VM',{sources:[source],destination:'C:\\Temp',username:'guest',passwordFile});
    assert.ok(calls.at(-1).args.includes('--no-replace'));assert.ok(calls.at(-1).args.includes(`--passwordfile=${passwordFile}`));assert.ok(!calls.at(-1).args.some(x=>x==='test-only'));
    const directory=path.join(folder,'directory');await mkdir(directory);await assert.rejects(client.copyToGuest('Lab VM',{sources:[directory],destination:'/tmp',username:'guest',passwordFile}),/recursive/);
  } finally {assert.equal(path.dirname(folder),os.tmpdir());assert.ok(path.basename(folder).startsWith('lostlibrary-vm-test-'));await rm(folder,{recursive:true,force:true});}
});
test('command failures and malformed CLI output propagate to the caller',async()=>{
  await assert.rejects(createVirtualBoxClient({execute:async()=>{throw new Error('not installed');}}).list(),/not installed/);
  assert.throws(()=>parseMachineInfo('not machine output'));
});
