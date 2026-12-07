export interface Scope {module:string;action:string;company?:string;}
export interface Grant {module:string;actions:string[];companies?:string[];}
export interface Principal {active:boolean;admin?:boolean;grants?:Grant[];denies?:Grant[];}
export function authorize(principal:Principal|null|undefined,request:Scope):{allowed:boolean;reason:'inactive'|'explicit-deny'|'administrator'|'grant'|'no-grant'};
export function hasAccess(principal:Principal|null|undefined,request:Scope):boolean;
export function filterAccessible<T>(principal:Principal|null|undefined,resources:T[],scopeOf:(resource:T)=>Scope):T[];
