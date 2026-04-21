#!/bin/bash
set -e

CLAUDE_DIR="${HOME}/.claude"
REPO_URL="https://github.com/ryousuke2489/claude-code-agent-library"

echo "=============================="
echo " Claude Code Agent Library"
echo " $REPO_URL"
echo "=============================="
echo ""

mkdir -p "${CLAUDE_DIR}/agents" "${CLAUDE_DIR}/skills" "${CLAUDE_DIR}/commands"

cp -r agents/* "${CLAUDE_DIR}/agents/"
cp -r skills/* "${CLAUDE_DIR}/skills/"
cp -r commands/* "${CLAUDE_DIR}/commands/"

echo "Install complete."
echo ""
echo "  Agents:   $(ls agents/   | wc -l | tr -d ' ') files  -> ${CLAUDE_DIR}/agents/"
echo "  Skills:   $(ls skills/   | wc -l | tr -d ' ') dirs   -> ${CLAUDE_DIR}/skills/"
echo "  Commands: $(ls commands/ | wc -l | tr -d ' ') files  -> ${CLAUDE_DIR}/commands/"
echo ""
echo "Restart Claude Code to activate all agents, skills, and commands."
