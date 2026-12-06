#!/bin/sh
set -e

TARGET_DATA_DIR="${DATA_DIR:-/app/data}"
mkdir -p "$TARGET_DATA_DIR"

# Ensure mounted persistent volumes are writable by the non-root nextjs user
if [ "$(id -u)" = "0" ]; then
  chown -R nextjs:nodejs "$TARGET_DATA_DIR"
  exec su-exec nextjs:nodejs "$@"
fi

exec "$@"
