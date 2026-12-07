export function filterRows<T extends Record<string,unknown>>(rows:T[],query:string,fields:string[]):T[];
export function paginate<T>(rows:T[],options?:{page?:number;pageSize?:number}):{items:T[];page:number;pageCount:number;total:number};
export interface Column<T> {key:string;label?:string;format?:(value:unknown,row:T)=>unknown;}
export function createDataTable<T extends Record<string,unknown>>(container:HTMLElement,options:{columns:Column<T>[];rows?:T[];pageSize?:number;label?:string}):{setRows(rows:T[]):void;getState():{page:number;query:string;sort:string|null;direction:number};destroy():void};
export function createTabs(container:HTMLElement,options:{tabs:{label:string;content:string|Node}[];label?:string}):{select(index:number):void;destroy():void};
export function createField(container:HTMLElement,options:{label:string;value?:string;type?:'text'|'email'|'date'|'number'|'search'|'password';onChange?:(value:string)=>void}):{element:HTMLDivElement;input:HTMLInputElement;setError(message?:string):void;destroy():void};
export interface PermissionNode {id:string;label?:string;disabled?:boolean;children?:PermissionNode[];}
export function createPermissionTree(container:HTMLElement,options:{nodes:PermissionNode[];selected?:string[];onChange?:(selected:string[])=>void}):{getSelection():string[];destroy():void};
