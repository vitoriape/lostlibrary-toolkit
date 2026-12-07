export interface Field {name:string;offset:number;length:number;type:'text'|'digits'|'money';required?:boolean;}
export interface Layout {readonly length:number;readonly fields:readonly Readonly<Field>[];}
export interface Controls {idField:string;amountField:string;expectedTotal?:string|number;}
export function moneyToMinor(value:string|number):bigint;
export function defineLayout(length:number,fields:Field[]):Layout;
export function encodeRecord(record:Record<string,unknown>,layout:Layout):string;
export function decodeRecord(text:string,layout:Layout):Record<string,string|null>;
export function reconcile(records:Record<string,unknown>[],controls:Controls):{count:number;totalMinor:string};
export function createFile(records:Record<string,unknown>[],layout:Layout,controls:Controls):{text:string;sha256:string;count:number;totalMinor:string};
export function verifyChecksum(content:string|Uint8Array,expected:string):boolean;
