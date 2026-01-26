# AI Assistant

Modern monorepo for AI assistant application with mobile and web clients.

## 🏗️ Project Structure

```
ai-assistant/
├── apps/
│   ├── mobile/          # Expo/React Native app
│   └── web/             # Next.js web app
├── packages/
│   └── shared/          # Zod schemas, TypeScript interfaces, shared utilities
├── .github/
│   ├── agents/          # AI agent configurations
│   ├── skills/          # Agent skill definitions
│   └── workflows/       # GitHub Actions CI/CD
└── .mcp/               # Model Context Protocol servers
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm 9+

### Installation

```bash
# Install dependencies
pnpm install

# Run all apps in development mode
pnpm dev

# Build all apps
pnpm build

# Run tests
pnpm test

# Lint code
pnpm lint

# Format code
pnpm format
```

## 📱 Apps

### Mobile (`apps/mobile`)
Expo/React Native application for iOS and Android.

### Web (`apps/web`)
Next.js web application.

## 📦 Packages

### Shared (`packages/shared`)
Shared code including:
- Zod schemas for validation
- TypeScript interfaces and types
- Utility functions
- Common configurations

## 🛠️ Tech Stack

- **Monorepo**: Turborepo + pnpm workspaces
- **Mobile**: Expo + React Native
- **Web**: Next.js + React
- **Language**: TypeScript
- **Validation**: Zod
- **CI/CD**: GitHub Actions
- **AI Integration**: Model Context Protocol (MCP)

## 🤖 AI Agents

This project includes AI agent configurations powered by MCP:

- **Architect**: Monorepo coordination & architecture
- **Web Specialist**: Next.js development
- **Android Specialist**: React Native development
- **Security Auditor**: Security auditing & compliance

See `.github/agents/` for detailed agent configurations.

## 📝 MCP Infrastructure

The `.mcp/` directory contains Model Context Protocol servers that provide AI agents with specialized tools:

- Git operations
- Filesystem analysis
- Build pipeline management
- Package management
- Testing & validation
- Documentation
- Firebase operations

See `.mcp/README.md` for detailed documentation.

## 🔧 Development

### Adding a New Package

```bash
# Create new package directory
mkdir -p packages/my-package

# Add package.json
cd packages/my-package
pnpm init
```

### Running Specific Apps

```bash
# Run only mobile app
pnpm --filter mobile dev

# Run only web app
pnpm --filter web dev
```

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines first.
