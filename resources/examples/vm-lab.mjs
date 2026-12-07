import {createVirtualBoxClient} from '@lostlibrary/vm-lab';
// A deterministic example adapter: no VirtualBox process is started.
const client = createVirtualBoxClient({execute:async()=>({stdout:'name="Lab"\nVMState="running"\n'})});
console.log((await client.diagnose('Lab')).state); // running
// Real use: createVirtualBoxClient({executable:'/absolute/path/to/VBoxManage'}).
// Only explicit client method calls invoke VBoxManage.
