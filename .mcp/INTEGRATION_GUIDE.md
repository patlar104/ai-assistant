# MCP Server Integration Guide

This guide walks you through integrating the MCP servers with VS Code and enabling agent communication.

## 📋 Prerequisites

- VS Code Insiders Edition (with Code Agent support)
- Node.js 18+
- pnpm installed globally or available in workspace

## 🔧 Step 1: Install MCP Server Setup

```bash
cd /Users/patrick/ai-assistant/.mcp
chmod +x setup.sh
./setup.sh
```

## 📝 Step 2: Configure VS Code Settings

### Option A: Workspace Settings (Recommended)
Copy the MCP configuration to your VS Code workspace settings:

```bash
# Create .vscode directory if it doesn't exist
mkdir -p /Users/patrick/ai-assistant/.vscode

# Copy the example settings
cp .mcp/vs-code-settings.json.example .vscode/settings.json
```

Then add to `.vscode/settings.json`:
```json
{
  "anthropic.codeAgent.mcpServers": {
    // Paste content from .mcp/vs-code-settings.json.example
  }
}
```

### Option B: Global VS Code Settings
Open VS Code Settings (Cmd+,) and search for `mcpServers`, then add:
```json
{
  "anthropic.codeAgent.mcpServers": {
    "git-ops": {
      "command": "node",
      "args": [".mcp/servers/git-mcp.js"]
    },
    // ... add other servers similarly
  }
}
```

## ✅ Step 3: Validate Setup

```bash
# Run validation
node .mcp/index.js validate

# View available tools
node .mcp/index.js tools

# Get server info
node .mcp/index.js info git-mcp
```

## 🧪 Step 4: Test MCP Connection

1. Open VS Code command palette (Cmd+Shift+P)
2. Search for "Code Agent"
3. Open the Code Agent panel
4. Try a simple request to the architect:
   ```
   What is the structure of the monorepo?
   ```

The architect should:
- Use the `filesystem` MCP server to analyze project structure
- Return information about apps/ and packages/ directories

## 🔗 Step 5: Enable Agent Handoffs

### Test Architect → Web-Specialist Handoff

1. Ask the architect:
   ```
   What Next.js pages exist in the web app?
   ```

2. Architect should delegate to web-specialist using `agent` tool

3. Web-specialist should:
   - Use `documentation` MCP server to understand web-specialist skills
   - Use `filesystem` MCP server to locate page files
   - Return list of pages

### Test Security Auditor Integration

1. Ask security-auditor:
   ```
   Audit the React Native project for security vulnerabilities
   ```

2. Security-auditor should:
   - Use `testing` MCP server to run security audit
   - Use `firebase` MCP server to check Firebase configuration
   - Use `git-ops` MCP server to get recent changes

## 📊 Agent-MCP Mapping

| Agent | Primary MCP Servers | Secondary MCP Servers |
|-------|---|---|
| **architect** | git-ops, turborepo, filesystem | testing, documentation |
| **web-specialist** | testing, documentation, filesystem | turbo, git-ops |
| **android-specialist** | testing, documentation, filesystem | turbo |
| **security-auditor** | testing, firebase, pnpm | git-ops, documentation |

## 🚀 Advanced: Creating Custom Operations

To add new operations to an MCP server:

1. Open the server file (e.g., `servers/git-mcp.js`)
2. Add new method:
```javascript
async getCommitMessageFormat() {
  // Implementation
  return format;
}
```

3. Register in MCP server:
```javascript
case 'get_commit_format':
  return await mcp.getCommitMessageFormat();
```

4. Update index.js to document the new tool

## 🔒 Environment Variables

Set up environment variables for Firebase integration:

```bash
# Create .env in workspace root
cat > .env << 'EOF'
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_API_KEY=your-api-key
WORKSPACE_ROOT=/Users/patrick/ai-assistant
EOF
```

Or use VS Code settings:
```json
{
  "anthropic.codeAgent.environmentVariables": {
    "FIREBASE_PROJECT_ID": "your-project-id",
    "FIREBASE_API_KEY": "your-api-key"
  }
}
```

## 🐛 Troubleshooting

### MCP Server Connection Failed
```bash
# Check if server is executable
chmod +x .mcp/servers/git-mcp.js

# Test server directly
node .mcp/servers/git-mcp.js
```

### Module Not Found Errors
```bash
# Reinstall dependencies
cd .mcp
rm -rf node_modules
npm install
```

### Permission Denied on .mcp Directory
```bash
# Fix ownership
sudo chown -R $USER /Users/patrick/ai-assistant/.mcp
chmod -R 755 /Users/patrick/ai-assistant/.mcp
```

### Agent Can't Find MCP Server
1. Verify `.mcp/mcp.json` exists
2. Check VS Code MCP configuration is properly loaded
3. Restart VS Code
4. Check Output → "Code Agent" for error messages

## 📈 Monitoring

### Check Server Status
```bash
node .mcp/index.js validate
```

### View Available Tools
```bash
node .mcp/index.js tools | grep git
```

### Debug Agent Communication
Open VS Code Output panel:
1. Set `"anthropic.codeAgent.debug": true` in settings.json
2. Switch to "Code Agent" output channel
3. Observe MCP server invocations

## 📚 Next Steps

1. **Test Core Workflows**: Try having architect coordinate a build
2. **Security Scanning**: Run security-auditor on apps/ and packages/
3. **Custom Skills**: Add task-specific skills that leverage MCP servers
4. **CI/CD Integration**: Consider using MCP servers in GitHub Actions

## 🤝 Support Resources

- MCP Server Docs: `.mcp/README.md`
- Agent Docs: `.github/agents/`
- Skill Docs: `.github/skills/`
- Monorepo Root: `/Users/patrick/ai-assistant/`

---

**Status**: Setup complete when all validation checks pass ✅
