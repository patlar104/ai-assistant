#!/usr/bin/env node

/**
 * Index of all MCP servers available in the Nova workspace
 * This file documents all available servers and their purposes
 */

const path = require('path');
const fs = require('fs');

const WORKSPACE_ROOT = process.env.WORKSPACE_ROOT || path.resolve(__dirname, '..');

const MCP_SERVERS = {
    'git-mcp': {
        path: './servers/git-mcp.js',
        description: 'Git version control operations',
        tools: [
            'list_branches',
            'get_branch_history',
            'analyze_changed_files',
            'get_current_status',
            'create_branch',
            'commit_changes',
            'push_changes',
            'merge_branches',
            'rebase_branches',
            'view_diff'
        ],
        handoffs: ['architect', 'security-auditor'],
        requiredEnv: [],
        usage: 'Querying git history, analyzing changes, managing branches'
    },

    'fs-mcp': {
        path: './servers/fs-mcp.js',
        description: 'Filesystem and project structure analysis',
        tools: [
            'get_directory_tree',
            'find_files',
            'analyze_monorepo_structure',
            'get_project_statistics',
            'locate_config_files'
        ],
        handoffs: ['architect', 'web-specialist', 'android-specialist'],
        requiredEnv: [],
        usage: 'Understanding project structure, finding configuration files'
    },

    'turbo-mcp': {
        path: './servers/turbo-mcp.js',
        description: 'Turborepo build pipeline management',
        tools: [
            'parse_turbo_config',
            'analyze_build_pipeline',
            'list_tasks',
            'get_affected_packages',
            'check_cache_status',
            'clean_cache'
        ],
        handoffs: ['architect'],
        requiredEnv: [],
        usage: 'Analyzing build dependencies, understanding task pipeline'
    },

    'pnpm-mcp': {
        path: './servers/pnpm-mcp.js',
        description: 'Package manager operations and workspace management',
        tools: [
            'list_workspaces',
            'analyze_deps',
            'validate_dependencies',
            'check_versions',
            'deduplicate_deps',
            'audit_packages'
        ],
        handoffs: ['architect', 'security-auditor'],
        requiredEnv: [],
        usage: 'Managing dependencies, auditing packages, workspace analysis'
    },

    'testing-mcp': {
        path: './servers/testing-mcp.js',
        description: 'Test execution and code validation',
        tools: [
            'run_tests',
            'check_types',
            'lint_code',
            'validate_build',
            'audit_security',
            'run_all_checks'
        ],
        handoffs: ['architect', 'security-auditor', 'web-specialist', 'android-specialist'],
        requiredEnv: [],
        usage: 'Validating code quality, running tests, security checks'
    },

    'docs-mcp': {
        path: './servers/docs-mcp.js',
        description: 'Documentation and project conventions',
        tools: [
            'get_readme',
            'get_agent_docs',
            'get_skill_docs',
            'list_agents',
            'list_skills',
            'get_architecture_guide',
            'get_conventions',
            'search_docs'
        ],
        handoffs: ['architect', 'web-specialist', 'android-specialist', 'security-auditor'],
        requiredEnv: [],
        usage: 'Understanding project architecture, agent capabilities, coding conventions'
    },

    'firebase-mcp': {
        path: './servers/firebase-mcp.js',
        description: 'Firebase and Firestore operations',
        tools: [
            'get_config',
            'get_schema',
            'get_rules',
            'validate_auth',
            'check_usage',
            'verify_security'
        ],
        handoffs: ['security-auditor', 'web-specialist'],
        requiredEnv: ['FIREBASE_PROJECT_ID'],
        usage: 'Firebase configuration, security rules, auth validation'
    }
};

/**
 * Display server index
 */
function displayIndex() {
    console.log('\n📚 MCP Servers Index for Nova Workspace');
    console.log('─'.repeat(60) + '\n');

    Object.entries(MCP_SERVERS).forEach(([name, config]) => {
        console.log(`🔧 ${name}`);
        console.log(`   Description: ${config.description}`);
        console.log(`   Tools: ${config.tools.length} available`);
        console.log(`   Handoffs to: ${config.handoffs.join(', ')}`);
        console.log(`   Usage: ${config.usage}\n`);
    });

    console.log('─'.repeat(60));
    console.log('\n📖 Documentation: See .mcp/README.md for detailed information\n');
}

/**
 * Get server info
 */
function getServerInfo(serverName) {
    return MCP_SERVERS[serverName] || null;
}

/**
 * List all available tools across all servers
 */
function listAllTools() {
    const allTools = [];
    Object.entries(MCP_SERVERS).forEach(([server, config]) => {
        config.tools.forEach(tool => {
            allTools.push({
                server,
                tool,
                description: config.description
            });
        });
    });
    return allTools;
}

/**
 * Validate MCP server setup
 */
function validateSetup() {
    console.log('🔍 Validating MCP Server Setup...\n');

    let isValid = true;
    let validCount = 0;

    Object.entries(MCP_SERVERS).forEach(([name, config]) => {
        const serverPath = path.join(WORKSPACE_ROOT, '.mcp', config.path);
        const exists = fs.existsSync(serverPath);

        if (exists) {
            console.log(`✅ ${name}: ${serverPath}`);
            validCount++;
        } else {
            console.log(`❌ ${name}: NOT FOUND at ${serverPath}`);
            isValid = false;
        }

        // Check required env vars
        if (config.requiredEnv.length > 0) {
            const missing = config.requiredEnv.filter(env => !process.env[env]);
            if (missing.length > 0) {
                console.log(`   ⚠️  Missing environment: ${missing.join(', ')}`);
            }
        }
    });

    console.log(`\n📊 Status: ${validCount}/${Object.keys(MCP_SERVERS).length} servers ready`);
    return isValid;
}

// Main execution
if (require.main === module) {
    const command = process.argv[2];

    switch (command) {
        case 'index':
            displayIndex();
            break;
        case 'validate':
            validateSetup();
            break;
        case 'info':
            const serverName = process.argv[3];
            const info = getServerInfo(serverName);
            if (info) {
                console.log(JSON.stringify(info, null, 2));
            } else {
                console.log(`Server not found: ${serverName}`);
            }
            break;
        case 'tools':
            const tools = listAllTools();
            console.log(JSON.stringify(tools, null, 2));
            break;
        default:
            displayIndex();
    }
}

module.exports = {
    MCP_SERVERS,
    displayIndex,
    getServerInfo,
    listAllTools,
    validateSetup
};
