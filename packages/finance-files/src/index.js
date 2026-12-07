import {createHash} from 'node:crypto';
export function moneyToMinor(value) {
  if (!['string','number'].includes(typeof value) || (typeof value === 'number' && !Number.isFinite(value))) throw new TypeError('Expected a finite decimal value.');
  if (!/^\d+(?:\.\d{1,2})?$/.test(String(value))) throw new TypeError('Use a nonnegative decimal amount with at most two places.');
  const [whole, fraction = ''] = String(value).split('.');
  return BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'));
}
const ascii = value => typeof value === 'string' && /^[\x20-\x7e]*$/.test(value);
export function defineLayout(length, fields) {
  if (!Number.isSafeInteger(length) || length < 1 || length > 10000 || !Array.isArray(fields) || !fields.length) throw new TypeError('Invalid layout.');
  const used = new Set(), names = new Set();
  const checked = fields.map(field => {
    if (!field || typeof field.name !== 'string' || !field.name || names.has(field.name) || !Number.isSafeInteger(field.offset) || !Number.isSafeInteger(field.length) || field.offset < 0 || field.length < 1 || field.offset + field.length > length || !['text','digits','money'].includes(field.type)) throw new TypeError('Invalid or duplicate field.');
    names.add(field.name);
    for (let i = field.offset; i < field.offset + field.length; i++) { if (used.has(i)) throw new TypeError('Overlapping layout fields.'); used.add(i); }
    return Object.freeze({name:field.name, offset:field.offset, length:field.length, type:field.type, required:field.required !== false});
  });
  return Object.freeze({length, fields:Object.freeze(checked)});
}
export function encodeRecord(record, layout) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) throw new TypeError('Expected a record.');
  const output = Array(layout.length).fill(' ');
  for (const field of layout.fields) {
    const value = Object.hasOwn(record, field.name) ? record[field.name] : undefined;
    let text;
    if (value === undefined || value === null || value === '') {
      if (field.required) throw new TypeError(`Missing field: ${field.name}`);
      text = ''.padEnd(field.length, ' ');
    } else {
      text = field.type === 'money' ? moneyToMinor(value).toString() : String(value);
      if (!ascii(text) || (field.type === 'digits' && !/^\d+$/.test(text))) throw new TypeError(`Invalid field: ${field.name}`);
      if (text.length > field.length) throw new RangeError(`Field overflow: ${field.name}`);
      text = field.type === 'text' ? text.padEnd(field.length) : text.padStart(field.length, '0');
    }
    for (let i = 0; i < text.length; i++) output[field.offset + i] = text[i];
  }
  return output.join('');
}
export function decodeRecord(text, layout) {
  if (!ascii(text) || text.length !== layout.length) throw new TypeError('Invalid record width or encoding.');
  return Object.fromEntries(layout.fields.map(field => {
    const raw = text.slice(field.offset, field.offset + field.length), trimmed = raw.trim();
    if (!trimmed) {
      if (field.required) throw new TypeError(`Missing field: ${field.name}`);
      return [field.name, null];
    }
    if (field.type !== 'text' && !/^\d+$/.test(raw)) throw new TypeError(`Invalid numeric field: ${field.name}`);
    if (field.type === 'money') { const minor = BigInt(raw); return [field.name, `${minor / 100n}.${String(minor % 100n).padStart(2,'0')}`]; }
    return [field.name, field.type === 'text' ? raw.trimEnd() : raw];
  }));
}
export function reconcile(records, {idField, amountField, expectedTotal} = {}) {
  if (!Array.isArray(records) || !idField || !amountField) throw new TypeError('Specify records, id and amount fields.');
  const ids = new Set(); let total = 0n;
  records.forEach(record => {
    const id = record[idField];
    if (id === undefined || id === null || id === '' || ids.has(String(id))) throw new TypeError('Missing or duplicate financial identity.');
    ids.add(String(id)); total += moneyToMinor(record[amountField]);
  });
  if (expectedTotal !== undefined && total !== moneyToMinor(expectedTotal)) throw new RangeError('Control total differs.');
  return {count:records.length, totalMinor:total.toString()};
}
export function createFile(records, layout, controls) {
  if (!Array.isArray(records) || !records.length) throw new TypeError('At least one record is required.');
  const summary = reconcile(records, controls);
  const identity = layout.fields.find(field => field.name === controls.idField);
  const amount = layout.fields.find(field => field.name === controls.amountField);
  if (!identity || !amount || amount.type !== 'money') throw new TypeError('Controls must identify encoded ID and money fields.');
  const lines = records.map(record => encodeRecord(record, layout));
  const encodedIds = lines.map(line => line.slice(identity.offset, identity.offset + identity.length));
  if (new Set(encodedIds).size !== encodedIds.length) throw new TypeError('Duplicate identity after fixed-width encoding.');
  const text = lines.join('\r\n') + '\r\n';
  return {text, sha256:createHash('sha256').update(text,'ascii').digest('hex'), ...summary};
}
export function verifyChecksum(content, expected) {
  if (typeof expected !== 'string' || !/^[a-f0-9]{64}$/i.test(expected)) return false;
  return createHash('sha256').update(content).digest('hex') === expected.toLowerCase();
}
