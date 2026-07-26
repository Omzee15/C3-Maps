#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SERVER_DIR="$ROOT_DIR/server"
MOBILE_DIR="$ROOT_DIR/mobile"
SERVER_PORT="${SERVER_PORT:-4100}"
SERVER_PID=""

cleanup() {
  if [[ -n "$SERVER_PID" ]] && kill -0 "$SERVER_PID" >/dev/null 2>&1; then
    echo
    echo "Stopping C3 Maps server..."
    kill "$SERVER_PID" >/dev/null 2>&1 || true
  fi
}

trap cleanup EXIT INT TERM

command_exists() {
  command -v "$1" >/dev/null 2>&1
}

install_deps_if_needed() {
  local dir="$1"
  local name="$2"

  if [[ -d "$dir/node_modules" ]]; then
    return
  fi

  echo "Installing $name dependencies..."
  if command_exists pnpm; then
    (cd "$dir" && pnpm install)
  elif command_exists npm; then
    (cd "$dir" && npm install)
  else
    echo "Could not find pnpm or npm. Install one of them, then run this script again."
    exit 1
  fi
}

port_is_listening() {
  lsof -tiTCP:"$SERVER_PORT" -sTCP:LISTEN >/dev/null 2>&1
}

wait_for_server() {
  for _ in {1..40}; do
    if port_is_listening; then
      return
    fi

    if [[ -n "$SERVER_PID" ]] && ! kill -0 "$SERVER_PID" >/dev/null 2>&1; then
      echo "C3 Maps server exited before it started listening on port $SERVER_PORT."
      exit 1
    fi

    sleep 0.25
  done

  echo "Timed out waiting for C3 Maps server on port $SERVER_PORT."
  exit 1
}

if ! command_exists node; then
  echo "Node.js is required to run this project."
  exit 1
fi

install_deps_if_needed "$SERVER_DIR" "server"
install_deps_if_needed "$MOBILE_DIR" "mobile"

if port_is_listening; then
  echo "C3 Maps server is already running on port $SERVER_PORT."
else
  echo "Starting C3 Maps server on port $SERVER_PORT..."
  (cd "$SERVER_DIR" && node index.js) &
  SERVER_PID="$!"
  wait_for_server
fi

EXPO_CMD=()

if [[ -x "$MOBILE_DIR/node_modules/.bin/expo" ]]; then
  EXPO_CMD=("$MOBILE_DIR/node_modules/.bin/expo")
elif command_exists pnpm; then
  EXPO_CMD=(pnpm exec expo)
else
  EXPO_CMD=(npx expo)
fi

echo "Opening C3 Maps in the iOS Simulator..."
cd "$MOBILE_DIR"
"${EXPO_CMD[@]}" start --ios
