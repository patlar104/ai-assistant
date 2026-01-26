# MCP Servers Infrastructure for Nova Workspace

This directory contains the Model Context Protocol (MCP) server infrastructure that enhances agent capabilities for the Nova monorepo.

## 📋 Available MCP Servers

### 1. **Git MCP Server** (`git-mcp.js`)
Advanced Git operations for version control and monorepo management.

**Capabilities:**
- List branches with metadata
- View commit history
- Analyze changed files between branches  
- Detect affected packages and apps
- Get current branch status

**Usage:**
```javascript
const GitMCP = require('./servers/git-mcp');
const git = new GitMCP(workspaceRoot);
git.getStatus();
git.analyzeChangedFiles('origin/main', 'HEAD');
```

### 2. **Filesystem MCP Server** (`fs-mcp.js`)
Filesystem operations and project structure analysis.

**Capabilities:**
- Get project directory tree
- Analyze monorepo structure (apps/ and packages/)
- Find files by pattern
- Calculate directory sizes
- Get workspace statistics
- Locate configuration files

**Usage:**
```javascript
const FileSystemMCP = require('./servers/fs-mcp');
const fs = new FileSystemMCP(workspaceRoot);
fs.analyzeMonorepoStructure();
fs.findFiles('tsconfig\\.json$');
```

### 3. **Turborepo MCP Server** (`turbo-mcp.js`)
Build pipeline analysis and cache management.

**Capabilities:**
- Parse turbo.json configuration
- Run dry-run builds to analyze pipeline
- List all defined tasks
- Get affected packages
- Clean cache and check cache status

**Usage:**
```javascript
const TurboMCP = require('./servers/turbo-mcp');
const turbo = new TurboMCP(workspaceRoot);
turbo.analyzeBuildPipeline('web');
turbo.getAffectedPackages('...@main');
```

### 4. **pnpm MCP Server** (`pnpm-mcp.js`)
Package manager and workspace dependency management.

**Capabilities:**
- List all workspaces
- Analyze dependency graph
- Validate dependencies
- Check package versions
- Deduplicate dependencies
- Security audit

**Usage:**
```javascript
const PnpmMCP = require('./servers/pnpm-mcp');
const pnpm = new PnpmMCP(workspaceRoot);
pnpm.listWorkspaces();
pnpm.auditDependencies();
```

### 5. **Testing MCP Server** (`testing-mcp.js`)
Test execution and code validation.

**Capabilities:**
- Run Jest tests with coverage
- TypeScript compilation check
- ESLint validation
- Build validation
- Security audit
- Run all checks

**Usage:**
```javascript
const TestingMCP = require('./servers/testing-mcp');
const testing = new TestingMCP(workspaceRoot);
testing.checkTypeScript();
testing.runLint(['apps/', 'packages/']);
testing.runAllChecks();
```

### 6. **Documentation MCP Server** (`docs-mcp.js`)
Project documentation and conventions lookup.

**Capabilities:**
- Get project README
- Access agent documentation
- Access skill documentation
- List all agents
- List all skills
- Get architecture guides
- Get coding conventions
- Access package APIs

**Usage:**
```javascript
const DocsMCP = require('./servers/docs-mcp');
const docs = new DocsMCP(workspaceRoot);
docs.getAgentDocs('architect');
docs.listSkills();
docs.getArchitectureGuide();
```

### 7. **Firebase MCP Server** (`firebase-mcp.js`)
Firebase authentication and Firestore management.

**Capabilities:**
- Get Firebase configuration
- Firestore schema documentation
- Security rules retrieval
- Authentication types detection
- Firebase SDK usage validation
- Secure storage verification

**Usage:**
```javascript
const FirebaseMCP = require('./servers/firebase-mcp');
const firebase = new FirebaseMCP(workspaceRoot);
firebase.getFirestoreSchema();
firebase.validateFirebaseUsage();
```

## 🚀 Installation

### Automatic Setup
```bash
cd /Users/patrick/ai-assistant/.mcp
bash setup.sh
```

### Manual Setup
1. Ensure Node.js 18+ is installed
2. Ensure pnpm is installed: `npm install -g pnpm`
3. Make scripts executable: `chmod +x .mcp/servers/*.js`
4. Set environment variables (optional):
   ```bash
   export FIREBASE_PROJECT_ID="your-project-id"
   export FIREBASE_API_KEY="your-api-key"
   ```

## 📖 Configuration

### VS Code Integration
MCP servers are configured in `.mcp/mcp.json`:
```json
{
  "mcpServers": {
    "git": { "command": "node", "args": ["servers/git-mcp.js"] },
    ...
  }
}
```

### Environment Variables
Create a `.env` file in the workspace root:
```bash
FIREBASE_PROJECT_ID=nova-project
FIREBASE_API_KEY=your-api-key
WORKSPACE_ROOT=/Users/patrick/ai-assistant
```

## 🔧 Usage in Agents

Agents can use MCP servers through the `agent` tool to launch subagents that execute specialized operations:

### Architect Agent
```
Ask the architect to analyze the build pipeline impact
Can use: Turborepo MCP, Git MCP, Filesystem MCP
```

### Security Auditor Agent
```
Ask the security-auditor to audit dependencies
Can use: Testing MCP, pnpm MCP, Firebase MCP
```

### Web Specialist Agent
```
Ask the web-specialist to validate builds
Can use: Testing MCP, Turbo MCP, Documentation MCP
```

### Android Specialist Agent
```
Ask the android-specialist to check dependencies
Can use: pnpm MCP, Testing MCP, Git MCP
```

## 📊 Data Flow

```
User Request
    ↓
Agent (with tools)
    ↓
MCP Server (specialized operation)
    ↓
System Command (git, pnpm, turbo, jest)
    ↓
Result (parsed and returned)
    ↓
Agent Context (used for decision making)
    ↓
Response to User
```

## 🔒 Security Considerations

- **Firebase Credentials**: Store API keys in environment variables, never commit them
- **Git Access**: Requires Git CLI access to the repository
- **pnpm Workspace**: Respects existing pnpm-workspace.yaml configuration
- **Test Execution**: Jest tests run in CI mode by default
- **Audit Reports**: Security data is processed locally, not sent externally

## 📝 Troubleshooting

### MCP Server not found
```bash
chmod +x .mcp/servers/*.js
```

### Permission denied
```bash
sudo chown -R $USER /Users/patrick/ai-assistant/.mcp
```

### Node modules issues
```bash
rm -rf .mcp/node_modules
npm install
```

### Firebase integration issues
```bash
export FIREBASE_PROJECT_ID="your-project"
export FIREBASE_API_KEY="your-key"
```

## 📚 Advanced Usage

### Combining Multiple Servers
```javascript
const GitMCP = require('./servers/git-mcp');
const TurboMCP = require('./servers/turbo-mcp');

const git = new GitMCP(workspaceRoot);
const turbo = new TurboMCP(workspaceRoot);

// Get changed files and analyze impact
const changed = git.analyzeChangedFiles();
const affected = turbo.getAffectedPackages(changed.affectedPackages[0]);
```

### Extending Servers
Create a new server by extending existing patterns:
```javascript
class CustomMCP {
  constructor(workspaceRoot) {
    this.workspaceRoot = workspaceRoot;
  }
  
  customOperation() {
    // Implementation
  }
}
```

## 📞 Support

For issues or improvements, refer to the agent documentation:
- `.github/agents/architect.agent.md` - Monorepo orchestration
- `.github/agents/security-auditor.agent.md` - Security validation
- `.github/skills/` - Skill documentation
