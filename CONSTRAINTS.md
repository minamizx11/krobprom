# Constraints — KrobProm (ครบพร้อม)

Last reviewed: 2027-01-02

## Floor (always enforced, no setup required)

- No new suppression comments: `@ts-ignore`, `@ts-expect-error`, `eslint-disable`
- No unimplemented stubs: `throw new Error("Not implemented")`, empty `catch {}` that swallows unexpected failures
- No skipped or deleted tests (`.skip`, `.only`) without a reason in the commit message
- No secrets, API keys, or private tokens in source code or `public/`
- No `eval()`, `new Function()`, or unsanitized `dangerouslySetInnerHTML` with user-controlled input
- All `target="_blank"` external links MUST include `rel="noopener noreferrer"`
- Do not change existing `/tools/<slug>` URL structure or break Client-side 100% (Zero Upload) behavior
- This file does not get weakened to make a change pass

## Enforced with numbers

| Dimension | Rule | Checked by | Runs at |
|-----------|------|-----------|---------|
| Types | Zero TypeScript errors | `npx tsc --noEmit` | every edit / task end |
| Lint | Zero ESLint errors | `npm run lint` | every edit / task end |
| Unit Tests | 100% Vitest test files & cases pass | `npx vitest run` | task end, CI |
| Static Build | 100% static pages export cleanly to `out/` (1,000 tools) | `npm run build` | task end, CI |
| Security: deps | Zero high or critical vulnerabilities | `npm audit --audit-level=high` | task end, CI |
| Browser Console | Zero console errors on `/`, flagship, student, and work pages | Chrome DevTools MCP (`list_console_messages`) | pre-release |
| Accessibility | Lighthouse Accessibility ≥ 98 (target 100), WCAG 2.1 AA contrast ≥ 4.5:1 | Chrome DevTools MCP (`lighthouse_audit`) | pre-release |
| Performance (CWV) | LCP ≤ 2500 ms, CLS ≤ 0.10, INP ≤ 200 ms | Chrome DevTools MCP (`performance_start_trace`) | pre-release |
| SEO & Best Practices | Lighthouse SEO = 100, Best Practices = 100 | Chrome DevTools MCP (`lighthouse_audit`) | pre-release |

Every row names the command or external tool that produces the verdict. At least one check is external (Lighthouse / Chrome DevTools / `npm audit`) rather than judged solely by our own unit tests.

## Measured, not yet enforced (Ratchets)

| Metric | Baseline (Before) | Current (After) | Direction |
|--------|-------------------|-----------------|-----------|
| Homepage initial JS (raw / gzipped) | 1,385.4 KB / 334.4 KB | 678.6 KB / 208.9 KB (-37.5% gz) | must not grow |
| Homepage LCP (lab, cold) | 176 ms | 179 ms | must stay ≤ 2500 ms |
| Homepage CLS | 0.00 | 0.02 | must stay ≤ 0.10 |
| Console errors on `/` | 8 errors + 1 issue | 0 errors, 0 issues | must stay 0 |
| Lighthouse Accessibility (Desktop / Mobile) | 96 / 96 | 100 / 100 | must not fall |
| Lighthouse Best Practices (Desktop / Mobile) | 96 / 96 | 100 / 100 | must not fall |
| Lighthouse SEO (Desktop / Mobile) | 100 / 100 | 100 / 100 | must not fall |

## Exceptions

| ID | Rule | Path | Reason | Owner | Expires |
|----|------|------|--------|-------|---------|
| — | None | — | — | — | — |
