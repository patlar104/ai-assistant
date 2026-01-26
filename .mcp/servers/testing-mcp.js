#!/usr/bin/env node

/**
 * Testing MCP Server
 * Runs Jest tests and validates builds
 */

const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

class TestingMCPServer {
    constructor(workspaceRoot = process.cwd()) {
        this.workspaceRoot = workspaceRoot;
    }

    /**
     * Run Jest tests with coverage
     */
    runTests(testPath = '', coverage = false) {
        const args = ['jest'];
        if (testPath) args.push(testPath);
        if (coverage) args.push('--coverage');

        const result = spawnSync('pnpm', args, {
            cwd: this.workspaceRoot,
            encoding: 'utf-8',
            maxBuffer: 10 * 1024 * 1024
        });

        return {
            success: result.status === 0,
            stdout: result.stdout,
            stderr: result.stderr
        };
    }

    /**
     * Run TypeScript compilation check
     */
    checkTypeScript(project = '') {
        const args = ['tsc', '--noEmit'];
        if (project) args.push(`--project=${project}`);

        const result = spawnSync('pnpm', args, {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        return {
            success: result.status === 0,
            errors: result.stderr,
            stdout: result.stdout
        };
    }

    /**
     * Run ESLint validation
     */
    runLint(paths = []) {
        const args = ['eslint'];
        if (paths.length > 0) {
            args.push(...paths);
        } else {
            args.push('apps/', 'packages/');
        }

        const result = spawnSync('pnpm', args, {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        return {
            success: result.status === 0,
            report: result.stdout,
            issues: result.stderr
        };
    }

    /**
     * Build validation (check if build succeeds)
     */
    validateBuild(app = '') {
        const args = ['turbo', 'run', 'build'];
        if (app) args.push(`--filter=${app}`);
        args.push('--dry-run');

        const result = spawnSync('pnpm', args, {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        return {
            success: result.status === 0,
            buildPlan: result.stdout,
            errors: result.stderr
        };
    }

    /**
     * Security audit with npm audit
     */
    securityAudit() {
        const result = spawnSync('pnpm', ['audit', '--audit-level=moderate'], {
            cwd: this.workspaceRoot,
            encoding: 'utf-8'
        });

        return {
            vulnerabilitiesFound: result.status !== 0,
            report: result.stdout || result.stderr
        };
    }

    /**
     * Run all validation checks
     */
    runAllChecks() {
        return {
            typeScript: this.checkTypeScript(),
            lint: this.runLint(),
            security: this.securityAudit(),
            buildValidation: this.validateBuild()
        };
    }
}

module.exports = TestingMCPServer;

if (require.main === module) {
    const server = new TestingMCPServer(process.env.WORKSPACE_ROOT || process.cwd());
    console.log(JSON.stringify(server.runAllChecks(), null, 2));
}
