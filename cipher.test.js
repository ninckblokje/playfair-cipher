const test = require('node:test');
const assert = require('node:assert/strict');
const { normalize, makeSquare, preparePlaintext, transform } = require('./cipher.js');

test('normalizes ASCII letters and combines J with I', () => {
  assert.equal(normalize('Jig, 123! ßé'), 'IIG');
  assert.equal(normalize('123!'), '');
});

test('builds a deduplicated key square', () => {
  assert.equal(makeSquare(normalize('Playfair example')), 'PLAYFIREXMBCDGHKNOQSTUVWZ');
  assert.equal(makeSquare(''), 'ABCDEFGHIKLMNOPQRSTUVWXYZ');
});

test('prepares repeated letters and odd-length messages', () => {
  assert.equal(preparePlaintext('BALLOON'), 'BALXLOON');
  assert.equal(preparePlaintext('CAT'), 'CATX');
  assert.equal(preparePlaintext('XX'), 'XQXQ');
  assert.equal(preparePlaintext('X'), 'XQ');
  assert.equal(preparePlaintext(''), '');
});

test('encrypts and decrypts the standard example', () => {
  const square = makeSquare(normalize('playfair example'));
  const plaintext = preparePlaintext(normalize('Hide the gold in the tree stump'));
  const ciphertext = 'BMODZBXDNABEKUDMUIXMMOUVIF';
  assert.equal(transform(plaintext, square, 1), ciphertext);
  assert.equal(transform(ciphertext, square, -1), 'HIDETHEGOLDINTHETREXESTUMP');
});

test('transforms rows, columns, and rectangles in both directions', () => {
  const square = makeSquare('');
  for (const [plaintext, ciphertext] of [
    ['EA', 'AB'],
    ['VA', 'AF'],
    ['AG', 'BF'],
  ]) {
    assert.equal(transform(plaintext, square, 1), ciphertext);
    assert.equal(transform(ciphertext, square, -1), plaintext);
  }
});
