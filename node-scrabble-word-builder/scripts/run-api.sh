#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-3000}" node src/index.js api
