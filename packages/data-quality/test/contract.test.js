import test from 'node:test';
import assert from 'node:assert/strict';
import {required,unique,references,dateRange,dateOrder,totalEquals,toMinorUnits,validateDataset} from '../src/index.js';
test('quality checks report all duplicate members, missing data and scoped references',()=>{
  const rows=[{company:'A',id:'001',parent:'P'},{company:'A',id:'001',parent:'missing'},{company:'B',id:'001',parent:'P'},{company:'A',id:'',parent:'P'}];
  const result=validateDataset(rows,[required('id'),unique(['company','id']),references('parent',['P'])]);
  assert.equal(result.valid,false);assert.deepEqual(result.issues.filter(i=>i.kind==='unique').map(i=>i.row),[0,1]);
  assert.equal(result.issues.filter(i=>i.kind==='references').length,1);assert.equal(result.issues.filter(i=>i.kind==='required').length,1);
});
test('strict ISO dates reject impossible days and reversed contract intervals',()=>{
  const rows=[{start:'2024-02-29',end:'2024-03-01'},{start:'2026-02-30',end:'2026-03-01'},{start:'2026-12-02',end:'2026-12-01'}];
  const report=validateDataset(rows,[dateRange('start',{min:'2024-01-01',max:'2026-12-31'}),dateOrder('start','end')]);
  assert.ok(!report.issues.some(i=>i.row===0));assert.ok(report.issues.some(i=>i.row===1));assert.ok(report.issues.some(i=>i.row===2));
  assert.throws(()=>dateRange('start',{min:'2026-02-30'}));
});
test('decimal totals are exact beyond safe Number precision',()=>{
  assert.equal(validateDataset([{amount:'0.10'},{amount:'0.20'}],[totalEquals('amount','0.30')]).valid,true);
  assert.equal(toMinorUnits('9007199254740993.01'),900719925474099301n);
  assert.equal(toMinorUnits('-0.01'),-1n);
  assert.equal(validateDataset([{amount:'1.005'}],[totalEquals('amount','1.00')]).valid,false);
  assert.equal(validateDataset([{amount:'1.00'}],[totalEquals('amount','2.00')]).issues[0].row,null);
});
test('reference keys preserve types and leading zeros; invalid rules fail explicitly',()=>{
  assert.equal(validateDataset([{id:'001'}],[references('id',[1])]).valid,false);
  assert.equal(validateDataset([{company:'A',id:'001'}],[references(['company','id'],[['A','001']])]).valid,true);
  assert.throws(()=>validateDataset([],[{kind:'unknown',fields:['id']}]));
  assert.throws(()=>references(['a','b'],[['only-one']]));
});
