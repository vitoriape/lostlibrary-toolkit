import {runProfile} from '@lostlibrary/windows-profile';
const profile = {schemaVersion:1,name:'Workstation',
  installers:[{id:'Google.Chrome'}],settings:{darkApps:true}};
const report = await runProfile(profile,{}); // dryRun defaults to true
console.log(report.results.map(item=>item.status)); // ['planned','planned']
