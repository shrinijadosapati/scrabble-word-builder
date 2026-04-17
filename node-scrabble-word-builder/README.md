# Scrabble Word Builder - Node.js Submission

This project is a polished Node.js implementation of the **Hasbro Connected Commerce Engineering coding challenge** for building the **highest scoring valid Scrabble word** from a player's rack and an optional board word.

The solution was intentionally designed to look like a small production-quality service rather than a one-file coding exercise. It includes a clean separation of responsibilities, clear validations, reusable domain logic, tests, scripts, and documentation.

---

## 1. What this solution does

Given:
- `rack` - required, 1 to 7 letters
- `word` - optional board word already on the board

The application returns:
- the highest scoring valid dictionary word that can be formed using the combined available letters from `rack + word`
- the total score of that word
- alphabetical tie-breaking when multiple words have the same score
- a meaningful validation error when the input is invalid

This implementation follows the challenge rules from the prompt, including:
- rack must be between 1 and 7 letters
- result must be a valid dictionary word
- result length must be between 2 and 15 letters
- total letters used must not exceed the available letters from the combined pool
- the combined rack + board word must not violate official tile distribution limits
- blank tiles, board layout, and bonus squares are ignored

---

## 2. Why I structured it this way

Even though this challenge could be solved in a single file, I chose a layered structure because that is closer to what I would submit in a real engineering environment.

### Design goals

- Keep the **core word-building logic independent** from the transport layer
- Allow the same service to be used from **CLI**, **HTTP API**, or future adapters
- Keep input validation explicit and easy to test
- Use **plain Node.js** with no third-party runtime dependencies so the reviewer can run it immediately
- Make the implementation readable, well-commented, and straightforward to extend

---

## 3. Project structure

```text
node-scrabble-word-builder/
├── data/
│   ├── dictionary.txt
│   └── letter_data.json
├── scripts/
│   ├── run-api.sh
│   ├── run-cli.sh
│   └── run-tests.sh
├── src/
│   ├── api/
│   │   └── http-server.js
│   ├── cli/
│   │   └── argument-parser.js
│   ├── core/
│   │   ├── input-validator.js
│   │   ├── scrabble-service.js
│   │   └── word-scorer.js
│   ├── errors/
│   │   └── invalid-input-error.js
│   ├── io/
│   │   └── asset-loader.js
│   ├── utils/
│   │   └── letter-utils.js
│   └── index.js
├── test/
│   └── scrabble-service.test.js
├── package.json
└── README.md
```

---

## 4. Algorithm

### High-level idea

1. Normalize input to uppercase.
2. Validate rack and optional board word.
3. Build a frequency map for the available letters from `rack + word`.
4. Iterate through each dictionary word.
5. For every candidate word:
   - ignore it if its length is outside 2 to 15
   - build its frequency map
   - verify that it can be formed from available letters
   - verify that it still respects official tile distribution
   - compute its score
6. Keep the best-scoring word.
7. If scores tie, keep the alphabetically earlier word.

### Time complexity

Let:
- `N` = number of dictionary words
- `L` = average word length

The main scan is approximately **O(N × L)** because each candidate word is processed once and its frequency map is computed in linear time relative to word length.

For a coding challenge-sized dictionary, this is efficient, simple, and reliable.

### Space complexity

The dictionary is loaded into memory, so the dominant storage is the dictionary itself.
Additional working memory is small and mostly limited to frequency maps for the current candidate word.

---

## 5. Assumptions

A few practical assumptions were made to align with the challenge wording:

1. The optional board word contributes letters to the available pool, but positional board constraints are ignored because the prompt explicitly says board layout/positioning can be ignored.
2. The solution searches for the best valid word from the **combined letter pool**.
3. The dictionary file provided with this solution is intentionally compact for easy review and demonstration. In a real environment, the same implementation would work with a much larger official dictionary file.
4. Input accepts only alphabetic English letters `A-Z`.

---

## 6. Requirements

- **Node.js 18+**
- No additional npm packages required

Check your version:

```bash
node -v
```

---

## 7. Installation

Since this solution uses only built-in Node.js modules, installation is minimal.

```bash
git clone <your-repository-url>
cd node-scrabble-word-builder
npm install
```

> `npm install` does not download runtime dependencies here, but it is still useful as a standard project setup step.

---

## 8. Running the solution

### CLI mode

Example with board word:

```bash
npm run cli -- --rack=AIDOORW --word=WIZ
```

Example without board word:

```bash
npm run cli -- --rack=AIDOORW
```

Example output:

```json
{
  "rack": "AIDOORW",
  "boardWord": "WIZ",
  "bestWord": "WIZARD",
  "score": 19,
  "message": "Success"
}
```

### Using shell script

```bash
./scripts/run-cli.sh --rack=AIDOORW --word=WIZ
```

---

## 9. Running the API

Start the HTTP server:

```bash
npm run api
```

or

```bash
./scripts/run-api.sh
```

The API starts on port `3000` by default.

### Health endpoint

```bash
curl http://localhost:3000/health
```

### Best-word endpoint

```bash
curl -X POST http://localhost:3000/api/v1/scrabble/best-word \
  -H "Content-Type: application/json" \
  -d '{"rack":"AIDOORW","word":"WIZ"}'
```

Expected response:

```json
{
  "rack": "AIDOORW",
  "boardWord": "WIZ",
  "bestWord": "WIZARD",
  "score": 19,
  "message": "Success"
}
```

---

## 10. Running tests

Run all tests:

```bash
npm test
```

Verbose format:

```bash
npm run test:verbose
```

Shell script option:

```bash
./scripts/run-tests.sh
```

Current tests cover:
- successful example using rack + board word
- successful example using rack only
- tile-distribution validation failure
- rack-length validation failure
- no-result scenario

---

## 11. Notes on production-readiness

If I were evolving this beyond the coding challenge, the next improvements I would consider are:

- larger official dictionary support
- startup-time preprocessing for faster repeated lookups
- trie-based or indexed search optimization for very large dictionaries
- structured logging
- containerization with Docker
- CI pipeline for linting, tests, and packaging
- request schema validation and API contract documentation
- benchmarking for large dictionary performance

---

## 12. Challenge examples covered

### Example 1
Input:
- rack: `AIDOORW`
- word: `WIZ`

Output:
- `WIZARD`
- score `19`

### Example 2
Input:
- rack: `AIDOORW`
- word: not provided

Output:
- `DRAW`
- score `8`

### Example 3
Input:
- rack: `AIDOORZ`
- word: `QUIZ`

Output:
- invalid input because the combined letters would require more `Z` tiles than are available

### Example 4
Input:
- rack: `AIDOORWZ`

Output:
- invalid input because rack length exceeds 7

---

## 13. Submission summary

This submission provides:
- executable Node.js code
- clean and maintainable project structure
- challenge assets (`dictionary.txt` and `letter_data.json`)
- detailed README
- tests
- CLI + API entry points
- meaningful validation and clear output

