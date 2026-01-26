---
description: 'Starts the Next.js web development server.'
---
# SKILL: START WEB SERVER

## CONTEXT
The user wants to work on the Web Dashboard (Next.js App Router).

## ACTIONS
1. **Navigate**: `cd apps/web`
2. **Install Dependencies** (if needed): `pnpm install`
3. **Run Dev Server**: `pnpm dev` (Runs on http://localhost:3000)
4. **Verify**: Open http://localhost:3000 in browser

## ERROR HANDLING
- **Port Already in Use**: Kill process on port 3000: `lsof -ti:3000 | xargs kill -9`
- **Dependencies Missing**: Run `pnpm install` from workspace root first.
- **Build Errors**: Check console output for TypeScript or ESLint errors.