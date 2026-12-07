import test from 'node:test';
import assert from 'node:assert/strict';
import {authorize,hasAccess,filterAccessible} from '../src/index.js';
const scope={module:'finance',company:'A',action:'read'};
test('authorization denies by default and never treats textual admin flags as privileges',()=>{
  for(const principal of [null,{active:false,admin:true},{active:true},{active:true,admin:'true'}])assert.equal(hasAccess(principal,scope),false);
  assert.equal(authorize({active:true,admin:true},scope).reason,'administrator');
});
test('module, action and company are independent and cannot expand each other',()=>{
  const principal={active:true,grants:[{module:'finance',actions:['read'],companies:['A']}]};
  assert.equal(hasAccess(principal,scope),true);
  assert.equal(hasAccess(principal,{...scope,company:'B'}),false);
  assert.equal(hasAccess(principal,{...scope,action:'delete'}),false);
  assert.equal(hasAccess(principal,{...scope,module:'users'}),false);
  assert.equal(hasAccess({active:true,grants:[{module:'finance',actions:['read']}]},scope),false);
});
test('explicit denial takes precedence and only explicit wildcards grant broad access',()=>{
  const deny={module:'finance',actions:['delete'],companies:['A']};
  assert.equal(hasAccess({active:true,admin:true,denies:[deny]},{...scope,action:'delete'}),false);
  assert.equal(hasAccess({active:true,grants:[{module:'*',actions:['read'],companies:['*']}]},scope),true);
});
test('resource filtering does not mutate data and malformed requests fail closed',()=>{
  const resources=[{company:'A'},{company:'B'}];
  assert.deepEqual(filterAccessible({active:true,grants:[{module:'finance',actions:['read'],companies:['A']}]},resources,item=>({...scope,company:item.company})),[resources[0]]);
  assert.equal(resources.length,2);assert.throws(()=>hasAccess({active:true,admin:true},{module:'finance'}));
});
