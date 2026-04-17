const { validateRequest } = require('./input-validator');
const { scoreWord } = require('./word-scorer');
const {
  toFrequencyMap,
  canBuildFromAvailableLetters,
  respectsTileDistribution,
} = require('../utils/letter-utils');


class ScrabbleService {
  
  constructor(dictionary, letterMetadata) {
    this.dictionaryWords = dictionary.dictionaryWords;
    this.dictionarySet = dictionary.dictionarySet;
    this.letterMetadata = letterMetadata;
  }

  findBestWord(request) {
    validateRequest(request, this.letterMetadata);

    const normalizedRack = request.rack.trim().toUpperCase();
    const normalizedBoardWord = (request.word || '').trim().toUpperCase();
    const availableLetters = normalizedRack + normalizedBoardWord;
    const availableFrequency = toFrequencyMap(availableLetters);

    let bestWord = null;
    let bestScore = -1;

    for (const candidate of this.dictionaryWords) {
      if (candidate.length < 2 || candidate.length > 15) {
        continue;
      }

      const candidateFrequency = toFrequencyMap(candidate);

      if (!canBuildFromAvailableLetters(candidateFrequency, availableFrequency)) {
        continue;
      }

      if (!respectsTileDistribution(candidateFrequency, this.letterMetadata)) {
        continue;
      }

      const candidateScore = scoreWord(candidate, this.letterMetadata);

      if (
        candidateScore > bestScore ||
        (candidateScore === bestScore && bestWord !== null && candidate.localeCompare(bestWord) < 0) ||
        (candidateScore === bestScore && bestWord === null)
      ) {
        bestWord = candidate;
        bestScore = candidateScore;
      }
    }

    if (!bestWord) {
      return {
        rack: normalizedRack,
        boardWord: normalizedBoardWord || null,
        bestWord: null,
        score: null,
        message: 'No valid dictionary word can be formed from the supplied letters.',
      };
    }

    return {
      rack: normalizedRack,
      boardWord: normalizedBoardWord || null,
      bestWord,
      score: bestScore,
      message: 'Success',
    };
  }
}

module.exports = ScrabbleService;
