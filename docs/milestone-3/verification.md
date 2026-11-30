# Milestone 3 — Verification guide

How to re-check every step of Milestone 3, with what really happened when the commands ran. A section is added only when its step runs. Failures stay recorded after they are fixed. Problems are cited by their ID in the [issues log](./issues-log-m3.md) or in the log of the milestone where they were produced.

## S00 — Kickoff and pause (2026-11-22)

### Delivered

- A readiness and consistency review (two kickoff runs), with nothing changed.
- The pause commit `95e64c5`: model, benchmark, learning log and a pause note in the memory.

### Commands

```bash
node --test "tests/site/**/*.test.*"
bash .agents/skills/update-memory-bank/check.sh
sha256sum docs/milestone-3/model.png docs/milestone-3/model.md docs/milestone-3/benchmark.md
git log --oneline -1 95e64c5
```

### Expected

- 15 site tests pass, the memory check passes, the three approved hashes, and the commit `95e64c5`.

### Result

- 15 of 15 site tests pass (exit 0). Before the pause the memory check failed criteria 2 and 5 (expected: no entry yet); at the commit it passed 5 of 5.
- The approved hashes matched.
- Lint, typecheck, build and the full gates were not run (a documentation-only checkpoint).

### Problems found and fixed

- Stale installs (M3-02) and missing Chromium and axe (M3-03): resolved in S00b; axe in the setup script is left for S10.
- Conflicting notes (M3-05 to M3-09, M3-15, M3-16, M3-19, M3-20, M3-30, M3-34, M3-36 to M3-38): resolved in S01.
- Two site tests that moving the briefing would break (M3-04): resolved in S01.
- Diagram test command, missing model details, benchmark contradiction (M3-14, M3-24, M3-25): resolved in `95e64c5`.
- Toolchain (M3-10 to M3-13): S02. Test page and gate coverage (M3-27 to M3-29): S08 and S09.

## S00b — Environment (reported on 2026-11-22)

### Delivered

- The three authorised installs of what the repository already pins. No tracked file changed and no commit.

### Commands

```bash
CI=true pnpm install --frozen-lockfile
python3 -m pip install --user -r .agents/skills/a11y-gate/requirements.txt
npx -y playwright@1.64.0-alpha-1790635538000 install chromium
pnpm lint; pnpm typecheck; pnpm build; pnpm test
bash .agents/skills/security-gate/check.sh 2
```

### Expected

- Every command exits 0; Tailwind, both Chromium builds, axe and both browser MCP servers work.

### Result

- The three installs exit 0.
- Tailwind 4.3.3, Chromium 1247 and 1248, axe and both browser MCP servers working.
- Lint, typecheck, 30 tests and `security-gate` (7 PASS) exit 0.
- **`pnpm build` exit 1:** 7 moderate Next.js advisories.

### Problems found and fixed

- M3-02 fixed, M3-03 fixed here except the setup script (S10).
- M1-31 (build blocked by the advisories): not fixed in this step; fixed in S00d.

## S00d — Next.js security patch (2026-11-22)

### Delivered

- `next` and `eslint-config-next` 16.4.6 in both apps, commit `f2ded98`.

### Commands

```bash
CI=true pnpm install --frozen-lockfile
pnpm lint; pnpm typecheck; pnpm build; pnpm test
pnpm audit; pnpm audit --prod
bash .agents/skills/security-gate/check.sh 2
bash .agents/skills/update-memory-bank/check.sh
```

### Expected

- Every check exits 0, except `pnpm audit`, which may list only `minimatch`.

### Result

- Lint, typecheck, build and test (30 tests: 15 package, 15 site) exit 0.
- `pnpm audit` exit 1 with 1 moderate `minimatch` advisory; `pnpm audit --prod` exit 0, no known vulnerabilities.
- `security-gate` exit 0, 7 PASS; memory check 5 PASS. Both apps answered 200.
- The accessibility gate was not run.

### Problems found and fixed

- M1-31: **Fixed** (7 moderate advisories; update to 16.4.6; build exit 0 and no Next.js advisory in the audit).
- Left open: M1-32 (`minimatch`), M1-33 (ESLint deprecated), M3-46 (the recap check does not see this commit). M3-45 (a wrong kickoff test) was fixed.

## S01 — Setup: briefing, evaluation matrix, decisions and conventions (2026-11-22)

### Delivered

- The official briefing at the root and its Spanish copy here; the Milestone 2 briefing archived unchanged.
- Evaluation matrix, decisions, this guide, the index, one issues log per milestone and the improvement backlog.
- The Milestone log, the closed Milestone 2 record, the rule updates and the stricter memory check (M3-31).

### Commands

```bash
git branch --show-current
sha256sum BRIEFING.md docs/milestone-3/BRIEFING.es.md docs/milestone-2/BRIEFING.md
git diff --quiet origin/main -- CONTEXT.md && echo "CONTEXT.md unchanged"
grep -cE "^\| (BE|FE|VIS|MOT|CODE|HTML|TS|CSS|SECU|ACC|PERF|SEO|DATA|TEST|OPS|DOC)-[0-9]+ " docs/improvements.md
grep -c "^## " docs/improvements.md
grep -cE "^\| E([1-9]|1[0-8]) " docs/milestone-3/evaluation.md
grep -cE "^\| F([1-9]|1[0-8]) " docs/milestone-3/evaluation.md
grep -cE "^\| X([1-9]|1[0-7]) " docs/milestone-3/evaluation.md
grep -cE "^\| (D|T|Q|B|H|P)[0-9]+ " docs/milestone-3/evaluation.md
grep -c "^| M3-" docs/milestone-3/issues-log-m3.md
node --test "tests/site/**/*.test.*"; echo "site-tests exit=$?"
pnpm lint; echo "lint exit=$?"
pnpm typecheck; echo "typecheck exit=$?"
pnpm build; echo "build exit=$?"
pnpm test; echo "test exit=$?"
pnpm audit; echo "audit exit=$?"
bash .agents/skills/update-memory-bank/check.sh; echo "exit=$?"
bash .agents/skills/security-gate/check.sh 3; echo "security exit=$?"
```

### Expected

- Branch `feature/domain-models`; hashes `7a2dead9…`, `f355238a…`, `de3eef75…`; `CONTEXT.md` unchanged.
- At least 15 backlog items in 16 areas; 18, 18, 17 and 39 evaluation rows; at least 44 issue rows.
- Every check exits 0, except `pnpm audit` (only `minimatch`).

### Result

- Branch and the three hashes as expected; `CONTEXT.md` unchanged.
- 42 backlog items in 16 areas; 18, 18, 17 and 39 evaluation rows; 53 issue rows.
- Site tests: 13 pass and 2 fail (exit 1) after the move, then 15 pass and 0 fail (exit 0) with the path fix.
- Lint, typecheck, build (Next.js 16.4.6) and test exit 0; 30 tests pass.
- `pnpm audit` exit 1: 1 moderate (`minimatch`), no Next.js advisory.
- Memory check: failed criterion 4 once during the step (exit 1), then 5 PASS (exit 0).
- M3-31 test in a throwaway clone:

  | Case | Criterion 5 | Exit |
  | --- | --- | --- |
  | Original script, staged change without a memory update | PASS (the defect) | 0 |
  | New script, staged change without a memory update | FAIL | 1 |
  | New script, staged change with a memory update | PASS | 0 |
  | New script, last commit with a memory update | PASS | 0 |
  | New script, last commit without a memory update | FAIL | 1 |

- `security-gate` (Milestone 3) exit 0, 7 PASS. The accessibility gate was not run (no page changed).

### Problems found and fixed

- M3-04: two site tests broke with the move; path fixed.
- M3-51: a memory link pointed to this file before it existed; file written.
- M3-31: the memory check accepted a step without a memory update; fixed.
- M2-13 and M2-14: the missing merge record and stale memory; fixed.
- M3-47: the briefing says "no AI"; accepted by the developer's decision.
- Left open: M3-48 (four unions named only in `model.md`), M3-52 (stale comment in the check), M3-53 (three ambiguities), M1-34 and M2-15 (for the decision review).

### Commit

- `dc68963` `[M3-S01] docs: start Milestone 3 with official briefing, evaluation matrix, decisions, conventions and issue logs` (recorded in S02).

## S02 — TypeScript setup, models and sample data (2026-11-27)

### Delivered

- `docs/milestone-3/brief.md`: the 4Geeks project page, unmodified (M3-55).
- Toolchain: root `tsconfig.json` (`src/` only, `erasableSyntaxOnly`, `types: ["node"]`, no `rootDir`), `src/package.json` (`"type": "module"`, M3-54), `@types/node` 24.19.2 at the root, scripts `typecheck:domain` and `test:domain`, both included in `typecheck` and `test`.
- `src/types/models.ts` (3 briefing interfaces and 6 unions, exact; 6 extensions, their unions and the computed types), `src/utils/levels.ts`, `src/data/sampleData.ts`.
- Tests: `levels.test.ts`, `sampleData.test.ts`, `briefingConformance.test.ts`, `noAny.test.ts`, with the helper `src/tests/helpers/briefing.ts`.
- README top rewritten (Nexova, what we automate, progress, 5 existing screenshots, the M3 commands); `model.md` union values (M3-48); the AI decision (M3-47); the M2 report link (M2-16).

### Commands

```bash
npx tsc --noEmit; echo "tsc exit=$?"
npx tsc --noEmit --listFilesOnly | grep -v node_modules
pnpm test:domain; echo "test:domain exit=$?"
pnpm lint; pnpm typecheck; pnpm build; pnpm test
node --test "src/tests/**/*.test.ts" 2>&1 | grep -c MODULE_TYPELESS
sha256sum BRIEFING.md docs/milestone-3/brief.md
git diff --cached HEAD -- pnpm-lock.yaml
bash .agents/skills/update-memory-bank/check.sh
bash .agents/skills/security-gate/check.sh 3
```

### Expected

- Every command exits 0; `tsc` checks only `src/`; 0 `MODULE_TYPELESS` warnings.
- `BRIEFING.md` `7a2dead9…` and `brief.md` `10e0a7cb…`; the lockfile changes only for `@types/node`.

### Result

- `npx tsc --noEmit` exit 0; `--listFilesOnly` lists the 8 files under `src/` and nothing from the apps.
- `pnpm test:domain`: 34 tests, 34 pass, 0 fail (levels 4, sample data 11, briefing conformance 10, no-any 9).
- `pnpm lint`, `pnpm typecheck` (both apps plus `typecheck:domain`), `pnpm build` and `pnpm test` exit 0; `pnpm test` runs 64 tests: 15 package, 15 site, 34 domain.
- 0 `MODULE_TYPELESS` warnings (the same check in a throwaway folder without `src/package.json` printed the warning).
- The checks can fail: with a temporary `phone: number`, `"Tech test"` and `taxId: any` in `models.ts`, 3 tests failed (31 pass); with the file restored, 34 pass.
- `brief.md` hash `10e0a7cb5f45cd42f8c4758a0d8f6ce82d390dfb430122eb6cdce5a47f578323`; `BRIEFING.md` unchanged.
- The lockfile diff is 3 lines: the root `@types/node` 24.19.2 entry.
- Memory check 5 PASS (exit 0). `security-gate` (Milestone 3), run with everything staged: 7 PASS, exit 0. The accessibility gate was not run (no page changed; the test page comes in S08).

### Problems found and fixed

- M3-54: the Node module-type warning; fixed with `src/package.json`.
- M3-55: the project page was not in the repo; `brief.md` added.
- M2-16: the M2 report linked the root briefing; repointed.
- M3-10 to M3-13, M3-17, M3-48 fixed; M3-47 accepted (developer decision, 2026-11-27).
- M3-59: a script that edited the issues logs deleted the M3 log's blank lines and put the M2-16 row outside its table; caught in the diff review and fixed before staging.
- Left open: M3-56 (rest of the README, S10), M3-57 (demo evidence, before S05), M3-58 (DOM types, S08), M3-35 (S06, S08).

### Commit

- `093ce54` `[M3-S02][E1][E9][E13] feat(domain): add TypeScript setup, domain models, level ladders and sample data` (recorded in S06).

## S03 — Search: linear and binary (2026-11-27)

### Delivered

- `src/utils/search.ts`: `findCandidateById`, `findCandidateByEmail` (trimmed, case-insensitive), `binarySearchCandidateBySalary` (iterative, ascending `expectedSalary`), and the extension `searchKnowledgeBase` (client filter first, then title, problem, solution or keywords; blank keyword → `[]`).
- `src/tests/search.test.ts`: 17 tests (linear search, binary search including empty, one element, repeated salaries and a longer list, the client-scoped knowledge base, and frozen inputs).
- Recorded only: three S05/S06 recommendations in `decisions.md`; DATA-20 to DATA-24 and TEST-03 in `docs/improvements.md`.

### Commands

```bash
npx tsc --noEmit; echo "tsc exit=$?"
pnpm test:domain; echo "test:domain exit=$?"
pnpm lint; pnpm typecheck; pnpm build; pnpm test
grep -nE "^export function" src/utils/search.ts
git diff --stat HEAD -- package.json pnpm-lock.yaml tsconfig.json src/types src/data
# Deliberate mistakes (each on a copy, then restored)
sed -i 's/      high = mid - 1;/      high = mid;/' src/utils/search.ts            # 1
sed -i 's/while (low <= high)/while (low < high)/' src/utils/search.ts           # 1b
sed -i 's/articles.filter((article) => article.clientId === clientId).filter/articles.filter/' src/utils/search.ts  # 2
node --test src/tests/search.test.ts
bash .agents/skills/update-memory-bank/check.sh
bash .agents/skills/security-gate/check.sh 3
```

### Expected

- Every check exits 0; 4 exported functions; no change to `package.json`, the lockfile, `tsconfig.json`, the types or the sample data.
- Every deliberate mistake makes at least one test fail.

### Result

- `npx tsc --noEmit` exit 0; `pnpm test:domain` 53 tests, 53 pass, 0 fail (17 new in `search.test.ts`; the no-any test now also covers the 2 new files).
- `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm test` exit 0; `pnpm test` runs 83 tests: 15 package, 15 site, 53 domain.
- `grep` lists 4 exported functions; the protected files and folders are unchanged.
- Deliberate mistakes:

  | Mistake | Result |
  | --- | --- |
  | 1. `high = mid` | The run never ended: the search loops forever and was killed after 120 s (`--test-timeout` cannot stop a loop that never yields; M3-60) |
  | 1b. `while (low < high)` | 4 fail: "binary search finds every briefing salary at its sorted index", "… on a longer list finds every element", "… on one element: found and not found", "… with repeated salaries returns any matching index" |
  | 2. Client filter removed | 3 fail: "searchKnowledgeBase returns only the requested client's articles", "… keeps the original order", "… returns [] for a blank keyword, an unknown client or no match" |
  | Restored | 17 of 17 search tests pass; 53 of 53 domain tests |

- Memory check 5 PASS (exit 0). `security-gate` (Milestone 3), run with everything staged: 7 PASS, exit 0. The accessibility gate was not run (no page changed).

### Problems found and fixed

- M3-60: a binary-search mistake that loops forever hangs the run instead of naming a failing test; accepted (a hang is still a failure), option recorded as TEST-03. Mistake 1b was added so that binary search also has a named failing run.
- M3-61: the first draft of the non-mutation test copied the frozen list (`[...frozen]`), which made it changeable again; rewritten before the first run to pass deeply frozen lists to the functions.

### Commit

- `50d8b05` `[M3-S03][E4][E5] feat(search): add linear and binary candidate search and client-scoped knowledge-base search` (recorded in S06).

## S04 — Filters and sorting (2026-11-27)

### Delivered

- `src/utils/collections.ts`: the 5 briefing functions (`filterCandidatesBySkills`, `filterCandidatesBySeniority`, `filterCandidatesByAvailability`, `sortCandidatesBySalary`, `sortCandidatesByExperience`); the addition `sortCandidatesByFields` with its type `CandidateSortCriterion` (in this file, the only user); the extensions `filterTicketsByClient`, `filterTicketsByStatus`, `sortTicketsByAge`.
- `src/tests/collections.test.ts` (18 tests) and the helper `src/tests/helpers/frozen.ts`.
- The no-trailer rule in `AGENTS.md`, `.agents/rules/git-workflow.md` and `systemPatterns.md` (M3-62).

### Commands

```bash
npx tsc --noEmit; echo "tsc exit=$?"
pnpm test:domain; echo "test:domain exit=$?"
pnpm lint; pnpm typecheck; pnpm build; pnpm test
grep -nE "^export function" src/utils/collections.ts
git diff --stat HEAD -- package.json pnpm-lock.yaml tsconfig.json src/data src/utils/search.ts
# Deliberate mistakes (one at a time, then restored)
sed -i 's/  return \[...candidates\].sort((a, b) => byNumber(a.expectedSalary/  return candidates.sort((a, b) => byNumber(a.expectedSalary/' src/utils/collections.ts  # 1
sed -i 's/  return skill.trim().toLowerCase();/  return skill.trim();/' src/utils/collections.ts                                                       # 2
sed -i 's/  return tickets.filter((ticket) => ticket.clientId === clientId);/  return [...tickets];/' src/utils/collections.ts                     # 3
node --test src/tests/collections.test.ts
bash .agents/skills/update-memory-bank/check.sh
bash .agents/skills/security-gate/check.sh 3
```

### Expected

- Every check exits 0; 9 exported functions; no change to `package.json`, the lockfile, `tsconfig.json`, the sample data or `search.ts`.
- Every deliberate mistake makes at least one test fail by name.

### Result

- `npx tsc --noEmit` exit 0; `pnpm test:domain` 74 tests, 74 pass, 0 fail (18 new; the no-any test also covers the 3 new files).
- `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm test` exit 0; `pnpm test` runs 104 tests: 15 package, 15 site, 74 domain.
- `grep` lists 9 exported functions; the protected files are unchanged.
- Deliberate mistakes:

  | Mistake | Result |
  | --- | --- |
  | 1. Salary sort on the original (`candidates.sort`) | 1 fails: "no function changes its input (frozen lists passed directly, compared with a copy)" |
  | 2. Case-sensitive skills | 1 fails: "filterCandidatesBySkills ignores capital letters and spaces" |
  | 3. No client filter in `filterTicketsByClient` | 3 fail: "filterTicketsByClient never returns another client's ticket", "filterTicketsByStatus after filterTicketsByClient: one client's open tickets", "no function changes its input …" |
  | Restored | 18 of 18 collection tests pass; 74 of 74 domain tests |

- Mistake 1 is caught only by the frozen-input test: the ascending-salary test still passes, because sorting the shared sample in place also gives the right order. That is exactly the case the frozen test exists for (M3-61 lesson).
- Memory check 5 PASS (exit 0). `security-gate` (Milestone 3), run with everything staged: 7 PASS, exit 0. The accessibility gate was not run (no page changed).

### Problems found and fixed

- M3-62: the S02 commit `093ce54` has a `Co-Authored-By` trailer; accepted (history is never rewritten), with the no-trailer rule added.
- M3-18 (ticket part): tested here; the KPI part stays for S06.
- No new defect in the code: every test passed on the first run.

### Commit

- `bf6b86b` `[M3-S04][E2][E3] feat(collections): add candidate filters, single and multi-field sorting, and ticket filters` (recorded in S06).

## S05 — Scoring, ranking and grouping (2026-11-27)

### Delivered

- `src/types/models.ts` (extensions part only): `ScoreWarning` (12 values) and `ScoreBreakdown.warnings`. The briefing interfaces are unchanged (`briefingConformance.test.ts` passes).
- `src/utils/levels.ts`: `AVAILABILITY_ORDER`.
- `src/utils/transformations.ts`: `getCandidateScoreBreakdown`, `calculateCandidateScore` (the sum of the breakdown), `rankCandidatesForVacancy` (ties per decision 13B), `groupCandidatesBySeniority`, `isHighMatch`.
- `src/demo.ts` and the script `pnpm demo` (decision 13D); `src/tests/transformations.test.ts` (27 tests).
- Decisions 13A–D recorded; items 2, 9 and 12 updated.

### Commands

```bash
npx tsc --noEmit; echo "tsc exit=$?"
pnpm test:domain; echo "test:domain exit=$?"
pnpm demo; echo "demo exit=$?"
pnpm lint; pnpm typecheck; pnpm build; pnpm test
grep -nE "^export function" src/utils/transformations.ts
git diff --stat HEAD -- pnpm-lock.yaml tsconfig.json src/data src/utils/search.ts src/utils/collections.ts
git diff HEAD -- package.json | grep "^[+-] "
# Deliberate mistakes (one at a time, then restored)
sed -i 's/points: Math.min(40, base + preferred)/points: base + preferred/' src/utils/transformations.ts                                    # 1
sed -i 's/expected \* 100 <= vacancy.salaryRangeMax \* 120/expected * 100 < vacancy.salaryRangeMax * 120/' src/utils/transformations.ts   # 2
# 3: delete the AVAILABILITY_ORDER line of the ranking comparison
node --test src/tests/transformations.test.ts
bash .agents/skills/update-memory-bank/check.sh
bash .agents/skills/security-gate/check.sh 3
```

### Expected

- Every check exits 0; 5 exported functions in `transformations.ts`; the demo prints Carolina 100, María 92, Juan 20 with their warnings.
- No change to the lockfile, `tsconfig.json`, the sample data, `search.ts` or `collections.ts`; in `package.json` only the `demo` line.
- Every deliberate mistake makes at least one test fail by name.

### Result

- `npx tsc --noEmit` exit 0; `pnpm test:domain` 104 tests, 104 pass, 0 fail (27 new; the no-any test also covers the 3 new files).
- `pnpm demo` exit 0; `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm test` exit 0; `pnpm test` runs 134 tests: 15 package, 15 site, 104 domain.
- 5 exported functions; the protected files are unchanged; `package.json` gains only `"demo": "node src/demo.ts"` (plus the comma on the line before it).
- Demo output:

```text
Ranking for V-2024-0892 "Senior Full-Stack Developer" (TechCorp Solutions)
Score = skills (40) + experience (20) + seniority (15) + English (15) + salary (10). A ranking aid: the consultant decides.

1. Carolina Silva (C-2024-0453): 100/100  HIGH MATCH
   skills 40 · experience 20 · seniority 15 · English 15 · salary 10
   missing required skills: React
   warnings: none
2. María González (C-2024-0451): 92/100  HIGH MATCH
   skills 40 · experience 20 · seniority 7 · English 15 · salary 10
   missing required skills: none
   warnings: preferred-points-capped, salary-below-range
3. Juan Pérez (C-2024-0452): 20/100
   skills 0 · experience 10 · seniority 0 · English 0 · salary 10
   missing required skills: TypeScript, Node.js
   warnings: missing-required-skills, experience-below-range, seniority-mismatch, english-below-required, salary-below-range

Candidates by seniority:
   Junior: Juan Pérez
   Semi-Senior: María González
   Senior: Carolina Silva
   Lead: none
   Executive: none
```

- Deliberate mistakes:

  | Mistake | Result |
  | --- | --- |
  | 1. No 40-point cap | 3 fail: "María González scores 92 …", "ranking on the briefing sample: Carolina 100, María 92, Juan 20", "skills: 10 per preferred skill, at most 20, and the part at most 40 (preferred-points-capped)" |
  | 2. `<` instead of `≤` for 120 % | 1 fails: "salary: exactly 120 % of the maximum gives 5; just above gives 0; both warn salary-above-range" |
  | 3. No availability tie-break | 1 fails: "ranking tie: sooner availability goes first" |
  | Restored | 27 of 27 scoring tests pass; 104 of 104 domain tests |

- Memory check 5 PASS (exit 0). `security-gate` (Milestone 3), run with everything staged: 7 PASS, exit 0. The accessibility gate was not run (no page changed).

### Problems found and fixed

- M3-57: fixed, the demo starts here (decision 13D).
- M3-53: two of three questions decided (13B, 13C); the spelling question stays for S06.
- M3-63 (open, needs the developer): the stored process scores 82 and 10 in `sampleData.ts` and the `model.md` sample line are stale after decision 13A.
- New open question (`decisions.md`, DATA-25): Carolina Silva scores 100 while missing React, with no warning.
- The 120 % limit is computed in whole numbers (`expected × 100 ≤ max × 120`), so a rounding error cannot drop the exact limit.

### Review fixes (S05b, 2026-11-27)

The developer's review (decisions 13E–G) before the S05 commit.

- **Delivered:**
  - `"under-half-required-skills"` added to `ScoreWarning`;
  - `missing-required-skills` now fires for any missing required skill; scores unchanged;
  - stored scores SP-2026-0002 82 → 92 and SP-2026-0003 10 → 20 (SP-2026-0001 and SP-2026-0004 were already 100 = current);
  - 3 new scoring tests and 1 new sample-data test ("every stored process score equals the current calculated score");
  - `model.png` replaced by the developer (`4dfde36c…`).
- **First attempt stopped:** `model.png` still had the old hash `5872dd18…` (the new file had not reached the Codespace); nothing was changed until the developer copied it.
- **Result:**
  - `npx tsc --noEmit` exit 0; `pnpm test:domain` 108 tests, 108 pass, 0 fail;
  - `pnpm demo`, `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm test` exit 0; `pnpm test` runs 138 tests: 15 package, 15 site, 108 domain;
  - in the sample data only the two `score` lines change.
- **Deliberate mistakes:**

  | Mistake | Result |
  | --- | --- |
  | 1. Any-missing warning removed | 5 fail: "Carolina Silva scores 100 (40/20/15/15/10) with missing-required-skills (React)", "Juan Pérez scores 20 (0/10/0/0/10) with six warnings, none of them capped points", "missing skills: below 50 % gives missing-required-skills and under-half-required-skills", "missing skills: exactly 50 % gives missing-required-skills only", "skills: 10 per preferred skill, at most 20, and the part at most 40 (preferred-points-capped)" |
  | 2. SP-2026-0002 score back to 82 | 1 fails: "every stored process score equals the current calculated score" |
  | Restored | 108 of 108 domain tests pass |

- **Demo output after the fixes:**

```text
Ranking for V-2024-0892 "Senior Full-Stack Developer" (TechCorp Solutions)
Score = skills (40) + experience (20) + seniority (15) + English (15) + salary (10). A ranking aid: the consultant decides.

1. Carolina Silva (C-2024-0453): 100/100  HIGH MATCH
   skills 40 · experience 20 · seniority 15 · English 15 · salary 10
   missing required skills: React
   warnings: missing-required-skills
2. María González (C-2024-0451): 92/100  HIGH MATCH
   skills 40 · experience 20 · seniority 7 · English 15 · salary 10
   missing required skills: none
   warnings: preferred-points-capped, salary-below-range
3. Juan Pérez (C-2024-0452): 20/100
   skills 0 · experience 10 · seniority 0 · English 0 · salary 10
   missing required skills: TypeScript, Node.js
   warnings: missing-required-skills, under-half-required-skills, experience-below-range, seniority-mismatch, english-below-required, salary-below-range

Candidates by seniority:
   Junior: Juan Pérez
   Semi-Senior: María González
   Senior: Carolina Silva
   Lead: none
   Executive: none
```

- **Checks with everything staged:** memory check 5 PASS (exit 0); `security-gate` (Milestone 3) 7 PASS, exit 0.
- **Problems found and fixed:** M3-63 (stored scores) and M3-64 (missing must-have without a warning) fixed; M3-53 fully decided (spelling built in S06).

### Commit

- `37acd6e` `[M3-S05][E6][E15] feat(scoring): add explainable candidate score with warnings, ranking, grouping and demo` (recorded in S06; includes the S05b review fixes).

## S06 — Reports and KPIs (2026-11-27)

### Delivered

- `src/utils/transformations.ts`:
  - the 4 briefing reports: `countCandidatesByStatus`, `calculateAverageSalary`, `findTopSkills` (most common spelling, decision 13G), `calculateVacancyFillRate`;
  - the extensions `countProcessesByStage`, `calculateAverageTimeToHire`, `getSlaStatus`, `calculateL1ResolutionRate`, `calculateAverageResolutionHours`, `calculateOverrideRate` (decision 14);
  - the constants `SLA_HOURS` (imported from `packages/shared/company.ts`) and `SLA_AT_RISK_HOURS`.
- `src/demo.ts`: the recruitment report and the per-client KPIs with SLA status at a fixed `REPORT_TIME`.
- `src/tests/reports.test.ts`: 26 tests.
- Records: decision 14 (pending approval); the S02–S05 commit hashes added to this guide and the learning log.

### Commands

```bash
npx tsc --noEmit; echo "tsc exit=$?"
pnpm test:domain; echo "test:domain exit=$?"
pnpm demo; echo "demo exit=$?"
pnpm lint; pnpm typecheck; pnpm build; pnpm test
grep -nE "^export (function|const)" src/utils/transformations.ts
grep -rnE "new Date\(\)|Date\.now\(" src/utils src/demo.ts
git diff --stat HEAD -- pnpm-lock.yaml package.json tsconfig.json packages src/data src/types src/utils/search.ts src/utils/collections.ts src/utils/levels.ts
# Deliberate mistakes (one at a time, then restored)
sed -i 's/      if (key === "" || seen.has(key)) continue;/      if (key === "") continue;/' src/utils/transformations.ts                                  # a
sed -i 's/  if (elapsed > SLA_HOURS) return "Breached";/  if (elapsed >= SLA_HOURS) return "Breached";/' src/utils/transformations.ts             # b
sed -i 's/  const resolved = tickets.filter((ticket) => ticket.status === "Resolved");/  const resolved = tickets;/' src/utils/transformations.ts  # c
node --test src/tests/reports.test.ts
bash .agents/skills/update-memory-bank/check.sh
bash .agents/skills/security-gate/check.sh 3
```

### Expected

- Every check exits 0, except the no-current-date `grep` (exit 1 = none found).
- 15 exported functions and 2 constants in `transformations.ts`.
- The demo shows the values of decision 12 (S06 rows).
- No change to the lockfile, `package.json`, `tsconfig.json`, `packages/`, the sample data, the types, `search.ts`, `collections.ts` or `levels.ts`.

### Result

- `npx tsc --noEmit` exit 0; it now also checks `packages/shared/company.ts` (reached through the SLA import).
- `pnpm test:domain` 135 tests, 135 pass, 0 fail (26 new; the no-any test also covers `reports.test.ts`).
- `pnpm demo`, `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm test` exit 0; `pnpm test` runs 165 tests: 15 package, 15 site, 135 domain.
- 17 exports (15 functions, 2 constants); no current date in `src/utils` or the demo; the protected files are unchanged.
- Demo output (the part added in S06):

```text
Recruitment report (all sample data):
   candidates by status: Active 3 · In process 0 · Hired 0 · Inactive 0
   average expected salary: 4500 USD
   top 4 skills: Node.js (2), PostgreSQL (2), React (2), TypeScript (2)
   fill rate: 25 %
   processes by stage: Screening 1 · Interview 1 · Technical test 0 · Final interview 1 · Offer 0 · Rejected 0 · Hired 1
   average time to hire: 42.33 days

Per client (one client's data only; SLA 24 h, report time 2026-11-05T10:00:00.000Z):
   TechCorp Solutions (CL-001, Valencia):
      ranking override rate: 33.33 % of 3 decisions
      L1 resolution rate: 100 % · average resolution: 1.5 h
      TK-2026-0001 Resolved L1: On time
      TK-2026-0002 Open L2: Breached
   Palmera Retail (CL-002, Miami):
      ranking override rate: 0 % of 0 decisions
      L1 resolution rate: 0 % · average resolution: 20 h
      TK-2026-0003 Open L1: At risk
      TK-2026-0004 Resolved L2: On time
```

- Deliberate mistakes:

  | Mistake | Result |
  | --- | --- |
  | a. A skill counted every time it appears | 1 fails: "findTopSkills counts a skill once per candidate, even when listed twice" |
  | b. `>=` instead of `>` for the 24 h breach | 1 fails: "SLA boundaries for an open ticket: 19.99 h On time, 20 h At risk, 24 h At risk, 24 h + 1 ms Breached" |
  | c. No resolved-only filter in the L1 rate | 4 fail: "CL-001 (filtered by client): L1 rate 100 …", "CL-002 (filtered by client): L1 rate 0 …", "no hired process or no resolved ticket gives 0, not an error", "one client's support KPIs never include another client's tickets" |
  | Restored | 26 of 26 report tests pass; 135 of 135 domain tests |

- Memory check 5 PASS (exit 0). `security-gate` (Milestone 3), run with everything staged: 7 PASS, exit 0. The accessibility gate was not run (no page changed).
- In mistake c, the "all tickets: L1 rate 50" test still passed: the 4 sample tickets give 2 L1 of 4, which is also 50 % (TEST-05).

### Problems found and fixed

- M3-18 (KPI part), M3-21 (the SLA import) and M3-33 (the two-client composition): fixed and tested.
- M3-35: the S06 part is done; the S08 page build is left.
- M3-53: the spelling rule is built.
- S00 gap 2: the S02–S05 commit hashes are now recorded.
- No defect in the new code: every test passed on the first run.

### Commit

- `c804a5c` `[M3-S06][E6][E15] feat(reports): add recruitment reports, support KPIs and SLA status` (recorded in S07).

## S07 — Validations (2026-11-28)

### Delivered

- New `src/utils/validations.ts`:
  - `isValidEmail`, `validateCandidate`, `validateVacancy` (the briefing signatures);
  - `validateSelectionProcess`, `validateClientCompany`, `validateSupportTicket` (the extensions, returning `ValidationResult`).
  - Every rule is checked and all broken rules are returned, in order, with the messages of decision 15.
- `src/data/sampleData.ts`: only added lines, `sampleInvalidCandidate` (synthetic, `expectedSalary` 0 and the email `not-an-email`).
- `src/demo.ts`: validates before scoring; ranks only the valid candidates; prints "Manual review (not scored)" and a sample-data validation line.
- `src/tests/validations.test.ts`: 42 tests.
- Decision 14 recorded as approved; decision 15 (A–C) recorded.

### Commands

```bash
npx tsc --noEmit; echo "tsc exit=$?"
pnpm test:domain; echo "test:domain exit=$?"
pnpm demo; echo "demo exit=$?"
pnpm lint; pnpm typecheck; pnpm build; pnpm test
grep -nE "^export function" src/utils/validations.ts
grep -rnE "new Date\(\)|Date\.now\(" src/utils src/demo.ts
git diff --stat HEAD -- pnpm-lock.yaml package.json tsconfig.json packages src/types src/utils/search.ts src/utils/collections.ts src/utils/levels.ts src/utils/transformations.ts
git diff HEAD -- src/data/sampleData.ts | grep -E "^-[^-]"
# Deliberate mistakes (one at a time, then restored)
sed -i 's/  return Number.isFinite(value) \&\& value >= min \&\& value <= max;/  return Number.isFinite(value) \&\& value > min \&\& value <= max;/' src/utils/validations.ts  # a
# b: in isValidEmail, take the text after the FIRST "@" as the domain instead of requiring exactly one "@"
sed -i '/"an Open ticket must not have resolvedAt"\],/d' src/utils/validations.ts                                                             # c
node --test src/tests/validations.test.ts
bash .agents/skills/update-memory-bank/check.sh
bash .agents/skills/security-gate/check.sh 3
```

### Expected

- Every check exits 0, except the no-current-date `grep` and the removed-lines `grep` (exit 1 = none found).
- 6 exported functions in `validations.ts`.
- The demo keeps the S06 ranking and reports and adds the manual-review block.
- No change to the lockfile, `package.json`, `tsconfig.json`, `packages/`, the types or the other utils; `sampleData.ts` only gains lines.

### Result

- `npx tsc --noEmit` exit 0; `pnpm test:domain` 179 tests, 179 pass, 0 fail (42 new; the no-any test also covers the 2 new files).
- `pnpm demo`, `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm test` exit 0; `pnpm test` runs 209 tests: 15 package, 15 site, 179 domain.
- 6 exported functions; no current date; the protected files are unchanged; `sampleData.ts` has no removed line.
- The demo output compared with S06 (`diff`) only gains three blocks: the validation line, the manual-review block and the sample-data validation line.
- Demo output:

```text
Validation: vacancy V-2024-0892 valid; 3 of 4 candidates valid

Ranking for V-2024-0892 "Senior Full-Stack Developer" (TechCorp Solutions)
Score = skills (40) + experience (20) + seniority (15) + English (15) + salary (10). A ranking aid: the consultant decides.

1. Carolina Silva (C-2024-0453): 100/100  HIGH MATCH
   skills 40 · experience 20 · seniority 15 · English 15 · salary 10
   missing required skills: React
   warnings: missing-required-skills
2. María González (C-2024-0451): 92/100  HIGH MATCH
   skills 40 · experience 20 · seniority 7 · English 15 · salary 10
   missing required skills: none
   warnings: preferred-points-capped, salary-below-range
3. Juan Pérez (C-2024-0452): 20/100
   skills 0 · experience 10 · seniority 0 · English 0 · salary 10
   missing required skills: TypeScript, Node.js
   warnings: missing-required-skills, under-half-required-skills, experience-below-range, seniority-mismatch, english-below-required, salary-below-range

Manual review (not scored):
   Test Candidate (invalid data) (C-TEST-9001): expectedSalary must be greater than 0; email must be a valid email address

Candidates by seniority:
   Junior: Juan Pérez
   Semi-Senior: María González
   Senior: Carolina Silva
   Lead: none
   Executive: none

Recruitment report (all sample data):
   candidates by status: Active 3 · In process 0 · Hired 0 · Inactive 0
   average expected salary: 4500 USD
   top 4 skills: Node.js (2), PostgreSQL (2), React (2), TypeScript (2)
   fill rate: 25 %
   processes by stage: Screening 1 · Interview 1 · Technical test 0 · Final interview 1 · Offer 0 · Rejected 0 · Hired 1
   average time to hire: 42.33 days

Per client (one client's data only; SLA 24 h, report time 2026-11-05T10:00:00.000Z):
   TechCorp Solutions (CL-001, Valencia):
      ranking override rate: 33.33 % of 3 decisions
      L1 resolution rate: 100 % · average resolution: 1.5 h
      TK-2026-0001 Resolved L1: On time
      TK-2026-0002 Open L2: Breached
   Palmera Retail (CL-002, Miami):
      ranking override rate: 0 % of 0 decisions
      L1 resolution rate: 0 % · average resolution: 20 h
      TK-2026-0003 Open L1: At risk
      TK-2026-0004 Resolved L2: On time

Sample data validation: clients 2 of 2 · processes 4 of 4 · tickets 4 of 4 valid
```

- Deliberate mistakes:

  | Mistake | Result |
  | --- | --- |
  | a. `>` instead of `>=` (experience 0) | 2 fail: "boundaries: experience 0 and 50 valid; -1 and 51 invalid", "boundaries: score 0 and 100 valid; -1 and 101 invalid" (the score shares the range helper) |
  | b. `isValidEmail` accepts two `@` | 1 fails: "isValidEmail: a@b, @b.c, a@.c, a@b., 'a b@c.d', a@@b.c and the empty string are invalid" |
  | c. Rule 15A removed | 2 fail: "ticket rule 4 (15A): an Open ticket must not have resolvedAt", "edge: several broken rules at once are all returned, in order" |
  | Restored | 42 of 42 validation tests pass; 179 of 179 domain tests |

- Memory check 5 PASS (exit 0). `security-gate` (Milestone 3), run with everything staged: 7 PASS, exit 0. The accessibility gate was not run (no page changed).
- Vacancy rule 5 (`salaryRangeMax must be greater than 0`) cannot fail alone: a max of 0 also breaks rule 6, or rule 4 when the minimum is 0 or less. Its test checks the exact pair and that the message is present (noted under decision 15).

### Problems found and fixed

- M3-65: an "Open" ticket could have a `resolvedAt` date; fixed by rule 15A.
- S00 finding 2: S06's commit `c804a5c` is now recorded above.
- No defect in the new code: every test passed on the first run.

### Commit

- `08c0590` `[M3-S07][E7][E14] feat(validations): add business-rule validations and manual review in the demo` (recorded in S08).

## S08 — Test page and finished demo (2026-11-28)

### Delivered

- The test page:
  - `src/index.html`: English, the Milestone 2 CSP, one `h1`, a skip link, landmarks, four sections with labelled forms and `aria-live` results;
  - `src/page.ts`: DOM code that only calls the domain functions on the sample data, with `createElement`/`textContent`;
  - `src/page.css`: imports the root `tailwind.css` theme.
- The build:
  - `tsconfig.page.json` (decision 16A);
  - `scripts/build-page.mjs` (copies only the HTML and the font);
  - `package.json` scripts `build:page` and `serve:page` (port 8081);
  - `.gitignore` `dist-page/`.
- The root `tsconfig.json` gains `lib: ["ES2022", "DOM"]` (16B).
- `src/demo.ts` gains a first section with search, filters, sorting, the level helpers, `isValidEmail`, `calculateCandidateScore`, the ticket filters and the knowledge-base search, so every exported function of `src/utils/` is used.
- `src/tests/page.test.ts`: 6 tests.
- Three screenshots in `docs/milestone-3/screenshots/`.
- Rules: `accessibility.md` covers the page (16D), and `monorepo-structure.md` describes it.

### Commands

```bash
npx tsc --noEmit; pnpm test:domain; pnpm demo
pnpm build:page; find dist-page -type f | sort
pnpm lint; pnpm typecheck; pnpm build; pnpm test
pnpm build:site; git status --short styles.css
grep -rnE "new Date\(\)|Date\.now\(" src/utils src/demo.ts src/page.ts
git diff --stat HEAD -- pnpm-lock.yaml tsconfig.base.json packages src/types src/utils src/data .devcontainer .agents/skills
git diff HEAD -- package.json tsconfig.json .gitignore | grep -E "^[-+][^-+]"
# Browser check (throwaway Playwright script outside the repo, not committed):
npx http-server@14.1.1 dist-page -p 8099 -a 127.0.0.1 -d false -c-1 -s
python3 page_check.py docs/milestone-3/screenshots
# Deliberate mistakes (one at a time, then restored): (a) an innerHTML line in page.ts; (b) rewriteRelativeImportExtensions removed from tsconfig.page.json; (c) seniorityDistance removed from the demo
node --test src/tests/page.test.ts; pnpm build:page
bash .agents/skills/update-memory-bank/check.sh
bash .agents/skills/security-gate/check.sh 3
```

### Expected

- Every check exits 0, except the no-current-date `grep` (exit 1 = none found).
- `dist-page/` holds only `index.html`, `page.css`, the font and `js/` with `.js` files.
- `styles.css` is unchanged after `build:site`.
- No change to the lockfile, `tsconfig.base.json`, `packages/`, the types, the utils, the sample data, `.devcontainer/` or the skills.
- In `package.json` only the two new scripts; in `tsconfig.json` only the `lib` line; in `.gitignore` only `dist-page/`.

### Result

- `npx tsc --noEmit` exit 0 (now also checks `src/page.ts`); `pnpm test:domain` 187 tests, 187 pass, 0 fail (6 new, plus the no-any test for the 2 new `.ts` files).
- `pnpm demo`, `pnpm build:page`, `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test` and `pnpm build:site` exit 0; `pnpm test` runs 217 tests: 15 package, 15 site, 187 domain.
- `styles.css` is unchanged; there is no current date; the protected files are unchanged; the three config diffs are exactly the lines above.
- The built copy (`find dist-page -type f | sort`), with no `.ts` and no dotfile:

```text
dist-page/assets/fonts/instrument-sans-latin.woff2
dist-page/index.html
dist-page/js/packages/shared/company.js
dist-page/js/src/data/sampleData.js
dist-page/js/src/page.js
dist-page/js/src/types/models.js
dist-page/js/src/utils/collections.js
dist-page/js/src/utils/levels.js
dist-page/js/src/utils/search.js
dist-page/js/src/utils/transformations.js
dist-page/js/src/utils/validations.js
dist-page/page.css
```

- The demo's new first section:

```text
Search, filters and sorting (briefing sample):
   find by id C-2024-0453: Carolina Silva
   find by email JUAN.PEREZ@email.com: Juan Pérez
   binary search on [2800, 4200, 6500]: 4200 → 1, 5000 → -1
   with TypeScript and Node.js: María González, Carolina Silva
   Senior: Carolina Silva
   available Immediate or 2 weeks: Juan Pérez, Carolina Silva
   by experience, most first: Carolina Silva, María González, Juan Pérez
   by salary then name: Juan Pérez, María González, Carolina Silva
   English C1 vs B2: 1 (positive = above) · Semi-Senior to Senior: 1 level
   isValidEmail("not-an-email"): false · calculateCandidateScore(María): 92
   CL-001: open tickets, oldest first: TK-2026-0002 · knowledge base "password": KB-2026-0001
   CL-002: open tickets, oldest first: TK-2026-0003 · knowledge base "password": none
```

  The rest of the demo output (from "Validation:") is byte-identical to S07's (compared with `diff`).
- Browser check (Chromium through Playwright, `dist-page/` served on `127.0.0.1:8099`):

  | Check | Result |
  | --- | --- |
  | One control per section | candidates "TypeScript, react" → "2 of 4 candidates"; binary search 5000 → "Index -1 (not found)"; ranking "high matches only" → Carolina and María with the "High match" badge, Juan hidden, manual review shown; top 2 skills → "Node.js (2), PostgreSQL (2)"; client CL-002 → TK-2026-0003 "At risk", no CL-001 ticket |
  | Console | 0 errors, 0 warnings |
  | Requests | 11 files (the page, `page.css`, the font, 8 modules including `js/packages/shared/company.js`), 0 failed; `document.fonts.check` true for Instrument Sans |
  | axe (`axe-playwright-python`) | 0 violations of any impact |
  | Keyboard | Tab reaches all 26 controls in DOM order, each with a 3 px solid focus outline (the `datetime-local` field takes 6 extra Tabs for its date parts, the browser's normal behaviour) |
  | 320 px | horizontal overflow 0 px |

- Memory check 5 PASS (exit 0). `security-gate` (Milestone 3), run with everything staged: 7 PASS, exit 0. Its criterion 7 still checks only the 4 Milestone 2 pages, and the gates do not cover `src/index.html` yet (M3-28, S09). The page itself was checked with the browser check above; `a11y-gate` was not run (S09 extends it to the page).
- Screenshots: `docs/milestone-3/screenshots/test-page-desktop.png` (1280 px, full page), `test-page-mobile-320.png` (320 px, full page), `test-page-ranking.png` (the ranking section).
- Deliberate mistakes:

  | Mistake | Result |
  | --- | --- |
  | a. An `innerHTML` line in `page.ts` | 1 fails: "page.ts writes no HTML strings and never reads the current time" |
  | b. `rewriteRelativeImportExtensions` removed | `pnpm build:page` exit 2: `error TS5096: Option 'allowImportingTsExtensions' can only be used when either 'noEmit' or 'emitDeclarationOnly' is set.` (the build cannot emit `.ts` imports a browser cannot load) |
  | c. `seniorityDistance` removed from the demo | 1 fails: "every exported function of src/utils/ is used in src/demo.ts" (missing: `seniorityDistance`) |
  | Restored | `pnpm build:page` exit 0; 187 of 187 domain tests pass |

### Problems found and fixed

- M3-66: the page test first failed on the word "innerHTML" in a comment of `page.ts`; the comment was reworded and the test kept strict.
- M3-27, M3-29, M3-35, M3-57 and M3-58: fixed (page build, accessibility scope, shared import in the browser, the finished demo, DOM types).
- In the throwaway browser script (not committed), the first keyboard run stopped at the `datetime-local` field because Chromium gives it one Tab per date part; the script now allows repeated focus on the same field. This was not a page defect.
- S00 finding 2: S07's commit `08c0590` is recorded above.
- M3-67 (found in the developer's review): the "Expected salary (USD, binary search)" label wrapped to two lines, so its input sat lower than "Candidate id" and "Email". The label is now "Expected salary (USD)" and "Uses binary search on the salaries sorted from low to high" is a hint below the input (`aria-describedby="search-salary-hint"`). Every field of the candidate, search and support forms is a subgrid (`grid grid-rows-subgrid row-span-2/3`), with hints below the inputs: the tallest label in a row sets the label height for all, so the inputs in a row always start at the same height. Re-check (throwaway Playwright script): input `top` equal in every row at 1280, 1024 and 768 px (1280 px: skills/seniority 550.13, sort/order 781.69, id/email/salary 1668.64, top skills 3349.17, client/time/keyword 3879.86; at 768 px "Knowledge-base keyword" wraps and all three support labels become 54 px tall, inputs still equal at 4143.52); axe 0 violations at 1280 and 320 px; 0 px overflow at 320 px; 0 console errors and failed requests; the three screenshots retaken.

### Commit

- `061cbed` `[M3-S08] feat(test-page): add Tailwind test page for the domain functions and finish the demo` (recorded in S09; includes the M3-67 alignment fix).

## S09 — Quality gates and full re-check (2026-11-28)

### Delivered

- **The gates extended (authorised by the S09 prompt; only additions):**
  - `security-gate`: criterion 5 also builds and serves `dist-page/` (and checks `/src/page.ts` and `/tsconfig.json`); criterion 6 also scans `src/page.ts` and `src/utils/*.ts`; criterion 7 also checks `src/index.html`.
  - `a11y-gate`: also builds and serves `dist-page/` and runs every criterion on the test page (`--label test-page`, output in `docs/milestone-3/a11y/test-page/`); new criterion 9 (form fields in a row start at the same height at 1280 px); criterion 5 tolerates the extra Tabs inside a native date/time input; the test page still runs when no site page exists (M3-75).
  - Diff size (`git diff --numstat`): `security-gate/check.sh` +50 −37 (criterion 5 moved into a function used twice), `security-gate/SKILL.md` +8 −5, `a11y-gate/check.sh` +46 −17, `a11y-gate/a11y_check.py` +73 −6, `a11y-gate/SKILL.md` +7 −5. The full diffs are in the review patch.
- **Reviews:** `/code-review` (9 findings), `/security-review` (no findings) and an independent `general-purpose` reviewer on 16 criteria.
- **Small fixes from the reviews:** M3-72, M3-73 and M3-74 in `src/page.ts`; M3-75 in `a11y-gate/check.sh`.
- **Tests (only additions):**
  - `src/tests/quality.test.ts`: 16 tests (no current time, randomness, `console` or Node `process`; no top-level `let`/`var`; explicit return types; the 5 utility files);
  - 4 edge-case tests in `search.test.ts`, `transformations.test.ts` and `reports.test.ts`.
- **Records:** the evaluation matrix re-checked (every row has a result); `docs/milestone-3/security.md` and `accessibility.md`.

### Commands

```bash
npx tsc --noEmit; pnpm test:domain; pnpm demo
pnpm lint; pnpm typecheck; pnpm build; pnpm test
bash .agents/skills/security-gate/check.sh 3
bash .agents/skills/a11y-gate/check.sh 3
git diff --stat HEAD -- pnpm-lock.yaml package.json tsconfig.json tsconfig.page.json .devcontainer src/types src/data index.html application.html es validation.js motion.js tailwind.css
git diff HEAD -- src/tests | grep -cE "^-[^-]"
bash .agents/skills/update-memory-bank/check.sh
```

### Expected

- Every check exits 0.
- The a11y gate lists the 4 site pages and the test page, with criterion 9.
- No change to the lockfile, `package.json`, the tsconfigs, `.devcontainer/`, the types, the sample data or the site files.
- `src/tests` only gains lines; `styles.css` unchanged.

### Result

- `npx tsc --noEmit` exit 0; `pnpm test:domain` 208 tests, 208 pass, 0 fail (21 new: 16 quality, 4 edge cases, 1 more no-any file); `pnpm demo`, `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm test` exit 0; `pnpm test` runs 238 tests: 15 package, 15 site, 208 domain.
- `security-gate`: 8 PASS lines (criterion 5 once for the site, once for the test page), exit 0 (`security.md`).
- `a11y-gate`: 95 PASS, 0 FAIL, 0 SKIP (4 site pages and the test page, 19 checks each), exit 0; criterion 9: 2 rows on each site form page, 4 on the test page (`accessibility.md`).
- `src/tests`: 0 removed lines; the protected files unchanged; `styles.css` unchanged.
- Deliberate mistakes:

  | Mistake | Gate or test | Result |
  | --- | --- | --- |
  | `innerHTML` added to `src/page.ts` | `security-gate` | `FAIL [6] … src/page.ts:89`, exit 1 |
  | CSP meta removed from `src/index.html` | `security-gate` | `FAIL [7] … src/index.html: no CSP meta`, exit 1 |
  | The M3-67 bug rebuilt (plain `<div>`s, long salary label) | `a11y-gate` | `FAIL [9] test-page/index.html @1280px … search-form: search-id -1809.4, search-email -1809.4, search-salary -1782.2`, exit 1 |
  | `process.env.HOME` in `src/utils/search.ts` | `quality.test.ts` | fails "src/utils/search.ts: no current time, randomness, console or process" |
  | Return type removed from `findCandidateById` | `quality.test.ts` | fails "… every exported function has an explicit return type" |
  | A top-level `let` in `search.ts` | `quality.test.ts` | fails "… no top-level let or var, no export let (no shared mutable state)" |
  | Restored | all | both gates exit 0; 208 of 208 domain tests pass |

- Report times on the test page (M3-74): `2026-11-05T10:00` → `10:00:00.000Z`, `2026-11-05T10:00:30` → `10:00:30.000Z`, `2026-11-05T10:00:30.5` → `10:00:30.500Z`.

### `/code-review` (main...HEAD, medium)

| # | Finding | File:line | Outcome | Why |
| --- | --- | --- | --- | --- |
| 1 | A skill in both the required and preferred lists scores twice | `src/utils/transformations.ts:47` | Needs the developer (M3-70) | Changes the score or the vacancy validation |
| 2 | The working tree edits the protected gate scripts | `.agents/skills/a11y-gate/a11y_check.py:147` | No change (M3-71) | Explicitly authorised by the S09 prompt; only coverage added |
| 3 | "No candidate scores 90 or more." shown with the filter off | `src/page.ts:227` | Fixed (M3-72) | Small, local text fix |
| 4 | Binary search covers fewer candidates than the other searches | `src/page.ts:170` | Fixed (M3-73) | The row now names the list it searches |
| 5 | A report time with seconds becomes an invalid date | `src/page.ts:268` | Fixed (M3-74) | Small, local parsing fix |
| 6 | `a11y-gate` exits before the test page when no site page exists | `.agents/skills/a11y-gate/check.sh:44` | Fixed (M3-75) | Adds coverage; authorised |
| 7 | `isValidEmail` accepts trailing or double dots | `src/utils/validations.ts:41` | Needs the developer (M3-76) | Changes decision 7 |
| 8 | The S02 commit `093ce54` has a `Co-Authored-By` trailer | (history) | No change (M3-62) | Already recorded; history is never rewritten |
| 9 | The M3-S00 and M3-S01 commits have no `(<scope>)` | (history) | Accepted (M3-77) | History is never rewritten |

### `/security-review`

No findings (details in `security.md`).

### Independent reviewer (a separate `general-purpose` agent, given only the repo, the briefing, `decisions.md` and the criteria)

| Criterion | Verdict | Evidence (summary) |
| --- | --- | --- |
| E10 | PASS | One file per responsibility; `normalizeSkill` defined twice (CODE-03) |
| E11 | PASS | The score split into one helper per part; small validation predicates |
| E12 | PASS | camelCase functions, PascalCase types, UPPER_SNAKE constants |
| E16 | PASS | No module-level `let`/`var`; time passed as `now`; `findTopSkills` changes only Maps it creates |
| E17 | PASS | `?? null` when not found; -1 on empty; 0 for empty averages; `topN <= 0` → `[]`; every key in the counts |
| E18 | PASS | No `any`; `const` throughout; explicit return types |
| D8 | PASS | Every parameter and return type annotated |
| D9 | PASS | Same as E11 |
| B1 | PASS | Interfaces match the briefing field for field |
| B2 | PASS | Rules match the briefing; sample values match decision 12; 204 tests passed at the time |
| B3 | **CHANGES** | `scoreExperience` gives 20 points for a NaN experience; repeated required skills count separately; the functions rely on validation before scoring (M3-78, needs the developer) |
| B4 | PASS | Every briefing rule enforced, NaN and Infinity rejected, all errors collected; `isValidEmail` accepts `a@b..c` and `x@b.c.` (M3-76) |
| B5 | PASS | Same as E10; `transformations.ts` is the largest file (CODE-04) |
| B6 | PASS | Same as E12 |
| B7 | PASS | Sorts copy first; frozen-input tests |
| B8 | PASS | Same as E16 |

Other observations, recorded in the backlog: the duplicated `normalizeSkill` (CODE-03), blank entries in `filterCandidatesBySkills` (DATA-32), the mutable `supportSla` object (CODE-05), the inline briefing result shapes (kept: they are the briefing's signatures), and Carolina's 100 while missing React (decided in 13E: the warning shows it).

### Edge cases per exported function

| File | Function | Empty input | Not found | Invalid value |
| --- | --- | --- | --- | --- |
| `levels.ts` | `compareEnglishLevel` | n/a: two levels | n/a | n/a: union-typed input, checked by `tsc` |
| `levels.ts` | `seniorityDistance` | n/a: two levels | n/a | n/a: union-typed input, checked by `tsc` |
| `search.ts` | `findCandidateById` | findCandidateById returns null on an empty list | findCandidateById returns null when the id is not found | n/a: any id is a valid search |
| `search.ts` | `findCandidateByEmail` | findCandidateByEmail returns null when not found or the list is empty | same test | findCandidateByEmail with an empty or blank email returns null (S09) |
| `search.ts` | `binarySearchCandidateBySalary` | binary search returns -1 on an empty list | binary search returns -1 for a missing salary, below and above every salary | binary search with a NaN target returns -1 and stops (S09) |
| `search.ts` | `searchKnowledgeBase` | searchKnowledgeBase returns [] for a blank keyword, an unknown client or no match | same test (unknown client, no match) | same test (blank keyword) |
| `collections.ts` | `filterCandidatesBySkills` | every function returns [] for an empty input list | filterCandidatesBySkills returns [] when nobody has the skill | n/a: blank required skills are stripped by callers (DATA-32) |
| `collections.ts` | `filterCandidatesBySeniority` | every function returns [] for an empty input list | filterCandidatesBySeniority keeps the exact level only (Lead → []) | n/a: union-typed input, checked by `tsc` |
| `collections.ts` | `filterCandidatesByAvailability` | every function returns [] for an empty input list | filterCandidatesByAvailability matches any of the given statuses (Not available → []) | same test (empty status list → []) |
| `collections.ts` | `sortCandidatesBySalary` | every function returns [] for an empty input list | n/a: a sort finds nothing | n/a: data is validated before it is scored (decision 15C) |
| `collections.ts` | `sortCandidatesByExperience` | every function returns [] for an empty input list | n/a: a sort finds nothing | n/a: data is validated before it is scored (decision 15C) |
| `collections.ts` | `sortCandidatesByFields` | every function returns [] for an empty input list | n/a: a sort finds nothing | sortCandidatesByFields with no criteria keeps the original order in a new array |
| `collections.ts` | `filterTicketsByClient` | every function returns [] for an empty input list | filterTicketsByClient never returns another client's ticket (CL-999 → []) | n/a: any id is a valid filter |
| `collections.ts` | `filterTicketsByStatus` | every function returns [] for an empty input list | n/a | filterTicketsByStatus with one and with two statuses (empty list → []) |
| `collections.ts` | `sortTicketsByAge` | every function returns [] for an empty input list | n/a: a sort finds nothing | n/a: dates validated by `validateSupportTicket` |
| `transformations.ts` | `getCandidateScoreBreakdown` | skills: a vacancy with no required skills gives 0 and vacancy-has-no-required-skills | missing skills: below 50 % gives … (no skill found) | n/a: data is validated before it is scored (decision 15C); M3-78 (needs the developer) |
| `transformations.ts` | `calculateCandidateScore` | same as the breakdown | same as the breakdown | n/a: data is validated before it is scored (decision 15C); M3-78 |
| `transformations.ts` | `rankCandidatesForVacancy` | ranking returns a new list of { candidate, score } and never changes its input ([] → []) | n/a | n/a: data is validated before it is scored (decision 15C) |
| `transformations.ts` | `groupCandidatesBySeniority` | groupCandidatesBySeniority on an empty list gives 5 empty lists | n/a: every level is a key | n/a: union-typed input, checked by `tsc` |
| `transformations.ts` | `isHighMatch` | n/a: one number | n/a | isHighMatch: NaN is not a high match (S09) |
| `transformations.ts` | `countCandidatesByStatus` | empty inputs: every average and rate is 0, and both counts have every key at 0 | n/a: every status is a key | n/a: union-typed input, checked by `tsc` |
| `transformations.ts` | `calculateAverageSalary` | same empty-inputs test (0) | n/a | n/a: data is validated before it is scored (decision 15C) |
| `transformations.ts` | `findTopSkills` | same empty-inputs test ([]) | n/a | findTopSkills: topN 0 or negative gives []; findTopSkills does not count a skill that is only spaces (S09) |
| `transformations.ts` | `calculateVacancyFillRate` | same empty-inputs test (0) | no hired process or no resolved ticket gives 0, not an error | n/a: union-typed input, checked by `tsc` |
| `transformations.ts` | `countProcessesByStage` | same empty-inputs test (every stage 0) | n/a: every stage is a key | n/a: union-typed input, checked by `tsc` |
| `transformations.ts` | `calculateAverageTimeToHire` | same empty-inputs test (0) | no hired process or no resolved ticket gives 0, not an error | n/a: dates validated by `validateSelectionProcess` |
| `transformations.ts` | `getSlaStatus` | n/a: one ticket | n/a | SLA: a now before createdAt counts as 0 h (On time); an invalid `now` is guarded by the page |
| `transformations.ts` | `calculateL1ResolutionRate` | same empty-inputs test (0) | no hired process or no resolved ticket gives 0, not an error | n/a: union-typed input, checked by `tsc` |
| `transformations.ts` | `calculateAverageResolutionHours` | same empty-inputs test (0) | same test (only open tickets → 0) | n/a: dates validated by `validateSupportTicket` |
| `transformations.ts` | `calculateOverrideRate` | same empty-inputs test (0) | n/a | n/a: union-typed input, checked by `tsc` |
| `validations.ts` | `isValidEmail` | isValidEmail: … and the empty string are invalid | n/a | same test (7 invalid forms); M3-76 for trailing or double dots |
| `validations.ts` | `validateCandidate` | edge: a skills list of only spaces fails; a phone of only spaces fails | n/a | edge: NaN experience, Infinity salary and an invalid date give their error and never throw |
| `validations.ts` | `validateVacancy` | vacancy rule 1: requiredSkills must contain at least 1 skill | n/a | edge: NaN experience, Infinity salary … (Infinity salary) |
| `validations.ts` | `validateSelectionProcess` | process rule 1–3 (empty ids) | n/a | process rule 5 and 6 (invalid dates); same edge test |
| `validations.ts` | `validateClientCompany` | client rule 1, 2 and 4 (empty name, taxId, services) | n/a | client rule 3 (invalid email) |
| `validations.ts` | `validateSupportTicket` | ticket rule 1 (empty clientId) | n/a | ticket rule 2 (invalid date), 3–6 |

### Problems found and fixed

- M3-28: fixed (the gates cover `src/` and the test page).
- M3-67: now has an automatic check (`a11y-gate` criterion 9).
- M3-68: the criterion 9 output named the form `<Node>`; fixed.
- M3-69: the purity test flagged a parameter named `process`; fixed.
- M3-72 to M3-75: the four small review fixes.
- Needs the developer: M3-70, M3-76, M3-78. Accepted: M3-71, M3-77.

### Commit

- `de8366c` `[M3-S09][E8][E10][E11][E12][E16][E17][E18] chore(quality): extend the gates to the domain code and test page and re-check every criterion` (recorded in S10).

## S10 — Documentation and devcontainer (2026-11-29)

### Delivered

- **Kickoff findings closed:** S09 recorded as committed (`de8366c`) in the memory bank, this guide and the learning log.
- **Plan:** the steps S10b (final audit, read-only, run twice) and S10c (the decision-review fixes and `docs/milestone-3/how-to-validate.md`) added to the evaluation matrix and the memory bank.
- **`README.md` finished (M3-56), one line per change:**
  - "Progress": Milestone 3 "S00–S10 done".
  - "What exists", Milestone 3 row: the stale "So far (S06)" replaced by what exists now (models, search, filters and sorts, explained score and ranking, reports and support KPIs, validations with manual review, the test page), and that both gates cover the domain code and the test page since S09.
  - "Screenshots": the test page (`docs/milestone-3/screenshots/test-page-desktop.png`) after the model image, with alt text and its caption.
  - "How to run it": the two gate commands, each with a comment.
  - Test page note: port 8081 is forwarded by the devcontainer with the label "Test page"; "keep the port Private" kept.
  - "Run the tests": `pnpm test` also runs the Milestone 3 domain tests (the old comment left them out).
  - Template guide (M3-79): `docker-compose.yml` is marked "not created yet" in the root-files table and the repository tree; it does not exist.
- **Milestone log:** the S10 line in `docs/README.md` and `docs/README.es.md`.
- **Devcontainer (the last task, no rebuild):**
  - `devcontainer.json`: port 8081 forwarded, label "Test page";
  - `post-create.sh`: installs the `a11y-gate` requirements after Playwright (M3-03).

### Commands

```bash
node -e "JSON.parse(require('fs').readFileSync('.devcontainer/devcontainer.json','utf8')); console.log('devcontainer JSON OK')"
node -p "const d=require('./.devcontainer/devcontainer.json'); JSON.stringify([d.forwardPorts, d.portsAttributes['8081']])"
bash -n .devcontainer/post-create.sh && echo "post-create syntax OK"
python -m pip install --user -r .agents/skills/a11y-gate/requirements.txt | tail -1
node -e "<README link check: every ](./…) path exists>"
npx tsc --noEmit; pnpm test; pnpm demo; pnpm lint; pnpm typecheck; pnpm build
bash .agents/skills/security-gate/check.sh 3
bash .agents/skills/a11y-gate/check.sh 3
git diff --stat HEAD -- src package.json pnpm-lock.yaml tsconfig.json tsconfig.page.json tsconfig.base.json .agents index.html application.html es validation.js motion.js tailwind.css BRIEFING.md CONTEXT.md
git diff HEAD -- .devcontainer
bash .agents/skills/update-memory-bank/check.sh
```

### Expected

- Every exit 0. The link check prints "missing: none". `forwardPorts` ends with `8080,8081`, and the 8081 label is "Test page".
- No code, test, gate, config or site change. The `.devcontainer` diff has only the port, the label and the install line. `styles.css` unchanged.

### Result

- **Devcontainer checks:**
  - "devcontainer JSON OK";
  - `[[3000,3001,8000,5678,8080,8081],{"label":"Test page"}]`;
  - "post-create syntax OK";
  - the install line, run once by hand: "Requirement already satisfied: axe-playwright-python==0.1.8 …" for every package, exit 0. No rebuild.
- **README link check:** "53 links, missing: none", exit 0.
- **Code checks:** `npx tsc --noEmit`, `pnpm test` (15 package, 15 site, 208 domain), `pnpm demo`, `pnpm lint`, `pnpm typecheck` and `pnpm build` all exit 0.
- **Gates:** `security-gate` 8 PASS, exit 0. `a11y-gate` 95 PASS, 0 FAIL, 0 SKIP, exit 0; criterion 9 still passes (2 rows on each site form page, 4 on the test page).
- **Protected files:** the code, test, gate, config and site diff is empty.
- **`.devcontainer` diff:** `forwardPorts` gains `8081` (one changed line), the `8080` label line gains a comma, the `8081` label line, and the install line in `post-create.sh`.
- **Screenshots and `styles.css`:** the a11y gate rewrote `docs/milestone-3/a11y/index-forced-colors.png` and `es-index-forced-colors.png`. They differ slightly on every run because of the landing animations, and no page changed in this step, so both were restored with `git restore`. `styles.css` is unchanged.

### Problems found and fixed

- M3-03: fixed (`post-create.sh` installs axe).
- M3-56: fixed (the README reviewed).
- M3-79: the template guide claimed a `docker-compose.yml` that does not exist; corrected.
- Kickoff findings 1 and 2 closed (S09's status and hash).

### Commit

- `9d53933` `[M3-S10] docs(milestone-3): finish the README and records, forward port 8081 and install axe in the devcontainer` (recorded in S10c).

## S10c — Decision review fixes and validation guides (2026-11-29)

### Delivered

- **Decision 17 (the developer's decision review after the S10b Run 1 audit):**
  - 17A: the score defends itself: guards on experience and salary, de-duplicated skill lists, blank skills ignored; two new warnings, `invalid-experience-data` and `invalid-salary-data`.
  - 17B: `validateVacancy` rule 7.
  - 17C: the stricter `isValidEmail`.
  - 17D: the learning-log addendum, the M3-52 comment and security rule 16 (M2-15).
- **Tests (only added):** 11 tests, 7 in `transformations.test.ts` and 4 in `validations.test.ts`. No existing test expectation changed: every email that was invalid before is still invalid.
- **Guides:** `docs/milestone-3/how-to-validate.md` (92 criteria rows and the quick check) and `docs/milestone-3/test-page-guide.md`, with 4 screenshots `screenshots/guide-*.png`. Both are linked from the M3 index and the root README.

### Commands

```bash
npx tsc --noEmit; pnpm test:domain; pnpm demo; pnpm lint; pnpm typecheck; pnpm build; pnpm test
bash .agents/skills/security-gate/check.sh 3
bash .agents/skills/a11y-gate/check.sh 3
bash -n .agents/skills/update-memory-bank/check.sh
git diff HEAD -- .agents/skills
git diff --stat HEAD -- .devcontainer package.json pnpm-lock.yaml tsconfig*.json src/data index.html application.html es validation.js motion.js tailwind.css BRIEFING.md CONTEXT.md
git diff HEAD -- src/tests | grep -E "^-[^-]"
# Deliberate mistakes (one at a time, then restored):
#  a: delete the experience guard line in scoreExperience
#  b: required/preferred = vacancy lists without uniqueSkills
#  c: delete the rule-7 line in validateVacancy
#  d: drop `|| email.includes("..")` from isValidEmail
node --test src/tests/transformations.test.ts src/tests/validations.test.ts
# Browser: pnpm serve:page, then a throwaway Playwright walk-through of test-page-guide.md (not committed)
bash .agents/skills/update-memory-bank/check.sh
```

### Expected

- Every exit 0, except `removed test lines` (exit 1 = none).
- The demo prints the same values as S10; the `.agents/skills` diff is one comment line; the protected-files diff is empty; links "missing: none".

### Result

- **Code checks:** `npx tsc --noEmit`, `pnpm demo`, `pnpm lint`, `pnpm typecheck` and `pnpm build` exit 0. `pnpm test:domain` runs 219 tests, all pass (11 new). `pnpm test` runs 15 package, 15 site and 219 domain tests.
- **Demo:** unchanged. Carolina 100, María 92, Juan 20; manual review of C-TEST-9001 with its 2 errors; 4500 USD, 25 %, 42.33 days; override rate 33.33 %; CL-001 100 % and 1.5 h; CL-002 0 % and 20 h; TK1 On time, TK2 Breached, TK3 At risk, TK4 On time. Every sample record still passes its validator.
- **Gates:** `security-gate` 8 PASS. `a11y-gate` 95 PASS, 0 FAIL; criterion 9 on the test page finds 4 aligned rows.
- **Memory check script:** `bash -n` OK. The `.agents/skills` diff is the one comment line (M3-52).
- **Protected files and tests:** the protected-files diff is empty; no test line was removed.
- **Screenshots:** the a11y gate rewrote the two landing forced-colors screenshots, restored with `git restore`.
- **Links:** the step's one-line check reported `README.md: … missing: https ×7`, because its pattern stops at the `:` of `https://` (M3-80). Checked again with external links skipped: `README.md` 55 relative links, `how-to-validate.md` 6, `test-page-guide.md` 6 and `docs/milestone-3/README.md` 18, none missing. The 7 external links are the template's 4Geeks and contributor links.
- **`isValidEmail` (17C), run directly:**
  - true: the 3 sample emails, `a@b.c`, `ana.gomez@mail.co.uk`;
  - false: `ana@mail.com.`, `ana@mail..com`, `.ana@mail.com`, `ana.@mail.com`, `ana..b@mail.com`, `ana@.mail.com`, `a@b`, `@b.c`, `a@.c`, `a@b.`, `a b@c.d`, `a@@b.c`, the empty string.
- **Deliberate mistakes:**

  | Mistake | Result |
  | --- | --- |
  | a. No experience guard | 3 fail: "17A: NaN, Infinity or negative experience gives 0 experience points …", "17A: a NaN vacancy minimum experience …", "17A: invalid data never throws and frozen inputs stay unchanged" |
  | b. No skill de-duplication | 3 fail: "17A: a blank required skill is ignored", "17A: a required skill repeated as React, react and ' React ' counts once", "17A: invalid data never throws …" |
  | c. No rule 7 | 1 fails: "vacancy rule 7: preferredSkills must not repeat a required skill (Docker required, ' docker' preferred)" |
  | d. `isValidEmail` accepts `..` | 1 fails: "17C: isValidEmail rejects ana@mail.com., ana@mail..com, …" |
  | Restored | 219 of 219 pass |

- **Walk-through of `test-page-guide.md`** (Chromium through Playwright, port 8081; the first run had four script errors, see below):

  | Step | Expected | Seen | OK |
  | --- | --- | --- | --- |
| C1 skills TypeScript, Node.js | 2 of 4 candidates: María González, Carolina Silva | 2 of 4 candidates: María González, Carolina Silva | OK |
| C2 sort by expected salary, descending | Carolina Silva, María González, Juan Pérez, Test Candidate (invalid data) | Carolina Silva, María González, Juan Pérez, Test Candidate (invalid data) | OK |
| C3 invalid candidate card | Invalid: expectedSalary must be greater than 0; email must be a valid email address | shown | OK |
| C4 search (defaults: C-2024-0453, JUAN.PEREZ@email.com, 4200) | Carolina Silva · Juan Pérez · Index 1: María González | Carolina Silva · Juan Pérez · Index 1: María González | OK |
| C5 salary 5000 | Index -1 (not found) | Index -1 (not found) | OK |
| R1 Rank candidates | Carolina 100, María 92, Juan 20; 2 High match badges; manual review: Test Candidate with 2 errors | badges 2; scores and review as expected | OK |
| R2 only high matches | Carolina and María only | Juan hidden | OK |
| P1 Update report (top 4) | Active 3 · In process 0 · Hired 0 · Inactive 0; 4500 USD; Node.js (2), PostgreSQL (2), React (2), TypeScript (2); 25 %; Screening 1 · Interview 1 · Technical test 0 · Final interview 1 · Offer 0 · Rejected 0 · Hired 1; 42.33 days | all shown | OK |
| P2 top 2 | Top 2 skills: Node.js (2), PostgreSQL (2) | shown | OK |
| S1 TechCorp Solutions, 2026-11-05 10:00 UTC, 'password' | 33.33 % of 3 decisions; 100 % (target 40 % or more); 1.5 h (target under 24 h); TK-2026-0001 · Resolved · L1 · Chat: SLA On time; TK-2026-0002 · Open · L2 · Email: SLA Breached; KB-2026-0001: Resetting a password | all shown | OK |
| S2 Palmera Retail, same time and keyword | 0 % of 0 decisions; 0 % (target 40 % or more); 20 h (target under 24 h); TK-2026-0003 · Open · L1 · Widget: SLA At risk; TK-2026-0004 · Resolved · L2 · Phone: SLA On time; No article found for this client. | all shown | OK |
| Q1 Tab through the page | every control reached in order, each with a focus ring | 26 controls, in order: True, without a ring: none (date field: 6 extra Tabs for its parts) | OK |
| Q2 form rows aligned at 1280 px (a11y-gate criterion 9) | equal tops in each row | [[-2904, -2904], [-2672, -2672], [-1785, -1785, -1785], [426, 426, 426]] | OK |
| Q3 phone width (375 px) | nothing cut off, no sideways scroll | 0 px sideways overflow | OK |
| Q4 open /BRIEFING.md on 8081 | not found (404) | HTTP 404: | OK |
| Q4 open /.env on 8081 | not found (404) | HTTP 404: | OK |
| Console (while using the page) | no errors | none | OK |

- **Edge cases added to the S09 table** (new invalid-value rows):

  | File | Function | Invalid value | Test |
  | --- | --- | --- | --- |
  | `transformations.ts` | `getCandidateScoreBreakdown` / `calculateCandidateScore` | NaN, Infinity or negative experience; NaN vacancy experience bounds | "17A: NaN, Infinity or negative experience …", "17A: a NaN vacancy minimum experience …" |
  | `transformations.ts` | same | NaN, 0 or Infinity expected salary; NaN salary bounds | "17A: NaN, 0 or Infinity expected salary …", "17A: a NaN vacancy salary minimum …" |
  | `transformations.ts` | same, and `rankCandidatesForVacancy` | repeated or blank required skills; frozen invalid inputs | "17A: a required skill repeated …", "17A: a blank required skill is ignored", "17A: invalid data never throws …" |
  | `validations.ts` | `validateVacancy` | a preferred skill that repeats a required one | "vacancy rule 7: …" |
  | `validations.ts` | `isValidEmail` | dots at the edges, `..`, an empty domain part | "17C: isValidEmail rejects …" |

### Problems found and fixed

- M3-78, M3-70, M3-76 and M3-52: fixed (decision 17). M2-15: fixed (rule 16). M3-60: accepted and planned (TEST-03).
- M3-80: the step's link-check command counts external `https://` links as missing files. Accepted; the relative links were checked separately.
- In the first browser walk-through, my throwaway script had four errors; the page was right each time:
  - it clicked the "Search" heading instead of the button;
  - it cut the test candidate's name differently from its own expected list;
  - it pressed Tab beyond the last control;
  - it counted the two 404s of its own `/BRIEFING.md` and `/.env` checks as console errors.
  - Fixed in the script; the second run is the table above.
- Seen in the screenshots: the client dropdown cuts "TechCorp Solutions (CL-001, Valencia)" at 1280 px. Cosmetic; recorded as FE-05, not fixed (this step authorises `page.ts` changes only for the new warning labels).


### Commit

**Commit:** `9452711` `[M3-S10c][E7][E14][E17] fix(scoring): guard the score against invalid data, tighten the email and vacancy checks, and add the validation guides` (recorded in S11).

## S11 — Recap, report and pull request (2026-11-29)

### Delivered

- **Final reviews of `main...HEAD`:** both gates (final run), `/security-review` and `/code-review`; results in the "Final run (S11)" parts of [`security.md`](./security.md) and [`accessibility.md`](./accessibility.md).
- **[`recap.md`](./recap.md)** (the `milestone-recap` skill, 9 sections; `f2ded98` listed by hand, M3-46) and **[`report.md`](./report.md)** (for the instructor, like the Milestone 2 report).
- **Records:** the evaluation matrix closed (P3 and P5 `Met (S01–S11)`, P4 `Met (S11)`, H1–H3 `Met (S01–S11)`, H4 and H5 met by the PR, H6 pending); issues M3-46 fixed and M3-81 to M3-89 added; FE-06 (test-page favicon) in the backlog; the indexes, milestone logs, root README progress and memory bank updated.
- **PR description draft:** `test-results/review/pr-body.md` (git-ignored, not committed); title `Milestone 3 — Building Scripts to Automate Tasks`.
- No change to `src/`, the tests, the gates, `.devcontainer/`, `package.json`, the lockfile, the tsconfigs or the Milestone 2 site files.

### Commands

```bash
bash .agents/skills/security-gate/check.sh 3
bash .agents/skills/a11y-gate/check.sh 3 && git restore docs/milestone-3/a11y/
/security-review main...HEAD ; /code-review medium main...HEAD
bash .agents/skills/milestone-recap/check.sh 3
npx tsc --noEmit; pnpm test; pnpm demo; pnpm lint; pnpm typecheck; pnpm build
sha256sum BRIEFING.md
git diff --stat HEAD -- src .agents .devcontainer package.json pnpm-lock.yaml tsconfig.json tsconfig.page.json index.html application.html es validation.js motion.js tailwind.css CONTEXT.md
grep -c "?raw=true" test-results/review/pr-body.md
bash .agents/skills/update-memory-bank/check.sh
```

### Expected

- Every command exits 0; the protected-files diff is empty; the BRIEFING hash is `7a2dead9bc59c14c5123534f0357de706cf4e73e76c214da3acb2beb34817a71`; at least 7 `?raw=true` images in the PR draft; every link in the PR draft, the recap and the report points to an existing file.

### Result

| Check | Result |
| --- | --- |
| `security-gate` | exit 0, 8 PASS |
| `a11y-gate` | exit 0, 95 PASS, 0 FAIL, 0 SKIP; the two rewritten forced-colors screenshots restored |
| `/security-review` | no findings (3 candidates dropped at confidence 1–2 of 10) |
| `/code-review` (medium) | 10 findings: M3-81 to M3-88 open (needing the developer), M3-89 accepted, one repeats M3-62; none serious, nothing in `src/` changed |
| `milestone-recap` check | exit 0, 6 of 6 PASS |
| `npx tsc --noEmit` | exit 0 |
| `pnpm test` | exit 0: 15 package, 15 site and 219 domain tests, 0 failed |
| `pnpm demo` | exit 0; Carolina 100, María 92, Juan 20; average salary 4500; fill rate 25 %; time to hire 42.33 days; override 33.33 %; TK-2026-0002 Breached, TK-2026-0003 At risk |
| `pnpm lint`, `pnpm typecheck`, `pnpm build` | exit 0 each |
| `BRIEFING.md` SHA-256 | `7a2dead9bc59c14c5123534f0357de706cf4e73e76c214da3acb2beb34817a71` (unchanged) |
| Protected-files diff | empty |
| `?raw=true` images in the PR draft | 7 |
| Links | PR draft: 22 linked files (as `blob/feature/domain-models` URLs, since relative links do not resolve in a PR description), none missing; recap and report relative links, none missing |
| Memory check | exit 0 |

### Problems found and fixed

- The `/code-review` findings are logged as M3-81 to M3-89 (none fixed here: the prompt forbids `src/` changes). The developer's decision 18 (after the review): M3-81 to M3-88 accepted for a later milestone and planned as backlog CODE-06; M3-89 accepted (the history is never rewritten). Reason: every report, SLA and search function works on data that has passed its validator first (decision 15C: the demo and the test page validate before they compute); decision 17A guarded the score itself because it ranks people; the same guards for the reports, the SLA status and the test-page inputs belong to the milestone that connects real data (the API and the agents). The functions never throw today.
- My first script for the issues-log rows had a Python syntax error (a string expression inside a literal); nothing was written; fixed and rerun.
- The a11y gate rewrote `docs/milestone-3/a11y/index-forced-colors.png` and `es-index-forced-colors.png` again; restored with `git restore docs/milestone-3/a11y/`.

### Commit

**Commit:** `2fdabf5` `[M3-S11][E1][E2][E3][E4][E5][E6][E7][E8][E9][E10][E11][E12][E13][E14][E15][E16][E17][E18] docs(milestone-3): add the recap and the final report, and close the evaluation matrix` (recorded in S13). It opened [PR #3](https://github.com/4GeeksAcademy/ai-engineering-company-project-monorepo-dochoadi-Nexova/pull/3).

## S13 — Final audit fixes (2026-11-29)

### Delivered

- **The final audit's Run 2** (read-only, after S11 `2fdabf5` opened PR #3): **NOT READY** with 3 documentation FAILs. The code, the 249 tests, a fresh clone, the test page in the browser (every step of the test-page guide), both gates and PR #3 all passed.
- **The three fixes (documentation only):**
  - M3-90: `how-to-validate.md` quick check row 3 shows the real `pnpm test` output (one prefixed line per package, then site and domain).
  - M3-91: row 6 ends with the required `git restore docs/milestone-3/a11y/`, and row 7 runs only after it; the optional wording is gone.
  - M3-92: the memory bank records S11 as `2fdabf5`, PR #3 open, the audit Run 2 and the next steps.
- **Records:** `2fdabf5` in the S11 sections; H4 and H5 name PR #3 (H6 stays Pending); M3-90 to M3-92; backlog OPS-05 (the gate rewrites the screenshots; the gate is not changed); `model.md`, the milestone logs and the README progress say S00–S13.
- No change to `src/`, the tests, the gates, `.devcontainer/`, any config or the M2 site files.

### Commands

```bash
# The quick check of how-to-validate.md, exactly as written, in order:
npx tsc --noEmit
pnpm test:domain
pnpm test
pnpm demo
bash .agents/skills/security-gate/check.sh 3
bash .agents/skills/a11y-gate/check.sh 3 && git restore docs/milestone-3/a11y/
bash .agents/skills/update-memory-bank/check.sh
# The step's checks:
bash .agents/skills/milestone-recap/check.sh 3
git diff --stat HEAD -- src .agents .devcontainer package.json pnpm-lock.yaml tsconfig.json tsconfig.page.json index.html application.html es validation.js motion.js tailwind.css BRIEFING.md CONTEXT.md
git status --short docs/milestone-3/a11y styles.css
```

### Expected

- Every row of the quick check prints what its "Expected result" says; every exit 0; the protected-files diff is empty; nothing under `docs/milestone-3/a11y` or `styles.css` changed.

### Result

| Quick-check row | Result |
| --- | --- |
| 1 `npx tsc --noEmit` | no output, exit 0 |
| 2 `pnpm test:domain` | `ℹ tests 219`, `ℹ pass 219`, `ℹ fail 0` |
| 3 `pnpm test` | `packages/shared test: ℹ tests 6`, `uis/website test: ℹ tests 4`, `uis/backoffice test: ℹ tests 5`, each `fail 0`; then `ℹ tests 15` and `ℹ tests 219`, `ℹ fail 0` |
| 4 `pnpm demo` | Carolina 100/100 HIGH MATCH, María 92/100 HIGH MATCH, Juan 20/100; manual review C-TEST-9001 with its 2 errors; 4500 USD; 25 %; 42.33 days |
| 5 `security-gate` | 8 PASS, `security-gate passed (no FAIL)`, exit 0 |
| 6 `a11y-gate`, then the restore | 95 PASS, 0 FAIL, `a11y-gate passed (no FAIL)`, exit 0; the two landing screenshots were rewritten (shown by `git status`) and restored |
| 7 memory check | `All 5 criteria passed`, exit 0 |

All 7 rows match. The step's own checks are in the hand-over report.

### Problems found and fixed

- The audit's 3 FAILs: M3-90, M3-91, M3-92 (fixed).
- Row 6 first said `git status --short` is "empty again" after the restore; that holds only on a clean tree, so it now says the screenshots no longer appear in it.
