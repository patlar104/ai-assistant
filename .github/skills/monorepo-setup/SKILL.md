---
description: 'Sets up and manages Turborepo monorepo with pnpm workspaces.'
---
# SKILL: MONOREPO SETUP

## CONTEXT
The user needs to initialize or manage the Turborepo monorepo structure.

## ACTIONS

### Initial Setup (New Project)
1. **Install pnpm**: `npm install -g pnpm`
2. **Verify**: `pnpm --version`
3. **Install Dependencies**: `pnpm install` (from workspace root)
4. **Verify Workspaces**: `pnpm list -r --depth 0`

### Add New Package
1. **Create Directory**: `mkdir -p packages/[name]/src`
2. **Initialize**: `cd packages/[name] && pnpm init`
3. **Update package.json**: Set name to `@nova/[name]`
4. **Add to Workspace**: Ensure `pnpm-workspace.yaml` includes `packages/*`
5. **Link**: Run `pnpm install` from root to link workspaces

### Add New App
1. **Create Directory**: `mkdir -p apps/[name]`
2. **Initialize Framework**:
   - Web: `cd apps/[name] && pnpm create next-app@latest .`
   - Mobile: `cd apps/[name] && pnpm create expo-app .`
3. **Add Dependencies**: Link to shared packages: `pnpm add @nova/shared`
4. **Update turbo.json**: Add build pipeline for new app

### Turborepo Operations
1. **Build All**: `pnpm turbo build`
2. **Dev Mode**: `pnpm turbo dev --filter=web` (or `--filter=mobile`)
3. **Clean Cache**: `pnpm turbo clean`
4. **Check Dependencies**: `pnpm turbo run build --dry-run`

### Dependency Management
1. **Add to Root**: `pnpm add -D [package] -w`
2. **Add to Workspace**: `pnpm add [package] --filter @nova/[workspace]`
3. **Add Workspace Dependency**: In package.json, use `"@nova/shared": "workspace:*"`

## ERROR HANDLING
- **Workspace Not Found**: Check `pnpm-workspace.yaml` includes correct paths
- **Circular Dependencies**: Apps should not import from other apps, only packages
- **Cache Issues**: Run `pnpm turbo clean` then `pnpm install` to reset
- **Duplicate Dependencies**: Use `pnpm dedupe` to consolidate versions
