#!/bin/bash
cd "$(dirname "$0")"
if command -v node >/dev/null; then exec node serve.mjs; fi
(sleep 1; open http://localhost:5173) &
exec python3 -m http.server 5173 --bind 127.0.0.1
