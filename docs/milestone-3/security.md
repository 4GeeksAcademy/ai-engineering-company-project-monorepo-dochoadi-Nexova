# Milestone 3 — Security (CISO gate)

Results of the `security-gate` skill (`.agents/skills/security-gate/`), Claude Code's built-in `/security-review` and `/code-review`, and an independent review for Milestone 3. Policy: [`.agents/rules/security-and-data.md`](../../.agents/rules/security-and-data.md). Findings are recorded in the [issues log](./issues-log-m3.md) by ID; anything that changes behaviour is fixed only after the developer approves it.

## Earlier runs (S00d–S08)

Every step ran `bash .agents/skills/security-gate/check.sh 3` with everything staged: 7 PASS, exit 0 each time (results in [`verification.md`](./verification.md)). Until S08 the gate covered only the Milestone 2 site; the domain code in `src/` and the test page were not in its scope (M3-28).

## S09 — The gate extended to the domain code and the test page (2026-11-28)

### What the gate checks now

Authorised by the S09 prompt (protected checks, `AGENTS.md`): coverage was only added; no criterion was removed, loosened or skipped for the Milestone 2 pages.

| # | Criterion | Scope since S09 |
| --- | --- | --- |
| 1 | No secret patterns or tracked `.env` files | unchanged: every tracked file |
| 2 | No secret patterns in the git history | unchanged |
| 3 | No IPv4 addresses or `easypanel.host` URLs | unchanged |
| 4 | `pnpm audit --audit-level high` clean | unchanged |
| 5 | The static servers serve only their copies | the site (`dist/`) as before, **plus** the test page: `pnpm build:page`, `dist-page/` served on `127.0.0.1:8099`, and `/.env`, `/.git/config`, `/.mcp.json`, `/memory-bank/`, `/src/page.ts`, `/tsconfig.json` must not return 200 |
| 6 | No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `eval`, `document.write`, `localStorage`, `sessionStorage`, `fetch`, `XMLHttpRequest` | `validation.js` as before, **plus** `src/page.ts` and every `src/utils/*.ts` (failures list `file:line`) |
| 7 | CSP meta on every page; `rel="noopener noreferrer"` on `target="_blank"` | the 4 site pages as before, **plus** `src/index.html` |

### `security-gate` output

```text
$ bash .agents/skills/security-gate/check.sh 3
security-gate — Milestone 3
PASS [1] no secret patterns or .env files in tracked files
PASS [2] no secret patterns in the full git history (git log -p --all)
PASS [3] no IPv4 addresses (except 127.0.0.1 / 0.0.0.0) or easypanel.host URLs in tracked files
PASS [4] pnpm audit --audit-level high reports no high or critical vulnerabilities
PASS [5] static server (site: pnpm build:site, then http-server dist -d false) does not serve /.env /.git/config /.mcp.json /memory-bank/
PASS [5] static server (test page: pnpm build:page, then http-server dist-page -d false) does not serve /.env /.git/config /.mcp.json /memory-bank/ /src/page.ts /tsconfig.json
PASS [6] validation.js, src/page.ts and src/utils/*.ts have no innerHTML, outerHTML, insertAdjacentHTML, eval, document.write, localStorage, sessionStorage, fetch or XMLHttpRequest (7 files)
PASS [7] every site page and the test page have a CSP meta tag and rel="noopener noreferrer" on target="_blank" links (5 pages)
security-gate passed (no FAIL)
```

### Deliberate mistakes (the gate must fail)

| Mistake | Result |
| --- | --- |
| `target.innerHTML = "";` added to `src/page.ts` | `FAIL [6] … src/page.ts:89`, exit 1 |
| CSP meta removed from `src/index.html` | `FAIL [7] … src/index.html: no CSP meta`, exit 1 |
| Restored | 8 PASS, exit 0 |

### `/security-review`

Run on `main...HEAD` plus the working tree (S09): **no findings.** Checked: DOM XSS in `src/page.ts` (every value written with `textContent`; the only built selector uses the constant `AVAILABILITY_ORDER`), the CSP of `src/index.html`, the `dist-page/` allowlist and server flags, the pure domain functions (no file system, network or process use; the knowledge-base search filters by client first), the demo and the new package scripts (no untrusted input), the gate script changes (fixed paths, servers on `127.0.0.1`), and secrets or personal data (none; sample data is synthetic).

### Findings from `/code-review` and the independent review

Not security issues, recorded in the issues log: M3-70 (a skill in both lists scores twice, needs the developer), M3-71 (gate edits, authorised), M3-72 to M3-75 (fixed), M3-76 (`isValidEmail` accepts trailing or double dots, needs the developer), M3-77 (missing commit scope, accepted), M3-78 (the score does not defend against invalid data, needs the developer).

### Open items

- SEC-2 (`braces`, accepted) and M1-32 (`minimatch`, moderate, development tools only): unchanged, for the end-of-milestone decision review.
