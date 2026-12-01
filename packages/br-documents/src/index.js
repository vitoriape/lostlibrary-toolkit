/**
 * CPF/CNPJ core includes MIT-licensed contributions (Sinal Business, 2026).
 * Package API and formatting: Vitória Peçanha, 2026. See LICENSE and NOTICE.
 */
const TYPES = new Set(['auto', 'cpf', 'cnpj']);
const repeated = text => /^(.)\1*$/.test(text);

/** Normalize input for storage; this does not establish document validity. */
export function normalizeDocument(value) {
  if (value == null) return '';
  if (typeof value !== 'string') throw new TypeError('Document must be a string.');
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function validateCpf(value) {
  if (typeof value !== 'string' || !/^[\d.\s-]+$/.test(value)) return false;
  const cpf = normalizeDocument(value);
  if (!/^\d{11}$/.test(cpf) || repeated(cpf)) return false;
  const digit = length => {
    const sum = [...cpf.slice(0, length)].reduce((total, c, i) => total + Number(c) * (length + 1 - i), 0);
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };
  return Number(cpf[9]) === digit(9) && Number(cpf[10]) === digit(10);
}

function cnpjDigit(base, weights) {
  const sum = [...base].reduce((total, char, i) => total + (char.charCodeAt(0) - 48) * weights[i], 0);
  const remainder = sum % 11;
  return remainder < 2 ? 0 : 11 - remainder;
}

export function validateCnpj(value) {
  if (typeof value !== 'string' || !/^[A-Za-z\d./\s-]+$/.test(value)) return false;
  const cnpj = normalizeDocument(value);
  if (!/^[A-Z0-9]{12}\d{2}$/.test(cnpj) || repeated(cnpj)) return false;
  const first = cnpjDigit(cnpj.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const second = cnpjDigit(cnpj.slice(0, 12) + first, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return cnpj.slice(12) === `${first}${second}`;
}

function typeOption(type) {
  if (!TYPES.has(type)) throw new RangeError('Type must be auto, cpf or cnpj.');
  return type;
}

export function validateDocument(value, {type = 'auto'} = {}) {
  typeOption(type);
  if (type === 'cpf') return validateCpf(value);
  if (type === 'cnpj') return validateCnpj(value);
  return validateCpf(value) || validateCnpj(value);
}

export function getDocumentType(value) {
  if (validateCpf(value)) return 'cpf';
  if (validateCnpj(value)) return 'cnpj';
  return null;
}

function mask(raw, sizes, separators) {
  let offset = 0;
  return sizes.map((size, i) => {
    const part = raw.slice(offset, offset + size);
    offset += size;
    return part ? (i ? separators[i - 1] : '') + part : '';
  }).join('');
}

/** Progressive, lossy input formatting; validate separately before persistence. */
export function formatCpf(value) {
  const raw = normalizeDocument(value).replace(/\D/g, '').slice(0, 11);
  return mask(raw, [3, 3, 3, 2], ['.', '.', '-']);
}

export function formatCnpj(value) {
  const raw = normalizeDocument(value);
  const cnpj = raw.slice(0, 12) + raw.slice(12).replace(/\D/g, '').slice(0, 2);
  return mask(cnpj, [2, 3, 3, 4, 2], ['.', '.', '/', '-']);
}

export function formatDocument(value, {type = 'auto'} = {}) {
  typeOption(type);
  const raw = normalizeDocument(value);
  const cnpj = type === 'cnpj' || type === 'auto' && (/[A-Z]/.test(raw) || raw.length > 11);
  return cnpj ? formatCnpj(value) : formatCpf(value);
}
