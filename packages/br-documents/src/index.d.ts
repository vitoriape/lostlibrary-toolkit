export type DocumentType = 'cpf' | 'cnpj';
export interface DocumentOptions { type?: DocumentType | 'auto'; }
export function normalizeDocument(value: string | null | undefined): string;
export function validateCpf(value: unknown): boolean;
export function validateCnpj(value: unknown): boolean;
export function validateDocument(value: unknown, options?: DocumentOptions): boolean;
export function getDocumentType(value: unknown): DocumentType | null;
export function formatCpf(value: string | null | undefined): string;
export function formatCnpj(value: string | null | undefined): string;
export function formatDocument(value: string | null | undefined, options?: DocumentOptions): string;
