export interface Installer {id:string;version?:string;scope?:'user'|'machine';}
export interface Profile {schemaVersion:1;name:string;installers?:Installer[];settings?:{darkApps?:boolean;darkSystem?:boolean;accentColor?:string;taskbarSearch?:'hidden'|'icon'|'box'};}
export interface Inventory {apps?:Record<string,{version?:string}>;settings?:Record<string,unknown>;}
export interface Adapter {install?:(item:Installer,options:{signal?:AbortSignal})=>Promise<{verified?:boolean}|void>|{verified?:boolean}|void;configure?:(setting:{key:string;value:unknown},options:{signal?:AbortSignal})=>Promise<{verified?:boolean}|void>|{verified?:boolean}|void;}
export function validateProfile(input:unknown):Required<Profile>;
export function planProfile(profile:Profile,inventory?:Inventory):{profile:string;actions:{id:string;type:'install'|'setting';desired:Installer|{key:string;value:unknown};current:unknown}[]};
export function runProfile(profile:Profile,inventory:Inventory,adapter?:Adapter,options?:{dryRun?:boolean;continueOnError?:boolean;signal?:AbortSignal}):Promise<{profile:string;dryRun:boolean;successful:boolean;results:{id:string;status:'cancelled'|'skipped'|'planned'|'applied'|'pending'|'failed';message?:string}[]}>;
