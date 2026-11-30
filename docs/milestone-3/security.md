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

## Final run (S11) — before the pull request (2026-11-29)

Run on `feature/domain-models` at `9452711` (S10c), clean tree, before any S11 change to code (S11 changes only documents).

```text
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

Exit code 0, 8 PASS, 0 FAIL.

### `/security-review` (main...HEAD)

**No findings.** One reviewer read the code files of the whole branch; three candidates were dropped by the false-positive rules (confidence 1–2 of 10):

| Candidate | Why it is not a vulnerability |
| --- | --- |
| Sample names, emails and phone numbers compiled into `dist-page/js/` and served on port 8081 | Synthetic data with placeholder domains (`@email.com`, `@nexova.example`); no real person |
| A selector built from a string in `src/page.ts` (`input[value="…"]`) | The value comes from the constant `AVAILABILITY_ORDER`, never from what the user types |
| Port 8081 bound to `0.0.0.0` and forwarded by the devcontainer | The server serves only the `dist-page/` allowlist (criterion 5 above); the port stays Private |

Checked and safe: every value on the test page is written with `createElement` and `textContent` (no `innerHTML`, `eval` or inline handlers); the CSP of `src/index.html` (`script-src 'self'`, `connect-src 'none'`, `object-src 'none'`); `scripts/build-page.mjs` copies only `src/index.html` and the font into a freshly emptied `dist-page/`; `serve:page` uses the pinned `http-server@14.1.1` with directory listing off; the domain code and the demo use no file system, network, `process` or dynamic code; the new devcontainer line installs a pinned requirements file; the gate scripts use only constants and repository paths; no secret patterns in the added lines.

### `/code-review` (main...HEAD, medium)

Ten findings, none a security issue and none serious (each needs data that the validators already reject, or a field left empty on the internal page). Nothing in `src/` was changed, as the S11 prompt requires: M3-81 to M3-88 are open and need the developer, M3-89 is accepted, and one finding is M3-62 again. See [`issues-log-m3.md`](./issues-log-m3.md).

### Open items

- SEC-2 (`braces`, accepted) and M1-32 (`minimatch`, moderate, development tools only): planned for a later milestone (decision 17D); `pnpm audit --audit-level high` still passes (criterion 4).
