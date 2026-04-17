function scoreWord(word, letterMetadata) {
  let total = 0;

  for (const character of word) {
    total += letterMetadata.get(character).score;
  }

  return total;
}

module.exports = {
  scoreWord,
};
