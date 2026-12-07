import test from 'node:test';
import assert from 'node:assert/strict';
import {validateProfile,planProfile,runProfile} from '../src/index.js';
const profile={schemaVersion:1,name:'Workstation',installers:[{id:'Google.Chrome',scope:'user'}],settings:{darkApps:true,taskbarSearch:'hidden'}};
test('plans omit unchanged inventory and never mutate profile inputs',()=>{
  const copy=structuredClone(profile), plan=planProfile(profile,{apps:{'Google.Chrome':{version:'1'}},settings:{darkApps:true}});
  assert.deepEqual(plan.actions.map(x=>x.id),['setting:taskbarSearch']);assert.deepEqual(profile,copy);
});
test('dry-run never invokes adapters and real runs require verification evidence',async()=>{
  const adapter={install(){throw new Error('Must not execute');},configure(){throw new Error('Must not execute');}};
  const preview=await runProfile(profile,{},adapter);assert.ok(preview.results.every(x=>x.status==='planned'));
  const run=await runProfile(profile,{}, {install:()=>({verified:true}),configure:()=>({})},{dryRun:false});
  assert.deepEqual(run.results.map(x=>x.status),['applied','pending','pending']);assert.equal(run.successful,false);
});
test('individual failures can continue, halt or cancel without claiming full success',async()=>{
  let calls=0;const adapter={install(){throw new Error('Install unavailable');},configure(){calls++;return {verified:true};}};
  const continued=await runProfile(profile,{},adapter,{dryRun:false});assert.equal(calls,2);assert.equal(continued.results[0].status,'failed');
  calls=0;const stopped=await runProfile(profile,{},adapter,{dryRun:false,continueOnError:false});assert.equal(calls,0);assert.equal(stopped.results[1].status,'skipped');
  const controller=new AbortController();controller.abort();assert.ok((await runProfile(profile,{},adapter,{dryRun:false,signal:controller.signal})).results.every(x=>x.status==='cancelled'));
});
test('unknown settings, duplicate IDs, script injection and unsafe option types fail before execution',async()=>{
  assert.throws(()=>validateProfile({...profile,settings:{runPowerShell:'bad'}}));
  assert.throws(()=>validateProfile({...profile,installers:[{id:'Google.Chrome'},{id:'google.chrome'}]}));
  assert.throws(()=>validateProfile({...profile,installers:[{id:'Chrome;shutdown'}]}));
  await assert.rejects(runProfile(profile,{}, {},{dryRun:0}));
});
