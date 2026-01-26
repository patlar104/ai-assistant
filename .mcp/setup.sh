#!/bin/bash

# MCP Servers Setup Script
# This script installs and configures all MCP servers for the Nova workspace

set -e

echo "🔧 Setting up MCP Servers for Nova Workspace..."

WORKSPACE_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MCP_DIR="$WORKSPACE_ROOT/.mcp"

echo "✓ Workspace root: $WORKSPACE_ROOT"

# 1. Verify Node.js
echo "📦 Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+ first."
    exit 1
fi
echo "✓ Node.js $(node --version) found"

# 2. Verify pnpm
echo "📦 Checking pnpm installation..."
if ! command -v pnpm &> /dev/null; then
    echo "⚠️  pnpm not found. Installing..."
    npm install -g pnpm
fi
echo "✓ pnpm $(pnpm --version) found"

# 3. Create .mcp directory if missing
if [ ! -d "$MCP_DIR" ]; then
    mkdir -p "$MCP_DIR/servers"
    echo "✓ Created .mcp directory"
fi

# 4. Install dependencies for MCP servers
echo "📥 Installing MCP server dependencies..."
cd "$MCP_DIR"

# Create package.json for MCP servers if it doesn't exist
if [ ! -f "package.json" ]; then
    cat > package.json << 'EOF'
{
  "name": "nova-mcp-servers",
  "version": "1.0.0",
  "description": "MCP Servers for Nova Workspace",
  "type": "commonjs",
  "engines": {
    "node": ">=18.0.0"
  },
  "scripts": {
    "test": "echo 'No tests yet'",
    "start": "node servers/git-mcp.js"
  }
}
EOF
    echo "✓ Created .mcp/package.json"
fi

# 5. Make server scripts executable
chmod +x "$MCP_DIR/servers"/*.js
echo "✓ Made server scripts executable"

# 6. Verify MCP configuration
if [ ! -f "$MCP_DIR/mcp.json" ]; then
    echo "⚠️  mcp.json not found. Please ensure it exists."
else
    echo "✓ mcp.json found"
fi

# 7. Set environment variables for Firebase (optional)
echo ""
echo "🔐 Environment Configuration:"
if [ -z "$FIREBASE_PROJECT_ID" ]; then
    echo "⚠️  FIREBASE_PROJECT_ID not set. Set it in .env or environment:"
    echo "   export FIREBASE_PROJECT_ID='your-project-id'"
else
    echo "✓ FIREBASE_PROJECT_ID set to: $FIREBASE_PROJECT_ID"
fi

# 8. Validate servers
echo ""
echo "✅ MCP Servers Setup Complete!"
echo ""
echo "📚 Available MCP Servers:"
echo "  • git-mcp.js         - Version control operations"
echo "  • fs-mcp.js          - Filesystem analysis"
echo "  • turbo-mcp.js       - Turborepo build pipeline"
echo "  • pnpm-mcp.js        - Package manager operations"
echo "  • testing-mcp.js     - Test and validation runner"
echo "  • docs-mcp.js        - Documentation lookup"
echo "  • firebase-mcp.js    - Firebase operations"
echo ""
echo "🚀 To use these servers, configure them in your VS Code settings:"
echo "   Copy .mcp/mcp.json to VS Code settings or use MCP configuration"
echo ""
echo "📖 See .mcp/README.md for detailed usage instructions"
