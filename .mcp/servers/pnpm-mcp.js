#!/usr/bin/env node

/**
 * pnpm MCP Server
 * Manages workspace dependencies and package relationships
 */

const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

class PnpmMCPServer {
    constructor(workspaceRoot = process.cwd()) {
        this.workspaceRoot = workspaceRoot;
    }

    /**
     * List all workspaces in pnpm-workspace.yaml
     */
    listWorkspaces() {
        const result = spawnSync('pnpm', ['list', '-r', '--depth', '0'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        if (result.error) return { error: result.error.message };

        const packages = [];
        const lines = result.stdout.split('\n');

        lines.forEach(line => {
            const match = line.match(/^(.+?)\s+(\d+\.\d+\.\d+|->)$/);
            if (match) {
                packages.push({
                    name: match[1].trim(),
                    version: match[2]
                });
            }
        });

        return { packages };
    }

    /**
     * Analyze dependency graph
     */
    getDependencyGraph() {
        const result = spawnSync('pnpm', ['list', '--depth', 'Infinity'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        if (result.error) return { error: result.error.message };

        return {
            graph: result.stdout,
            summary: `Dependency graph retrieved. Use output for analysis.`
        };
    }

    /**
     * Check for missing or duplicate dependencies
     */
    validateDependencies() {
        const result = spawnSync('pnpm', ['install', '--frozen-lockfile', '--prefer-frozen-lockfile'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8',
            stdio: 'pipe'
        });

        return {
            valid: result.status === 0,
            message: result.status === 0 ? 'All dependencies valid' : result.stderr,
            stdout: result.stdout
        };
    }

    /**
     * List packages with their versions
     */
    getPackageVersions() {
        const result = spawnSync('pnpm', ['list', '-r', '--json'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        if (result.error) return { error: result.error.message };

        try {
            const data = JSON.parse(result.stdout);
            return {
                packages: data.dependencies || {},
                devDependencies: data.devDependencies || {}
            };
        } catch (e) {
            return { error: `Failed to parse pnpm output: ${e.message}` };
        }
    }

    /**
     * Run dedupe to find duplicate dependencies
     */
    deduplicateDependencies() {
        const result = spawnSync('pnpm', ['dedupe'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        return {
            success: result.status === 0,
            message: result.stdout || result.stderr
        };
    }

    /**
     * Check for security vulnerabilities
     */
    auditDependencies() {
        const result = spawnSync('pnpm', ['audit'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8',
            stdio: 'pipe'
        });

        return {
            vulnerabilitiesFound: result.status !== 0,
            report: result.stdout || result.stderr
        };
    }
}

module.exports = PnpmMCPServer;

if (require.main === module) {
    const server = new PnpmMCPServer(process.env.WORKSPACE_ROOT || process.cwd());
    console.log(JSON.stringify({
        workspaces: server.listWorkspaces(),
        audit: server.auditDependencies()
    }, null, 2));
}
