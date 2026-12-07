import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {filterRows,paginate,createDataTable,createTabs,createField,createPermissionTree} from '../src/index.js';
const dom=()=>new JSDOM('<!doctype html><div id="app"></div>');
test('search respects explicit fields and accents; pagination clamps after filters',()=>{
  const rows=[{name:'Vitória',company:'Sinal',secret:'hidden'},{name:'Other',company:'Laguna'}];
  assert.deepEqual(filterRows(rows,'vitoria sinal',['name','company']),[rows[0]]);assert.equal(filterRows(rows,'hidden',['name']).length,0);
  assert.equal(paginate(rows,{page:99,pageSize:1}).page,2);assert.throws(()=>paginate(rows,{pageSize:0}));
});
test('data table search, sorting, pagination and row updates work without executing HTML',()=>{
  const {window}=dom(),doc=window.document,host=doc.getElementById('app');
  const component=createDataTable(host,{columns:[{key:'name',label:'Name'}],rows:[{name:'Zed'},{name:'<img src=x onerror=alert(1)>'},{name:'Ana'}],pageSize:1});
  assert.equal(host.querySelector('tbody td').textContent,'Zed');host.querySelector('th button').click();assert.equal(host.querySelectorAll('img').length,0);
  const search=host.querySelector('input');search.value='Ana';search.dispatchEvent(new window.Event('input'));assert.equal(host.querySelector('tbody td').textContent,'Ana');
  component.setRows([]);assert.equal(host.querySelectorAll('tbody tr').length,0);assert.equal(component.getState().page,1);component.destroy();assert.equal(host.children.length,0);window.close();
});
test('tabs expose correct ARIA selection and keyboard focus, including wrap and Home/End',()=>{
  const {window}=dom(),host=window.document.getElementById('app');const tabs=createTabs(host,{tabs:[{label:'One',content:'<unsafe>'},{label:'Two',content:'Content'}]});
  const buttons=host.querySelectorAll('[role=tab]');buttons[0].dispatchEvent(new window.KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true}));
  assert.equal(buttons[1].getAttribute('aria-selected'),'true');assert.equal(window.document.activeElement,buttons[1]);
  buttons[1].dispatchEvent(new window.KeyboardEvent('keydown',{key:'Home',bubbles:true}));assert.equal(buttons[0].tabIndex,0);assert.equal(host.querySelectorAll('unsafe').length,0);assert.throws(()=>tabs.select(7));window.close();
});
test('fields associate labels and errors and report input changes as text',()=>{
  const {window}=dom(),host=window.document.getElementById('app');let value;
  const field=createField(host,{label:'E-mail',onChange:v=>value=v});assert.equal(host.querySelector('label').htmlFor,field.input.id);
  field.input.value='new@example.test';field.input.dispatchEvent(new window.Event('input'));assert.equal(value,'new@example.test');field.setError('<b>Invalid</b>');assert.equal(field.input.getAttribute('aria-invalid'),'true');assert.equal(host.querySelectorAll('b').length,0);window.close();
});
test('permission groups show mixed state, preserve locked leaves and reject cycles/duplicate IDs',()=>{
  const {window}=dom(),host=window.document.getElementById('app');let selection;
  const tree=createPermissionTree(host,{nodes:[{id:'finance',children:[{id:'read'},{id:'delete',disabled:true}]}],selected:['delete'],onChange:v=>selection=v});
  const group=host.querySelector('legend input');assert.equal(group.indeterminate,true);group.click();assert.deepEqual(selection,['read','delete']);group.click();assert.deepEqual(tree.getSelection(),['delete']);
  assert.throws(()=>createPermissionTree(host,{nodes:[{id:'x'},{id:'x'}]}));const cycle={id:'cycle'};cycle.children=[cycle];assert.throws(()=>createPermissionTree(host,{nodes:[cycle]}));window.close();
});
