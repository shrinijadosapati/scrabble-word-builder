const { loadDictionary, loadLetterMetadata } = require('./io/asset-loader');
const { parseArguments } = require('./cli/argument-parser');
const ScrabbleService = require('./core/scrabble-service');
const InvalidInputError = require('./errors/invalid-input-error');
const { startHttpServer } = require('./api/http-server');

const dictionary = loadDictionary();
const letterMetadata = loadLetterMetadata();
const scrabbleService = new ScrabbleService(dictionary, letterMetadata);
const command = process.argv[2] || 'cli';

if (command === 'api') {
  const port = Number(process.env.PORT || 3000);
  startHttpServer(scrabbleService, port);
} else {
  try {
    const request = parseArguments(process.argv.slice(3));
    const response = scrabbleService.findBestWord(request);
    console.log(JSON.stringify(response, null, 2));
  } catch (error) {
    if (error instanceof InvalidInputError) {
      console.error(JSON.stringify({ message: error.message }, null, 2));
      process.exitCode = 1;
    } else {
      console.error(JSON.stringify({ message: 'Unexpected application error.', detail: error.message }, null, 2));
      process.exitCode = 1;
    }
  }
}
