import {createDataTable} from '@lostlibrary/admin-ui';
const container = document.querySelector('#records');
const table = createDataTable(container,{label:'Stores',pageSize:10,
  columns:[{key:'id',label:'Code'},{key:'name',label:'Name'}],
  rows:[{id:'001',name:'Loja A'}]});
// Later: table.setRows(newRows); table.destroy();
