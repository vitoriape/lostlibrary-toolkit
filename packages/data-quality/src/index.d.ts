export type Rule = {kind:'required'|'unique';fields:string[]} | {kind:'references';fields:string[];values:unknown[][]} | {kind:'dateRange';fields:string[];min?:string;max?:string} | {kind:'dateOrder';fields:string[]} | {kind:'total';fields:string[];expected:string};
export function toMinorUnits(value:string|number):bigint;
export function required(fields:string|string[]):Rule;
export function unique(fields:string|string[]):Rule;
export function references(fields:string|string[],values:unknown[]):Rule;
export function dateRange(field:string,options?:{min?:string;max?:string}):Rule;
export function dateOrder(start:string,end:string):Rule;
export function totalEquals(field:string,expected:string|number):Rule;
export function validateDataset(rows:Record<string,unknown>[],rules:Rule[]):{valid:boolean;rowCount:number;issues:{rule:number;kind:Rule['kind'];row:number|null;fields:string[];message:string}[]};
