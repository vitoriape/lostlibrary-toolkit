import {defineLayout,createFile,verifyChecksum} from '@lostlibrary/finance-files';
const layout = defineLayout(12,[{name:'id',offset:0,length:4,type:'digits'},
  {name:'amount',offset:4,length:8,type:'money'}]);
const file = createFile([{id:'1',amount:'12.34'}],layout,
  {idField:'id',amountField:'amount',expectedTotal:'12.34'});
console.log(verifyChecksum(file.text,file.sha256)); // true
