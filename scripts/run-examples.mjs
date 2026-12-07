import {JSDOM} from 'jsdom';
for(const name of ['import-kit','data-quality','access-core','finance-files','windows-profile','vm-lab']) await import(`../resources/examples/${name}.mjs`);
const dom = new JSDOM('<!doctype html><div id="records"></div>');
const previous = globalThis.document;
try {globalThis.document = dom.window.document;await import('../resources/examples/admin-ui.mjs');if(!document.querySelector('table tbody tr'))throw new Error('UI example did not render.');}
finally {if(previous===undefined)delete globalThis.document;else globalThis.document=previous;dom.window.close();}
console.log('All examples passed (VM mocked; Windows dry-run).');
