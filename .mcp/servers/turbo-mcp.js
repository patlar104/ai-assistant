#!/usr/bin/env node

/**
 * Turborepo MCP Server
 * Provides Turborepo build pipeline analysis and cache management
 */

const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

class TurboMCPServer {
    constructor(workspaceRoot = process.cwd()) {
        this.workspaceRoot = workspaceRoot;
        this.turboJsonPath = path.join(workspaceRoot, 'turbo.json');
    }

    /**
     * Get Turborepo configuration
     */
    getTurboConfig() {
        try {
            const content = fs.readFileSync(this.turboJsonPath, 'utf-8');
            return JSON.parse(content);
        } catch (error) {
            return { error: `Failed to read turbo.json: ${error.message}` };
        }
    }

    /**
     * Run build with dry-run to analyze pipeline
     */
    analyzeBuildPipeline(filter = '') {
        const args = ['turbo', 'run', 'build', '--dry-run'];
        if (filter) args.push(`--filter=${filter}`);

        const result = spawnSync('pnpm', args, {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        return {
            stdout: result.stdout,
            stderr: result.stderr,
            success: result.status === 0
        };
    }

    /**
     * List all tasks defined in turbo.json
     */
    listTasks() {
        const config = this.getTurboConfig();
        if (config.error) return config;

        const tasks = config.pipeline || {};
        return {
            tasks: Object.entries(tasks).map(([name, config]) => ({
                name,
                dependsOn: config.dependsOn || [],
                outputs: config.outputs || [],
                cache: config.cache !== false
            }))
        };
    }

    /**
     * Estimate affected packages
     */
    getAffectedPackages(filter = '') {
        const args = ['turbo', 'run', 'build', '--filter', filter || '...', '--dry-run'];

        const result = spawnSync('pnpm', args, {
            cwd: this.workspaceRoot,
            encoding: 'utf-8',
            maxBuffer: 10 * 1024 * 1024
        });

        // Parse affected packages from output
        const affected = [];
        const lines = result.stdout.split('\n');
        lines.forEach(line => {
            if (line.includes('packages/') || line.includes('apps/')) {
                const match = line.match(/(packages|apps)\/([^\s/]+)/);
                if (match && !affected.includes(match[2])) {
                    affected.push(match[2]);
                }
            }
        });

        return { affected };
    }

    /**
     * Clean Turborepo cache
     */
    cleanCache() {
        const result = spawnSync('pnpm', ['turbo', 'clean'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        return {
            success: result.status === 0,
            message: result.stdout || result.stderr
        };
    }

    /**
     * Get cache size and status
     */
    getCacheStatus() {
        const cacheDir = path.join(this.workspaceRoot, '.turbo');

        let cacheSize = 0;
        if (fs.existsSync(cacheDir)) {
            const getSize = (dir) => {
                const files = fs.readdirSync(dir);
                files.forEach(file => {
                    const filePath = path.join(dir, file);
                    const stat = fs.statSync(filePath);
                    if (stat.isDirectory()) {
                        cacheSize += getSize(filePath);
                    } else {
                        cacheSize += stat.size;
                    }
                });
                return cacheSize;
            };
            getSize(cacheDir);
        }

        return {
            cacheExists: fs.existsSync(cacheDir),
            cacheSizeBytes: cacheSize,
            cacheSizeMB: (cacheSize / 1024 / 1024).toFixed(2)
        };
    }
}

module.exports = TurboMCPServer;

if (require.main === module) {
    const server = new TurboMCPServer(process.env.WORKSPACE_ROOT || process.cwd());
    console.log(JSON.stringify({
        config: server.getTurboConfig(),
        tasks: server.listTasks(),
        cache: server.getCacheStatus()
    }, null, 2));
}
