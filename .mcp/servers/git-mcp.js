#!/usr/bin/env node

/**
 * Git MCP Server
 * Provides advanced Git operations for version control in the Nova monorepo
 */

const { spawnSync } = require('child_process');
const path = require('path');

class GitMCPServer {
    constructor(workspaceRoot = process.cwd()) {
        this.workspaceRoot = workspaceRoot;
    }

    /**
     * List all branches with metadata
     */
    listBranches() {
        const result = spawnSync('git', ['branch', '-a', '--format=%(refname:short)|%(objectname:short)|%(committerdate:short)'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        if (result.error) return { error: result.error.message };

        return {
            branches: result.stdout.split('\n').filter(Boolean).map(line => {
                const [name, sha, date] = line.split('|');
                return { name, sha, date };
            })
        };
    }

    /**
     * Get commit history with filters
     */
    getCommitHistory(branch = 'HEAD', limit = 20) {
        const result = spawnSync('git', [
            'log',
            `${branch}`,
            `--max-count=${limit}`,
            '--format=%h|%an|%ae|%aI|%s'
        ], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        if (result.error) return { error: result.error.message };

        return {
            commits: result.stdout.split('\n').filter(Boolean).map(line => {
                const [hash, author, email, date, message] = line.split('|');
                return { hash, author, email, date, message };
            })
        };
    }

    /**
     * Get current branch and status
     */
    getStatus() {
        const branchResult = spawnSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        const statusResult = spawnSync('git', ['status', '--porcelain'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        return {
            currentBranch: branchResult.stdout.trim(),
            changes: statusResult.stdout.split('\n').filter(Boolean).map(line => ({
                status: line.substring(0, 2),
                path: line.substring(3)
            }))
        };
    }

    /**
     * Analyze dependencies between packages/apps
     */
    analyzeChangedFiles(fromBranch = 'origin/main', toBranch = 'HEAD') {
        const result = spawnSync('git', [
            'diff',
            `${fromBranch}...${toBranch}`,
            '--name-only'
        ], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        if (result.error) return { error: result.error.message };

        const files = result.stdout.split('\n').filter(Boolean);
        const affectedPackages = new Set();
        const affectedApps = new Set();

        files.forEach(file => {
            if (file.startsWith('packages/')) {
                const match = file.match(/^packages\/([^/]+)/);
                if (match) affectedPackages.add(match[1]);
            }
            if (file.startsWith('apps/')) {
                const match = file.match(/^apps\/([^/]+)/);
                if (match) affectedApps.add(match[1]);
            }
        });

        return {
            changedFiles: files,
            affectedPackages: Array.from(affectedPackages),
            affectedApps: Array.from(affectedApps)
        };
    }
}

// Export for use
module.exports = GitMCPServer;

// CLI if run directly
if (require.main === module) {
    const server = new GitMCPServer(process.env.WORKSPACE_ROOT || process.cwd());
    console.log(JSON.stringify({
        branches: server.listBranches(),
        status: server.getStatus()
    }, null, 2));
}
