---
description: 'Manages Git operations: commits, branches, and synchronization.'
---
# SKILL: GIT MANAGEMENT

## CONTEXT
The user needs to perform version control operations on the monorepo.

## ACTIONS

### Create Feature Branch
1. **Check Status**: `git status`
2. **Create Branch**: `git checkout -b feature/[name]`
3. **Verify**: `git branch --show-current`

### Commit Changes
1. **Stage Files**: `git add .` or `git add [specific-files]`
2. **Commit**: `git commit -m "[type]: [description]"`
   - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`
3. **Verify**: `git log --oneline -1`

### Push to Remote
1. **Push Branch**: `git push origin [branch-name]`
2. **Set Upstream**: `git push -u origin [branch-name]` (first time)

### Sync with Main
1. **Fetch Latest**: `git fetch origin`
2. **Rebase**: `git rebase origin/main` or **Merge**: `git merge origin/main`
3. **Resolve Conflicts**: If conflicts occur, open conflicted files, resolve, then `git add .` and `git rebase --continue`

## ERROR HANDLING
- **Uncommitted Changes**: Use `git stash` before switching branches, `git stash pop` to restore.
- **Merge Conflicts**: Show conflict markers, guide user through resolution.
- **Failed Push**: Check if remote has new commits, pull/rebase first.