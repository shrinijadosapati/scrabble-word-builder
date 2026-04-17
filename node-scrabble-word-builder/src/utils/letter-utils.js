function toFrequencyMap(text) {
  const frequency = new Map();

  for (const character of text) {
    frequency.set(character, (frequency.get(character) || 0) + 1);
  }

  return frequency;
}

function canBuildFromAvailableLetters(candidateFrequency, availableFrequency) {
  for (const [letter, neededCount] of candidateFrequency.entries()) {
    if ((availableFrequency.get(letter) || 0) < neededCount) {
      return false;
    }
  }

  return true;
}

function respectsTileDistribution(frequency, letterMetadata) {
  for (const [letter, count] of frequency.entries()) {
    const metadata = letterMetadata.get(letter);

    if (!metadata || count > metadata.count) {
      return false;
    }
  }

  return true;
}

module.exports = {
  toFrequencyMap,
  canBuildFromAvailableLetters,
  respectsTileDistribution,
};
