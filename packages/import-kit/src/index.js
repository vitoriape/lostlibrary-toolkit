import {createHash} from 'node:crypto';

function canonical(value, seen = new Set()) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return JSON.stringify(value);
  if (typeof value === 'number' && Number.isFinite(value)) return JSON.stringify(value);
  if (typeof value !== 'object' || seen.has(value)) throw new TypeError('Use finite JSON values without cycles.');
  if (!Array.isArray(value) && ![Object.prototype, null].includes(Object.getPrototypeOf(value))) throw new TypeError('Use plain records.');
  seen.add(value);
  const result = Array.isArray(value)
    ? `[${Array.from(value, item => canonical(item, seen)).join(',')}]`
    : `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key], seen)}`).join(',')}}`;
  seen.delete(value);
  return result;
}
export function fingerprint(value) { return createHash('sha256').update(canonical(value)).digest('hex'); }

export function parseCsv(input, {delimiter = ',', maxRows = 100000, maxCharacters = 10000000} = {}) {
  if (typeof input !== 'string' || input.length > maxCharacters) throw new TypeError('CSV input is missing or too large.');
  if (typeof delimiter !== 'string' || delimiter.length !== 1 || /["\r\n]/.test(delimiter)) throw new TypeError('Invalid delimiter.');
  if (!Number.isSafeInteger(maxRows) || maxRows < 1 || !Number.isSafeInteger(maxCharacters) || maxCharacters < 0) throw new TypeError('Invalid row limit.');
  const text = input.replace(/^\uFEFF/, ''), rows = [];
  let row = [], field = '', quoted = false, closed = false, touched = false;
  const endField = () => { row.push(field); field = ''; closed = false; };
  const endRow = () => {
    endField();
    if (touched) rows.push(row);
    if (rows.length > maxRows + 1) throw new RangeError('CSV row limit exceeded.');
    row = []; touched = false;
  };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') { quoted = false; closed = true; }
      else field += c;
      continue;
    }
    if (closed && c !== delimiter && c !== '\r' && c !== '\n') throw new SyntaxError('Unexpected text after a quoted field.');
    if (c === '"') {
      if (field || closed) throw new SyntaxError('Quote inside an unquoted field.');
      quoted = true; touched = true;
    } else if (c === delimiter) { touched = true; endField(); }
    else if (c === '\r' || c === '\n') { if (c === '\r' && text[i + 1] === '\n') i++; endRow(); }
    else { field += c; touched = true; }
  }
  if (quoted) throw new SyntaxError('Unclosed quoted field.');
  if (touched || row.length || field || closed) endRow();
  if (!rows.length) return [];
  const headers = rows.shift();
  if (headers.some(name => !name.trim()) || new Set(headers).size !== headers.length) throw new SyntaxError('CSV headers must be nonempty and unique.');
  return rows.map((values, index) => {
    if (values.length !== headers.length) throw new SyntaxError(`CSV row ${index + 2} has ${values.length} columns; expected ${headers.length}.`);
    return Object.fromEntries(headers.map((header, i) => [header, values[i]]));
  });
}
function keyOf(row, keys) {
  const fields = typeof keys === 'string' ? [keys] : keys;
  if (!Array.isArray(fields) || !fields.length || fields.some(key => typeof key !== 'string' || !key)) throw new TypeError('Specify key fields.');
  const values = fields.map(key => Object.hasOwn(row, key) ? row[key] : undefined);
  if (values.some(value => value === null || value === undefined || value === '')) throw new TypeError('Missing record key.');
  return canonical(values);
}
export function previewImport(rows, {mapping, keys, required = [], normalize = {}, validate = () => []} = {}) {
  if (!Array.isArray(rows) || !Array.isArray(required) || typeof validate !== 'function') throw new TypeError('Invalid import configuration.');
  const accepted = [], invalid = [], duplicates = [], groups = new Map();
  rows.forEach((source, index) => {
    try {
      if (!source || typeof source !== 'object' || Array.isArray(source)) throw new TypeError('Expected a source record.');
      const pairs = mapping ? Object.entries(mapping) : Object.keys(source).map(key => [key, key]);
      const row = Object.fromEntries(pairs.map(([target, field]) => {
        const value = Object.hasOwn(source, field) ? source[field] : null;
        return [target, Object.hasOwn(normalize, target) ? normalize[target](value, source, index) : value];
      }));
      const issues = required.filter(key => !Object.hasOwn(row, key) || row[key] === null || row[key] === undefined || String(row[key]).trim() === '').map(key => `Required field: ${key}`);
      const extra = validate(row, index);
      if (!Array.isArray(extra)) throw new TypeError('Validation must return an array of messages.');
      issues.push(...extra.map(String));
      if (issues.length) { invalid.push({index, issues}); return; }
      const key = keyOf(row, keys);
      canonical(row);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({index, row, key});
    } catch (error) { invalid.push({index, issues:[error.message]}); }
  });
  for (const entries of groups.values()) {
    if (entries.length > 1) duplicates.push(...entries.map(({index, key}) => ({index, key})));
    else accepted.push(entries[0]);
  }
  accepted.sort((a, b) => a.index - b.index);
  return {rows:accepted.map(entry => entry.row), invalid, duplicates, total:rows.length};
}
export function planImport(existing, incoming, {keys} = {}) {
  const map = new Map();
  for (const row of existing) {
    const key = keyOf(row, keys);
    if (map.has(key)) throw new TypeError('Duplicate existing key.');
    map.set(key, row);
  }
  const seen = new Set();
  return incoming.map(row => {
    const key = keyOf(row, keys);
    if (seen.has(key)) throw new TypeError('Duplicate incoming key; resolve the preview first.');
    seen.add(key);
    const before = map.get(key);
    const after = before ? {...before, ...row} : row;
    return {key, kind:!before ? 'insert' : canonical(before) === canonical(after) ? 'unchanged' : 'update',
      before:before ? structuredClone(before) : null, after:structuredClone(after), fingerprint:fingerprint(after)};
  });
}
