# Dependency Security Report

## Before maintenance

`npm audit` reported 12 findings: 2 critical, 5 high, and 5 moderate. `npm audit --omit=dev` reported 3 findings: 1 critical and 2 high.

## Applied maintenance

| Dependency | Installed before | Action | Result |
| --- | --- | --- | --- |
| `zod` | 3.25.76 | Upgraded to 4.6.7 | Direct high-severity advisory resolved. |
| `@hookform/resolvers` | 3.10.0 | Upgraded to 5.2.2 | Compatible with Zod 4 after message-option migration. |
| `cross-spawn` | vulnerable transitive | Updated by `npm audit fix` | Critical transitive advisory resolved. |

## Final audit status

`npm audit` reports 10 findings: 1 critical, 4 high, and 5 moderate. The production-only audit retains Next.js as critical and bundled PostCSS as high.

| Dependency | Severity | Direct | Production impact | Fix status |
| --- | --- | --- | --- | --- |
| `next` 14.2.35 | Critical | Yes | Yes | Audit requires Next 16.5.2, a breaking migration. Not force-upgraded. |
| nested `postcss` via Next | High | Transitive | Yes | Coupled to Next major migration. |
| `eslint`/glob/minimatch chain | High/moderate | Development | No production runtime impact | Requires breaking lint/toolchain update. |

## Recommendation

Do not deploy with the unresolved critical Next.js advisory. Create a dedicated, tested Next 16 migration branch, including Node/runtime compatibility review and lint-script migration. Do not use `npm audit fix --force` as a substitute for that migration.
