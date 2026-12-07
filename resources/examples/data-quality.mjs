import {required, unique, totalEquals, validateDataset} from '@lostlibrary/data-quality';
const report = validateDataset([{id:'001',amount:'0.10'},{id:'002',amount:'0.20'}],
  [required('id'),unique('id'),totalEquals('amount','0.30')]);
console.log(report.valid); // true
