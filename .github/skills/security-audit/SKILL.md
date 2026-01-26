---
description: 'Performs security audits on React Native and Next.js code.'
---
# SKILL: SECURITY AUDIT

## CONTEXT
The user needs a security review of mobile or web code to identify vulnerabilities.

## ACTIONS

### Pre-Audit Checklist
1. **Identify Scope**: Determine if auditing mobile (React Native) or web (Next.js) code
2. **Gather Context**: Read relevant files containing auth, storage, or API logic
3. **Run Search**: Use grep to find potential security anti-patterns

### Mobile (React Native) Security Scan
1. **Storage Check**: Search for `AsyncStorage` usage with sensitive data
   - `grep -r "AsyncStorage" apps/mobile/src/`
2. **Verify Secure Storage**: Ensure `expo-secure-store` is used for tokens/credentials
3. **Permissions Audit**: Review `app.json` for unnecessary permissions
4. **Hardcoded Secrets**: Search for API keys: `grep -r "AAAA|sk_|pk_" apps/mobile/`

### Web (Next.js) Security Scan
1. **Client State**: Search for `localStorage` usage with JWTs
   - `grep -r "localStorage.setItem" apps/web/`
2. **XSS Check**: Search for `dangerouslySetInnerHTML`
   - `grep -r "dangerouslySetInnerHTML" apps/web/`
3. **Server Actions**: Verify input validation on all form handlers
4. **Environment Vars**: Ensure secrets use `NEXT_PUBLIC_` prefix correctly

### Generate Security Report
1. **List Findings**: Categorize by severity (CRITICAL, HIGH, MEDIUM, LOW)
2. **Provide Fixes**: Include code snippets for remediation
3. **Document Reasoning**: Explain why each issue is a vulnerability

## ERROR HANDLING
- **No Files Found**: Verify the workspace structure matches expected paths
- **False Positives**: Review context before flagging as vulnerability
- **Uncertain Risk**: Mark as "Informational" rather than Critical
