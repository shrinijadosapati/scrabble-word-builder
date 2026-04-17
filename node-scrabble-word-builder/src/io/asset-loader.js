const fs = require('node:fs');
const path = require('node:path');

function resolveProjectPath(...segments) {
  return path.resolve(__dirname, '..', '..', ...segments);
}

function loadDictionary(dictionaryFilePath = resolveProjectPath('data', 'dictionary.txt')) {
  const content = fs.readFileSync(dictionaryFilePath, 'utf8');

  const dictionaryWords = content
    .split(/\r?\n/)
    .map((word) => word.trim().toUpperCase())
    .filter((word) => word.length > 0);

  return {
    dictionarySet: new Set(dictionaryWords),
    dictionaryWords,
  };
}

function loadLetterMetadata(letterDataFilePath = resolveProjectPath('data', 'letter_data.json')) {
  const content = fs.readFileSync(letterDataFilePath, 'utf8');
  const parsed = JSON.parse(content);
  const letterMetadata = new Map();

  if (Array.isArray(parsed)) {
    for (const entry of parsed) {
      letterMetadata.set(String(entry.letter).toUpperCase(), {
        score: Number(entry.score),
        count: Number(entry.count ?? entry.tiles),
      });
    }
  } else {
    for (const [letter, entry] of Object.entries(parsed)) {
      letterMetadata.set(String(letter).toUpperCase(), {
        score: Number(entry.score),
        count: Number(entry.count ?? entry.tiles),
      });
    }
  }

  return letterMetadata;
}

module.exports = {
  resolveProjectPath,
  loadDictionary,
  loadLetterMetadata,
};
