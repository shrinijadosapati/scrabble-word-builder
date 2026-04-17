const InvalidInputError = require('../errors/invalid-input-error');
const { toFrequencyMap, respectsTileDistribution } = require('../utils/letter-utils');

function validateRequest(request, letterMetadata) {
  if (!request || typeof request.rack !== 'string') {
    throw new InvalidInputError('rack is required and must be a string.');
  }

  if (request.word !== undefined && request.word !== null && typeof request.word !== 'string') {
    throw new InvalidInputError('word must be a string when provided.');
  }

  const normalizedRack = request.rack.trim().toUpperCase();
  const normalizedBoardWord = (request.word || '').trim().toUpperCase();

  if (normalizedRack.length < 1 || normalizedRack.length > 7) {
    throw new InvalidInputError('rack must contain between 1 and 7 letters.');
  }

  if (!/^[A-Z]+$/.test(normalizedRack)) {
    throw new InvalidInputError('rack must contain letters A-Z only.');
  }

  if (normalizedBoardWord.length > 0 && !/^[A-Z]+$/.test(normalizedBoardWord)) {
    throw new InvalidInputError('word must contain letters A-Z only when provided.');
  }

  const combinedFrequency = toFrequencyMap(normalizedRack + normalizedBoardWord);

  if (!respectsTileDistribution(combinedFrequency, letterMetadata)) {
    throw new InvalidInputError(
      'The combined letters from rack and board word exceed the official tile availability.'
    );
  }
}

module.exports = {
  validateRequest,
};
