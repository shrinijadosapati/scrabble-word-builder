function parseArguments(argv) {
  const result = {};

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];

    if (token.startsWith('--rack=')) {
      result.rack = token.split('=')[1];
      continue;
    }

    if (token === '--rack') {
      result.rack = argv[index + 1];
      index += 1;
      continue;
    }

    if (token.startsWith('--word=')) {
      result.word = token.split('=')[1];
      continue;
    }

    if (token === '--word') {
      result.word = argv[index + 1];
      index += 1;
    }
  }

  return result;
}

module.exports = {
  parseArguments,
};
