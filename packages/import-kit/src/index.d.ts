export type RecordData = Record<string, unknown>;
export interface ImportOptions { mapping?: Record<string,string>; keys: string | string[]; required?: string[]; normalize?: Record<string,(value:unknown,source:RecordData,index:number)=>unknown>; validate?: (row:RecordData,index:number)=>string[]; }
export function fingerprint(value: unknown): string;
export function parseCsv(input:string, options?:{delimiter?:string;maxRows?:number;maxCharacters?:number}): Record<string,string>[];
export function previewImport(rows:RecordData[],options:ImportOptions): {rows:RecordData[];invalid:{index:number;issues:string[]}[];duplicates:{index:number;key:string}[];total:number};
export function planImport(existing:RecordData[],incoming:RecordData[],options:{keys:string|string[]}): {key:string;kind:'insert'|'update'|'unchanged';before:RecordData|null;after:RecordData;fingerprint:string}[];
