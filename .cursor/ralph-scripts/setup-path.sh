#!/bin/bash
# Helper script to set up PATH for cursor-agent
# Source this before running Ralph scripts if cursor-agent is not in PATH

# Find cursor-agent
CURSOR_AGENT_PATH=""
if command -v cursor-agent &> /dev/null; then
  CURSOR_AGENT_PATH="$(which cursor-agent)"
else
  # Try common installation locations
  if [ -f "$HOME/.local/share/cursor-agent/versions"/*/cursor-agent ]; then
    CURSOR_AGENT_PATH="$(find "$HOME/.local/share/cursor-agent/versions" -name cursor-agent -type f | head -1)"
  fi
fi

if [ -n "$CURSOR_AGENT_PATH" ]; then
  CURSOR_AGENT_DIR="$(dirname "$CURSOR_AGENT_PATH")"
  export PATH="$CURSOR_AGENT_DIR:$PATH"
  echo "✓ Added cursor-agent to PATH: $CURSOR_AGENT_DIR"
else
  echo "⚠️  cursor-agent not found. Install via: curl https://cursor.com/install -fsS | bash"
fi
