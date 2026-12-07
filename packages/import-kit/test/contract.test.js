import test from 'node:test';
import assert from 'node:assert/strict';
import {parseCsv,previewImport,planImport,fingerprint} from '../src/index.js';
test('CSV keeps document zeros, quoted separators, multiline fields and escaped quotes',()=>{
  assert.deepEqual(parseCsv('\uFEFFid;name;note\r\n001;"A; B";"line1\r\nline2 ""quoted"""\r\n',{delimiter:';'}),[{id:'001',name:'A; B',note:'line1\r\nline2 "quoted"'}]);
  assert.deepEqual(parseCsv('id\n""\n'),[{id:''}]);
  assert.deepEqual(parseCsv(''),[]);
});
test('malformed imports fail rather than silently shifting columns',()=>{
  for(const text of ['id,id\n1,2','id,name\n1','id\n"unfinished','id\n"closed"junk','id\na"b'])assert.throws(()=>parseCsv(text));
  assert.throws(()=>parseCsv('id\n1\n2',{maxRows:1}),/limit/);
});
test('preview excludes every ambiguous duplicate and separates row validation failures',()=>{
  const rows=[{ID:'01',Name:' A '},{ID:'01',Name:'B'},{ID:'02',Name:''},{ID:'03',Name:'C'}],copy=structuredClone(rows);
  const result=previewImport(rows,{mapping:{id:'ID',name:'Name'},keys:'id',required:['name'],normalize:{name:v=>v.trim()}});
  assert.deepEqual(result.rows,[{id:'03',name:'C'}]);assert.equal(result.duplicates.length,2);assert.equal(result.invalid[0].index,2);assert.deepEqual(rows,copy);
});
test('change plans distinguish updates and unchanged rows with stable fingerprints',()=>{
  const old=[{id:'01',name:'A'},{id:'02',name:'B'}];
  const plan=planImport(old,[{name:'A',id:'01'},{id:'02',name:'Changed'},{id:'03',name:'New'}],{keys:'id'});
  assert.deepEqual(plan.map(x=>x.kind),['unchanged','update','insert']);
  plan[1].before.name='Not the source';assert.equal(old[1].name,'B');
  assert.equal(fingerprint({a:1,b:2}),fingerprint({b:2,a:1}));
  assert.throws(()=>planImport([], [{id:1},{id:1}],{keys:'id'}),/Duplicate/);
  const cycle={};cycle.self=cycle;assert.throws(()=>fingerprint(cycle));
});
test('special CSV keys stay data and inherited normalizers/required values are never used',()=>{
  const rows=parseCsv('id,toString,__proto__\n001,text,plain');
  assert.equal(Object.getPrototypeOf(rows[0]),Object.prototype);assert.equal(rows[0].__proto__,'plain');
  assert.equal(previewImport(rows,{keys:'id'}).rows[0].toString,'text');
  assert.equal(previewImport([{id:'1'}],{keys:'id',required:['constructor']}).invalid.length,1);
});

test('sparse arrays cannot collide with empty arrays in import fingerprints',()=>{
  assert.throws(()=>fingerprint(Array(1)));
  assert.notEqual(fingerprint([]),fingerprint([null]));
});

test('mapped import updates preserve existing columns that were not provided',()=>{
  const existing=[{id:'1',name:'A',system:'preserve'}];
  const [same]=planImport(existing,[{id:'1',name:'A'}],{keys:'id'});assert.equal(same.kind,'unchanged');assert.equal(same.after.system,'preserve');
  const [updated]=planImport(existing,[{id:'1',name:'B'}],{keys:'id'});assert.equal(updated.kind,'update');assert.equal(updated.after.system,'preserve');
});
