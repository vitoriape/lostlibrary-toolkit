import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeDocument, validateCpf, validateCnpj, validateDocument, getDocumentType, formatCpf, formatCnpj, formatDocument} from '../src/index.js';

test('validates formatted and raw CPF with check digits', () => {
  for (const value of ['52998224725', '529.982.247-25', ' 529.982.247-25 ']) assert.ok(validateCpf(value));
  for (const value of ['', '11111111111', '52998224724', '5299822472', '529982247250', '529@98224725', 'A52998224725', '５２９９８２２４７２５', null, undefined, 52998224725]) assert.equal(validateCpf(value), false);
});

test('supports numeric and alphanumeric CNPJ without losing letters or zeros', () => {
  for (const value of ['11222333000181', '11.222.333/0001-81', '12ABC34501DE35', '12.abc.345/01de-35', '00.000.000/E08G-12']) assert.ok(validateCnpj(value), value);
  for (const value of ['00000000000000', '12ABC34501DE36', '12ABC34501DEAB', '12ÁBC34501DE35', '12ABC34501DE350', '11@222333000181', {}, null, 11222333000181]) assert.equal(validateCnpj(value), false);
});

test('normalization is explicit, idempotent and distinct from validation', () => {
  assert.equal(normalizeDocument(' 12.abc.345/01de-35 '), '12ABC34501DE35');
  assert.equal(normalizeDocument('00.000.000/E08G-12'), '00000000E08G12');
  assert.equal(normalizeDocument(normalizeDocument('12.abc.345/01de-35')), '12ABC34501DE35');
  assert.equal(normalizeDocument(null), '');
  assert.equal(normalizeDocument(undefined), '');
  assert.throws(() => normalizeDocument(123), TypeError);
});

test('detects only valid document types and respects explicit type options', () => {
  assert.equal(getDocumentType('52998224725'), 'cpf');
  assert.equal(getDocumentType('12ABC34501DE35'), 'cnpj');
  assert.equal(getDocumentType('52998224724'), null);
  assert.ok(validateDocument('52998224725'));
  assert.ok(validateDocument('12ABC34501DE35', {type: 'cnpj'}));
  assert.equal(validateDocument('52998224725', {type: 'cnpj'}), false);
  assert.equal(validateDocument('12ABC34501DE35', {type: 'cpf'}), false);
  assert.throws(() => validateDocument('52998224725', {type: 'other'}), RangeError);
});

test('formats partial input, paste, lowercase CNPJ and deletion', () => {
  assert.equal(formatCpf('5299'), '529.9');
  assert.equal(formatCpf('52998224725'), '529.982.247-25');
  assert.equal(formatCnpj('12abc34501de35'), '12.ABC.345/01DE-35');
  assert.equal(formatCnpj('11222333'), '11.222.333');
  assert.equal(formatCnpj('12.ABC.345/01DE-35'), '12.ABC.345/01DE-35');
  assert.equal(formatCnpj('12.ABC.345/01DE-3'), '12.ABC.345/01DE-3');
  assert.equal(formatCnpj('12ABC34501DEXX35'), '12.ABC.345/01DE-35');
  assert.equal(formatDocument('11222333000181'), '11.222.333/0001-81');
  assert.equal(formatDocument('11222', {type: 'cnpj'}), '11.222');
  assert.equal(formatDocument('52998224725'), '529.982.247-25');
  assert.equal(formatDocument(null), '');
  assert.throws(() => formatDocument('123', {type: 'other'}), RangeError);
});

test('format and normalize round trips preserve every valid fixture', () => {
  for (const value of ['52998224725', '11222333000181', '12ABC34501DE35', '00000000E08G12']) {
    assert.equal(normalizeDocument(formatDocument(value)), value);
    assert.ok(validateDocument(formatDocument(value)));
  }
});

test('CNPJ rejects every incorrect numeric verifier combination', () => {
  for (const base of ['112223330001', '12ABC34501DE', '00000000E08G']) {
    const accepted = Array.from({length: 100}, (_, n) => base + String(n).padStart(2, '0')).filter(validateCnpj);
    assert.equal(accepted.length, 1, base);
  }
});
