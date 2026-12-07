import {parseCsv,previewImport,planImport} from '@lostlibrary/import-kit';
import {validateDataset,required} from '@lostlibrary/data-quality';
import {authorize} from '@lostlibrary/access-core';
import {defineLayout,createFile} from '@lostlibrary/finance-files';
import {createDataTable,createTabs,createField,createPermissionTree} from '@lostlibrary/admin-ui';
import {runProfile,type Profile} from '@lostlibrary/windows-profile';
import {createVirtualBoxClient} from '@lostlibrary/vm-lab';
const rows=previewImport(parseCsv('id\n001'),{keys:'id'}).rows;
planImport([],rows,{keys:'id'});validateDataset(rows,[required('id')]);
authorize({active:true},{module:'finance',company:'A',action:'read'});
const layout=defineLayout(12,[{name:'id',offset:0,length:4,type:'digits'},{name:'amount',offset:4,length:8,type:'money'}]);
createFile([{id:'1',amount:'1.00'}],layout,{idField:'id',amountField:'amount'});
createDataTable(document.body,{columns:[{key:'id'}],rows});
createTabs(document.body,{tabs:[{label:'A',content:'A'}]});createField(document.body,{label:'Name'});
createPermissionTree(document.body,{nodes:[{id:'read'}]});
const profile:Profile={schemaVersion:1,name:'Test',settings:{darkApps:true}};runProfile(profile,{});
createVirtualBoxClient({execute:async()=>({stdout:'VMState="running"'})}).info('Test');
// @ts-expect-error unknown settings are not accepted
const invalid:Profile={schemaVersion:1,name:'Bad',settings:{runPowerShell:'no'}};
// @ts-expect-error requests require an action
authorize({active:true},{module:'finance'});
// @ts-expect-error field types are constrained
createField(document.body,{label:'Bad',type:'script'});
void invalid;
