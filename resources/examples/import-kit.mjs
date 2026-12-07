import {parseCsv, previewImport, planImport} from '@lostlibrary/import-kit';
const source = parseCsv('ID;Nome\n001;Loja A\n', {delimiter:';'});
const preview = previewImport(source, {mapping:{id:'ID',name:'Nome'},keys:'id',required:['name']});
const plan = planImport([], preview.rows, {keys:'id'});
console.log(plan[0].kind); // insert
