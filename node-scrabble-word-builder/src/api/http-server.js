const http = require('node:http');
const InvalidInputError = require('../errors/invalid-input-error');

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';

    request.on('data', (chunk) => {
      body += chunk;
    });

    request.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(new InvalidInputError('Request body must be valid JSON.'));
      }
    });

    request.on('error', reject);
  });
}

function writeJson(response, statusCode, payload) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload, null, 2));
}


function startHttpServer(scrabbleService, port = 3000) {
  const server = http.createServer(async (request, response) => {
    try {
      if (request.method === 'GET' && request.url === '/health') {
        writeJson(response, 200, {
          status: 'UP',
          service: 'scrabble-word-builder',
        });
        return;
      }

      if (request.method === 'POST' && request.url === '/api/v1/scrabble/best-word') {
        const payload = await readJsonBody(request);
        const result = scrabbleService.findBestWord(payload);
        writeJson(response, 200, result);
        return;
      }

      writeJson(response, 404, {
        message: 'Route not found.',
      });
    } catch (error) {
      if (error instanceof InvalidInputError) {
        writeJson(response, 400, {
          message: error.message,
        });
        return;
      }

      writeJson(response, 500, {
        message: 'Unexpected server error.',
        detail: error.message,
      });
    }
  });

  server.listen(port, () => {
    console.log(`Scrabble Word Builder API is running on http://localhost:${port}`);
  });

  return server;
}

module.exports = {
  startHttpServer,
};
