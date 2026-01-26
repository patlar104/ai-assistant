#!/usr/bin/env node

/**
 * Filesystem MCP Server
 * Provides advanced filesystem operations for project structure analysis
 */

const fs = require('fs');
const path = require('path');

class FileSystemMCPServer {
    constructor(workspaceRoot = process.cwd()) {
        this.workspaceRoot = workspaceRoot;
    }

    /**
     * Get project structure
     */
    getProjectStructure(depth = 2) {
        return this.buildTree(this.workspaceRoot, depth);
    }

    buildTree(dir, depth, current = 0, prefix = '') {
        if (current >= depth) return [];

        const items = [];
        try {
            const entries = fs.readdirSync(dir).sort();

            for (const entry of entries) {
                if (entry.startsWith('.') && entry !== '.github' && entry !== '.mcp') continue;

                const fullPath = path.join(dir, entry);
                const stat = fs.statSync(fullPath);
                const isDir = stat.isDirectory();

                items.push({
                    name: entry,
                    type: isDir ? 'directory' : 'file',
                    path: fullPath.replace(this.workspaceRoot, ''),
                    size: isDir ? null : stat.size,
                    children: isDir && current < depth - 1 ? this.buildTree(fullPath, depth, current + 1) : null
                });
            }
        } catch (error) {
            return [];
        }

        return items;
    }

    /**
     * Analyze monorepo package structure
     */
    analyzeMonorepoStructure() {
        const apps = this.getDirectoryContents(path.join(this.workspaceRoot, 'apps'));
        const packages = this.getDirectoryContents(path.join(this.workspaceRoot, 'packages'));

        return {
            apps: apps || [],
            packages: packages || []
        };
    }

    getDirectoryContents(dir) {
        if (!fs.existsSync(dir)) return [];

        try {
            return fs.readdirSync(dir).filter(f => {
                const stat = fs.statSync(path.join(dir, f));
                return stat.isDirectory() && !f.startsWith('.');
            });
        } catch {
            return [];
        }
    }

    /**
     * Find files matching pattern
     */
    findFiles(pattern, startDir = this.workspaceRoot) {
        const results = [];
        const regex = new RegExp(pattern);

        const searchDir = (dir) => {
            try {
                const entries = fs.readdirSync(dir);
                for (const entry of entries) {
                    if (entry.startsWith('.')) continue;

                    const fullPath = path.join(dir, entry);
                    const stat = fs.statSync(fullPath);

                    if (regex.test(entry)) {
                        results.push(fullPath.replace(this.workspaceRoot, ''));
                    }

                    if (stat.isDirectory()) {
                        searchDir(fullPath);
                    }
                }
            } catch (error) {
                // Skip directories we can't read
            }
        };

        searchDir(startDir);
        return results;
    }

    /**
     * Calculate directory size
     */
    calculateSize(dir = this.workspaceRoot) {
        let size = 0;

        const calculateDir = (dirPath) => {
            try {
                const entries = fs.readdirSync(dirPath);
                for (const entry of entries) {
                    if (entry.startsWith('.')) continue;

                    const fullPath = path.join(dirPath, entry);
                    const stat = fs.statSync(fullPath);

                    if (stat.isDirectory()) {
                        calculateDir(fullPath);
                    } else {
                        size += stat.size;
                    }
                }
            } catch (error) {
                // Skip
            }
        };

        calculateDir(dir);
        return size;
    }

    /**
     * Get workspace statistics
     */
    getWorkspaceStats() {
        const structure = this.analyzeMonorepoStructure();
        const totalSize = this.calculateSize();

        return {
            appsCount: structure.apps.length,
            apps: structure.apps,
            packagesCount: structure.packages.length,
            packages: structure.packages,
            totalSizeBytes: totalSize,
            totalSizeMB: (totalSize / 1024 / 1024).toFixed(2)
        };
    }

    /**
     * List TypeScript configuration files
     */
    findTsConfigs() {
        return this.findFiles('tsconfig\\.json$');
    }

    /**
     * List configuration files
     */
    findConfigFiles() {
        const configs = [
            'package.json',
            'tsconfig.json',
            'turbo.json',
            'tailwind.config.ts',
            'eslint.config.js',
            'jest.config.js'
        ];

        const found = [];
        for (const config of configs) {
            const results = this.findFiles(`^${config.replace(/[.?*+^${}()|[\]\\]/g, '\\$&')}$`);
            if (results.length > 0) {
                found.push(...results.map(r => ({ file: config, path: r })));
            }
        }

        return found;
    }
}

module.exports = FileSystemMCPServer;

if (require.main === module) {
    const server = new FileSystemMCPServer(process.env.WORKSPACE_ROOT || process.cwd());
    console.log(JSON.stringify({
        structure: server.analyzeMonorepoStructure(),
        stats: server.getWorkspaceStats(),
        configs: server.findConfigFiles()
    }, null, 2));
}
