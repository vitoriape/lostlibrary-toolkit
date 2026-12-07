const fields = value => typeof value === 'string' ? [value] : value;
function checkedFields(value) {
  const result = fields(value);
  if (!Array.isArray(result) || !result.length || result.some(key => typeof key !== 'string' || !key)) throw new TypeError('Specify field names.');
  return result;
}
const absent = value => value === null || value === undefined || (typeof value === 'string' && !value.trim());
function iso(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value + 'T00:00:00Z')) && new Date(value + 'T00:00:00Z').toISOString().slice(0,10) === value;
}
export function toMinorUnits(value) {
  if (!['string','number'].includes(typeof value) || (typeof value === 'number' && !Number.isFinite(value))) throw new TypeError('Expected a finite decimal value.');
  const text = String(value);
  if (!/^-?\d+(?:\.\d{1,2})?$/.test(text)) throw new TypeError('Use a decimal amount with at most two places.');
  const negative = text.startsWith('-'), [whole, fraction = ''] = text.replace(/^-/, '').split('.');
  return (BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'))) * (negative ? -1n : 1n);
}
export const required = field => ({kind:'required', fields:checkedFields(field)});
export const unique = field => ({kind:'unique', fields:checkedFields(field)});
export function references(field, values) {
  if (!Array.isArray(values)) throw new TypeError('Reference values must be an array.');
  const names = checkedFields(field);
  const tuples = values.map(value => names.length === 1 ? [value] : value);
  if (tuples.some(value => !Array.isArray(value) || value.length !== names.length)) throw new TypeError('Reference tuple width differs.');
  return {kind:'references', fields:names, values:tuples};
}
export function dateRange(field, {min, max} = {}) {
  if ((min && !iso(min)) || (max && !iso(max)) || (min && max && min > max)) throw new TypeError('Invalid date bounds.');
  return {kind:'dateRange', fields:checkedFields(field), min, max};
}
export const dateOrder = (start, end) => ({kind:'dateOrder', fields:checkedFields([start,end])});
export const totalEquals = (field, expected) => ({kind:'total', fields:checkedFields(field), expected:toMinorUnits(expected).toString()});
export function validateDataset(rows, rules) {
  if (!Array.isArray(rows) || rows.some(row => !row || typeof row !== 'object' || Array.isArray(row)) || !Array.isArray(rules)) throw new TypeError('Expected records and rules.');
  const issues = [];
  rules.forEach((rule, ruleIndex) => {
    if (!['required','unique','references','dateRange','dateOrder','total'].includes(rule?.kind)) throw new TypeError('Unknown quality rule.');
    const names = checkedFields(rule.fields), buckets = new Map();
    const report = (index, message) => issues.push({rule:ruleIndex, kind:rule.kind, row:index, fields:[...names], message});
    const referenceSet = rule.kind === 'references' ? new Set(rule.values.map(value => JSON.stringify(value))) : null;
    let total = 0n, invalidAmount = false;
    rows.forEach((row, index) => {
      const values = names.map(key => Object.hasOwn(row, key) ? row[key] : undefined);
      if (rule.kind === 'required') { if (values.some(absent)) report(index, 'Required value is missing.'); return; }
      if (rule.kind === 'total') {
        try { total += toMinorUnits(values[0]); } catch { invalidAmount = true; report(index, 'Invalid decimal amount.'); }
        return;
      }
      if (values.some(absent)) return;
      if (rule.kind === 'unique') {
        const key = JSON.stringify(values);
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(index);
      } else if (rule.kind === 'references' && !referenceSet.has(JSON.stringify(values))) report(index, 'Referenced key does not exist.');
      else if (rule.kind === 'dateRange' && values.some(value => !iso(value) || (rule.min && value < rule.min) || (rule.max && value > rule.max))) report(index, 'Invalid or out-of-range ISO date.');
      else if (rule.kind === 'dateOrder' && (!iso(values[0]) || !iso(values[1]) || values[0] > values[1])) report(index, 'Start must be on or before end.');
    });
    if (rule.kind === 'unique') for (const indexes of buckets.values()) if (indexes.length > 1) indexes.forEach(index => report(index, 'Duplicate key.'));
    if (rule.kind === 'total' && !invalidAmount && total !== BigInt(rule.expected)) report(null, `Total ${total} minor units differs from expected ${rule.expected}.`);
  });
  return {valid:issues.length === 0, rowCount:rows.length, issues};
}
