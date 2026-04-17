const test = require('node:test');
const assert = require('node:assert/strict');

const { loadDictionary, loadLetterMetadata, resolveProjectPath } = require('../src/io/asset-loader');
const ScrabbleService = require('../src/core/scrabble-service');
const InvalidInputError = require('../src/errors/invalid-input-error');

const dictionary = loadDictionary(resolveProjectPath('data', 'dictionary.txt'));
const letterMetadata = loadLetterMetadata(resolveProjectPath('data', 'letter_data.json'));
const service = new ScrabbleService(dictionary, letterMetadata);

test('returns WIZARD for rack AIDOORW and board word WIZ', () => {
  const result = service.findBestWord({ rack: 'AIDOORW', word: 'WIZ' });

  assert.equal(result.bestWord, 'WIZARD');
  assert.equal(result.score, 19);
});

test('returns DRAW for rack AIDOORW when no board word is provided', () => {
  const result = service.findBestWord({ rack: 'AIDOORW' });

  assert.equal(result.bestWord, 'DRAW');
  assert.equal(result.score, 8);
});

test('throws when rack and board word exceed tile distribution', () => {
  assert.throws(
    () => service.findBestWord({ rack: 'AIDOORZ', word: 'QUIZ' }),
    InvalidInputError
  );
});

test('throws when rack length exceeds seven letters', () => {
  assert.throws(
    () => service.findBestWord({ rack: 'AIDOORWZ' }),
    InvalidInputError
  );
});

test('returns friendly no-result response when nothing valid can be built', () => {
  const result = service.findBestWord({ rack: 'Q' });

  assert.equal(result.bestWord, null);
  assert.equal(result.score, null);
  assert.match(result.message, /No valid dictionary word/i);
});
