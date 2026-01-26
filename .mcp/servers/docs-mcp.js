#!/usr/bin/env node

/**
 * Documentation MCP Server
 * Provides access to project documentation and conventions
 */

const fs = require('fs');
const path = require('path');

class DocsMCPServer {
    constructor(workspaceRoot = process.cwd()) {
        this.workspaceRoot = workspaceRoot;
    }

    /**
     * Get project README
     */
    getProjectReadme() {
        const readmePath = path.join(this.workspaceRoot, 'README.md');
        if (fs.existsSync(readmePath)) {
            return fs.readFileSync(readmePath, 'utf-8');
        }
        return { error: 'README.md not found' };
    }

    /**
     * Get agent documentation
     */
    getAgentDocs(agentName) {
        const agentPath = path.join(this.workspaceRoot, '.github', 'agents', `${agentName}.agent.md`);
        if (fs.existsSync(agentPath)) {
            const content = fs.readFileSync(agentPath, 'utf-8');
            // Extract the markdown part (after ---)
            const parts = content.split('---');
            return parts[2] || content;
        }
        return { error: `Agent documentation for ${agentName} not found` };
    }

    /**
     * Get skill documentation
     */
    getSkillDocs(skillName) {
        const skillPath = path.join(this.workspaceRoot, '.github', 'skills', skillName, 'SKILL.md');
        if (fs.existsSync(skillPath)) {
            return fs.readFileSync(skillPath, 'utf-8');
        }
        return { error: `Skill documentation for ${skillName} not found` };
    }

    /**
     * List all available agents
     */
    listAgents() {
        const agentsDir = path.join(this.workspaceRoot, '.github', 'agents');
        if (!fs.existsSync(agentsDir)) return { agents: [] };

        const files = fs.readdirSync(agentsDir).filter(f => f.endsWith('.agent.md'));
        return {
            agents: files.map(f => ({
                name: f.replace('.agent.md', ''),
                path: path.join(agentsDir, f)
            }))
        };
    }

    /**
     * List all available skills
     */
    listSkills() {
        const skillsDir = path.join(this.workspaceRoot, '.github', 'skills');
        if (!fs.existsSync(skillsDir)) return { skills: [] };

        const dirs = fs.readdirSync(skillsDir).filter(f => {
            return fs.statSync(path.join(skillsDir, f)).isDirectory();
        });

        return {
            skills: dirs.map(d => ({
                name: d,
                path: path.join(skillsDir, d)
            }))
        };
    }

    /**
     * Get architecture documentation
     */
    getArchitectureGuide() {
        const files = [
            'ARCHITECTURE.md',
            'docs/ARCHITECTURE.md',
            '.github/ARCHITECTURE.md'
        ];

        for (const file of files) {
            const filePath = path.join(this.workspaceRoot, file);
            if (fs.existsSync(filePath)) {
                return fs.readFileSync(filePath, 'utf-8');
            }
        }

        return { error: 'Architecture guide not found' };
    }

    /**
     * Get coding conventions
     */
    getCodingConventions() {
        const files = [
            'CONVENTIONS.md',
            'docs/CONVENTIONS.md',
            'CODE_OF_CONDUCT.md'
        ];

        for (const file of files) {
            const filePath = path.join(this.workspaceRoot, file);
            if (fs.existsSync(filePath)) {
                return fs.readFileSync(filePath, 'utf-8');
            }
        }

        return { error: 'Coding conventions not found' };
    }

    /**
     * Get API documentation for a package
     */
    getPackageApi(packageName) {
        const packagePath = path.join(this.workspaceRoot, 'packages', packageName);
        const apiDocPath = path.join(packagePath, 'API.md');

        if (fs.existsSync(apiDocPath)) {
            return fs.readFileSync(apiDocPath, 'utf-8');
        }

        return { error: `API documentation for @nova/${packageName} not found` };
    }
}

module.exports = DocsMCPServer;

if (require.main === module) {
    const server = new DocsMCPServer(process.env.WORKSPACE_ROOT || process.cwd());
    console.log(JSON.stringify({
        agents: server.listAgents(),
        skills: server.listSkills()
    }, null, 2));
}
