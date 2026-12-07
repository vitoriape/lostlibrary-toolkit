import test from 'node:test';
import assert from 'node:assert/strict';
import {defineLayout,encodeRecord,decodeRecord,createFile,reconcile,moneyToMinor,verifyChecksum} from '../src/index.js';
const layout=defineLayout(20,[{name:'id',offset:0,length:4,type:'digits'},{name:'amount',offset:4,length:8,type:'money'},{name:'name',offset:12,length:8,type:'text'}]);
test('fixed-width records use exact offsets, zero-filled amounts and CRLF bytes',()=>{
  const rows=[{id:'1',amount:'1.23',name:'ALPHA'},{id:'2',amount:'2.77',name:'BETA'}];
  assert.equal(encodeRecord(rows[0],layout),'000100000123ALPHA   ');
  assert.equal(decodeRecord(encodeRecord(rows[0],layout),layout).amount,'1.23');
  const file=createFile(rows,layout,{idField:'id',amountField:'amount',expectedTotal:'4.00'});
  assert.equal(file.totalMinor,'400');assert.equal(Buffer.byteLength(file.text),44);assert.equal(verifyChecksum(file.text,file.sha256),true);
  assert.equal(verifyChecksum(file.text+'x',file.sha256),false);
});
test('no silent truncation, transliteration or monetary rounding',()=>{
  assert.throws(()=>encodeRecord({id:'1',amount:'1.001',name:'A'},layout));
  assert.throws(()=>encodeRecord({id:'12345',amount:'1',name:'A'},layout));
  assert.throws(()=>encodeRecord({id:'1',amount:'1',name:'João'},layout));
  assert.throws(()=>encodeRecord({id:'1',amount:'1',name:'A\nB'},layout));
  assert.throws(()=>moneyToMinor('-1.00'));assert.equal(moneyToMinor('9007199254740993.01'),900719925474099301n);
});
test('layouts reject overlaps and batches reject duplicate identities or mismatched totals',()=>{
  assert.throws(()=>defineLayout(10,[{name:'a',offset:0,length:6,type:'text'},{name:'b',offset:5,length:5,type:'text'}]));
  assert.throws(()=>reconcile([{id:'01',value:'1'},{id:'01',value:'2'}],{idField:'id',amountField:'value'}));
  assert.throws(()=>reconcile([{id:'01',value:'1'}],{idField:'id',amountField:'value',expectedTotal:'2'}));
  assert.throws(()=>decodeRecord('not a record',layout));
});
test('optional blank fields round-trip as null without manufacturing zero values',()=>{
  const optional=defineLayout(4,[{name:'value',offset:0,length:4,type:'money',required:false}]);
  assert.equal(decodeRecord(encodeRecord({},optional),optional).value,null);
});

test('encoded identities and control fields must match the actual serialized file',()=>{
  assert.throws(()=>createFile([{id:'01',amount:'1',name:'A'},{id:'1',amount:'2',name:'B'}],layout,{idField:'id',amountField:'amount'}),/after fixed-width/);
  assert.throws(()=>createFile([{id:'1',amount:'1',name:'A',other:'1'}],layout,{idField:'id',amountField:'other'}),/encoded ID and money/);
});
