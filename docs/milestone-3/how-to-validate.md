# Milestone 3 — How to validate it

For an evaluator or the developer: how to check, from a fresh Codespace, that Milestone 3 ("Building Scripts to Automate Tasks") is fully done. Every expected result below was copied from a real run on 2026-11-29 (step S10c; the quick check re-run and corrected in S13). The criteria are those of [`evaluation.md`](./evaluation.md); the test page has its own [step-by-step guide](./test-page-guide.md).

## 1. Before you start

1. Open the Codespace on the branch `feature/domain-models` (or `git switch feature/domain-models && git pull`).
2. Install exactly what the lockfile pins:

   ```bash
   pnpm install --frozen-lockfile
   ```

   Expected: `Done in …s using pnpm v12.11.2`, exit 0.

## 2. The quick check (5 minutes)

| # | Command | Expected result |
| --- | --- | --- |
| 1 | `npx tsc --noEmit` | no output, exit 0 |
| 2 | `pnpm test:domain` | `ℹ tests 219`, `ℹ pass 219`, `ℹ fail 0` |
| 3 | `pnpm test` | First the package tests, one line each, prefixed with the package name (their order can change, because they run in parallel): `packages/shared test: ℹ tests 6`, `uis/website test: ℹ tests 4`, `uis/backoffice test: ℹ tests 5` (15 package tests), each with `fail 0`; then `ℹ tests 15` (site) and `ℹ tests 219` (domain), each with `ℹ fail 0` |
| 4 | `pnpm demo` | `1. Carolina Silva (C-2024-0453): 100/100  HIGH MATCH`, `2. María González (C-2024-0451): 92/100  HIGH MATCH`, `3. Juan Pérez (C-2024-0452): 20/100`, `Manual review (not scored)` with C-TEST-9001's 2 errors, `average expected salary: 4500 USD`, `fill rate: 25 %`, `average time to hire: 42.33 days` |
| 5 | `bash .agents/skills/security-gate/check.sh 3` | 8 `PASS` lines, `security-gate passed (no FAIL)` |
| 6 | `bash .agents/skills/a11y-gate/check.sh 3`, then (required) `git restore docs/milestone-3/a11y/` | 95 `PASS`, 0 `FAIL`, `a11y-gate passed (no FAIL)` (a few minutes). The gate rewrites the two landing forced-colors screenshots on every run, because the page animations differ slightly; the restore puts them back, so they no longer appear in `git status --short` |
| 7 | `bash .agents/skills/update-memory-bank/check.sh` (only after the restore of row 6) | `All 5 criteria passed`. Run before the restore, it fails criterion 5, because the two rewritten screenshots count as changes outside `memory-bank/` |

## 3. Every criterion

`node --test src/tests/<file>.test.ts` runs one test file; its last lines show `ℹ pass N` and `ℹ fail 0`. Test counts per file today: `briefingConformance` 10, `collections` 18, `levels` 4, `noAny` 23, `page` 6, `quality` 16, `reports` 27, `sampleData` 12, `search` 19, `transformations` 38, `validations` 46 (219 in total).


### A — What we will evaluate (E1–E18)

| ID | What it checks | Command or place to look | Expected result |
| --- | --- | --- | --- |
| E1 | The 3 interfaces and 6 unions match the briefing | `node --test src/tests/briefingConformance.test.ts` | `ℹ pass 10`, `ℹ fail 0`; includes "interface Candidate: same field names, order and types" |
| E2 | Filters return the right elements | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0`; "filterCandidatesBySkills keeps candidates with all the required skills" |
| E3 | Sorting in both orders, input unchanged | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0`; "sortCandidatesBySalary ascending and descending" |
| E4 | Linear search on unsorted lists | `node --test src/tests/search.test.ts` | `ℹ pass 19`, `ℹ fail 0`; "findCandidateById finds a candidate in the unsorted briefing list" |
| E5 | Binary search: index or -1 | `pnpm demo` (first block) | `binary search on [2800, 4200, 6500]: 4200 → 1, 5000 → -1` |
| E6 | Totals, averages, counts, extremes | `node --test src/tests/reports.test.ts` | `ℹ pass 27`, `ℹ fail 0`; `pnpm demo`: average 4500 USD, fill rate 25 %, time to hire 42.33 days |
| E7 | Validations reject broken business rules | `node --test src/tests/validations.test.ts` | `ℹ pass 46`, `ℹ fail 0`; one "candidate rule N" and "vacancy rule N" test per rule |
| E8 | No TypeScript compilation errors | `npx tsc --noEmit` | no output, exit 0 |
| E9 | A documented TypeScript command | `README.md` "How to run it", then `npx tsc --noEmit` | the command is listed; exit 0 |
| E10 | Files by responsibility | `ls src/types src/utils` | `models.ts`; `collections.ts levels.ts search.ts transformations.ts validations.ts` |
| E11 | One responsibility per function | `src/utils/transformations.ts` (`scoreSkills` … `scoreSalary`) | one small helper per score part; reviewer verdict PASS (`verification.md` S09) |
| E12 | Descriptive names, TypeScript conventions | `src/utils/*.ts`, `src/types/models.ts` | camelCase functions and variables, PascalCase types, UPPER_SNAKE constants |
| E13 | Names, fields and types exactly as the briefing | `node --test src/tests/briefingConformance.test.ts` | `ℹ pass 10`, `ℹ fail 0` |
| E14 | Every briefing rule has a check | `node --test src/tests/validations.test.ts` | `ℹ pass 46`, `ℹ fail 0`; 6 candidate and 6 vacancy rule tests, plus rule 7 |
| E15 | Reports answer the briefing's needs | `pnpm demo` | ranking Carolina 100, María 92, Juan 20; the recruitment report; each client's KPIs |
| E16 | Pure functions | `node --test src/tests/quality.test.ts` | `ℹ pass 16`, `ℹ fail 0`; "… no current time, randomness, console or process" for each utils file |
| E17 | Edge cases: empty, not found, null, invalid | `pnpm test:domain` | `ℹ pass 219`, `ℹ fail 0`; the edge-case table in `verification.md` (S09 and S10c) |
| E18 | Explicit types, const/let, no `any` | `node --test src/tests/noAny.test.ts` | `ℹ pass 23`, `ℹ fail 0`; and `quality.test.ts` (explicit return types) |

### B — What you need to do (D1–D10, T1–T4, Q1–Q6)

| ID | What it checks | Command or place to look | Expected result |
| --- | --- | --- | --- |
| D1 | Interfaces for the briefing entities | `src/types/models.ts` | `Candidate`, `Vacancy`, `SelectionProcess` and their unions |
| D2 | Filtering by one or more criteria | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0`; "… one client's open tickets" combines two filters |
| D3 | Sorting ascending, descending, by several fields | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0`; "sortCandidatesByFields: three levels deep …" |
| D4 | Linear search | `node --test src/tests/search.test.ts` | `ℹ pass 19`, `ℹ fail 0` |
| D5 | Binary search | `node --test src/tests/search.test.ts` | `ℹ pass 19`, `ℹ fail 0`; 5 binary-search tests |
| D6 | Count, total, average, maximum, minimum | `node --test src/tests/reports.test.ts` | `ℹ pass 27`, `ℹ fail 0` |
| D7 | Validation before processing | `pnpm demo` | `Validation: vacancy V-2024-0892 valid; 3 of 4 candidates valid` and `Manual review (not scored)` with C-TEST-9001's 2 errors |
| D8 | Explicit parameter and return types | `node --test src/tests/quality.test.ts` | `ℹ pass 16`, `ℹ fail 0`; "… every exported function has an explicit return type" |
| D9 | Single responsibility | as E11 | as E11 |
| D10 | A clear command | `pnpm typecheck:domain`, `pnpm test:domain`, `pnpm demo` | all exit 0 |
| T1 | A Tailwind test page | `pnpm serve:page`, then port 8081 | the page "Nexova domain functions — test page" ([test-page guide](./test-page-guide.md)) |
| T2 | Controls for the operations | the test page | four forms: candidates (filter, sort, search), ranking, report, support |
| T3 | Clear results | the test page; `screenshots/` | results under each form; "High match" badges; manual review |
| T4 | Served with a simple command, only a copy | `pnpm serve:page`; then open `/BRIEFING.md` on 8081 | the page loads; `/BRIEFING.md`, `/.env`, `/src/page.ts` show 404 |
| Q1 | camelCase and PascalCase | as E12 | as E12 |
| Q2 | Pure functions | `node --test src/tests/quality.test.ts` | `ℹ pass 16`, `ℹ fail 0` |
| Q3 | Comments only for complex logic | `src/utils/*.ts` | comments only on the binary-search middle, the 120 % limit, the tie-break, the SLA clock, the score guards |
| Q4 | Empty cases handled | `pnpm test:domain` | `ℹ fail 0`; e.g. "every function returns [] for an empty input list" |
| Q5 | `const` by default | `grep -n "let " src/utils/*.ts` | only the binary-search bounds and the most-common-spelling cursor |
| Q6 | Consistent formatting | any `src/` file | 2-space indentation, double quotes |

### C — The briefing's 18 functions (F1–F18)

| ID | What it checks | Command or place to look | Expected result |
| --- | --- | --- | --- |
| F1 | `filterCandidatesBySkills` signature and behaviour | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0` |
| F2 | `filterCandidatesBySeniority` | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0` |
| F3 | `filterCandidatesByAvailability` | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0` |
| F4 | `sortCandidatesBySalary` | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0` |
| F5 | `sortCandidatesByExperience` | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0` |
| F6 | `findCandidateById` | `node --test src/tests/search.test.ts` | `ℹ pass 19`, `ℹ fail 0` |
| F7 | `findCandidateByEmail` | `node --test src/tests/search.test.ts` | `ℹ pass 19`, `ℹ fail 0` |
| F8 | `binarySearchCandidateBySalary` | `node --test src/tests/search.test.ts` | `ℹ pass 19`, `ℹ fail 0` |
| F9 | `calculateCandidateScore` | `node --test src/tests/transformations.test.ts` | `ℹ pass 38`, `ℹ fail 0` |
| F10 | `rankCandidatesForVacancy` | `node --test src/tests/transformations.test.ts` | `ℹ pass 38`, `ℹ fail 0` |
| F11 | `groupCandidatesBySeniority` | `node --test src/tests/transformations.test.ts` | `ℹ pass 38`, `ℹ fail 0` |
| F12 | `countCandidatesByStatus` | `node --test src/tests/reports.test.ts` | `ℹ pass 27`, `ℹ fail 0` |
| F13 | `calculateAverageSalary` | `node --test src/tests/reports.test.ts` | `ℹ pass 27`, `ℹ fail 0` |
| F14 | `findTopSkills` | `node --test src/tests/reports.test.ts` | `ℹ pass 27`, `ℹ fail 0` |
| F15 | `calculateVacancyFillRate` | `node --test src/tests/reports.test.ts` | `ℹ pass 27`, `ℹ fail 0` |
| F16 | `validateCandidate` | `node --test src/tests/validations.test.ts` | `ℹ pass 46`, `ℹ fail 0` |
| F17 | `validateVacancy` | `node --test src/tests/validations.test.ts` | `ℹ pass 46`, `ℹ fail 0` |
| F18 | `isValidEmail` | `node --test src/tests/validations.test.ts` | `ℹ pass 46`, `ℹ fail 0` |

### D — The briefing's acceptance criteria (B1–B8)

| ID | What it checks | Command or place to look | Expected result |
| --- | --- | --- | --- |
| B1 | Type safety | `npx tsc --noEmit` | no output, exit 0 |
| B2 | Function correctness | `pnpm test:domain` | `ℹ pass 219`, `ℹ fail 0` |
| B3 | Edge cases and invalid data handled gracefully | `node --test src/tests/transformations.test.ts` | `ℹ pass 38`, `ℹ fail 0`; the 7 tests starting with "17A:" (NaN, Infinity, negative, repeated and blank skills) |
| B4 | Validation logic | `node --test src/tests/validations.test.ts` | `ℹ pass 46`, `ℹ fail 0` |
| B5 | Code organisation | as E10 | as E10 |
| B6 | Naming conventions | as E12 | as E12 |
| B7 | No mutations | `pnpm test:domain` | the "… never changes its input (frozen …)" tests pass in 5 files |
| B8 | Pure functions | `node --test src/tests/quality.test.ts` | `ℹ pass 16`, `ℹ fail 0` |

### E2 — Company-choice extensions (X1–X17)

| ID | What it checks | Command or place to look | Expected result |
| --- | --- | --- | --- |
| X1 | `ClientCompany` type | `npx tsc --noEmit` | no output, exit 0 |
| X2 | `ClientVacancy extends Vacancy` | `npx tsc --noEmit` | no output, exit 0 |
| X3 | `NexovaEmployee` type | `npx tsc --noEmit` | no output, exit 0 |
| X4 | `RankingDecision` type | `npx tsc --noEmit` | no output, exit 0 |
| X5 | `SupportTicket` type | `npx tsc --noEmit` | no output, exit 0 |
| X6 | `KnowledgeBaseArticle` type | `npx tsc --noEmit` | no output, exit 0 |
| X7 | `searchKnowledgeBase`, client first | `node --test src/tests/search.test.ts` | `ℹ pass 19`, `ℹ fail 0`; "searchKnowledgeBase returns only the requested client's articles" |
| X8 | `filterTicketsByClient` | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0`; "filterTicketsByClient never returns another client's ticket" |
| X9 | `filterTicketsByStatus` | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0` |
| X10 | `sortTicketsByAge` | `node --test src/tests/collections.test.ts` | `ℹ pass 18`, `ℹ fail 0` |
| X11 | `getSlaStatus` | `node --test src/tests/reports.test.ts` | `ℹ pass 27`, `ℹ fail 0`; "SLA boundaries for an open ticket: 19.99 h On time, 20 h At risk, 24 h At risk, 24 h + 1 ms Breached" |
| X12 | `calculateL1ResolutionRate` | `pnpm demo` (per client) | TechCorp 100 %, Palmera 0 % |
| X13 | `calculateAverageResolutionHours` | `pnpm demo` (per client) | TechCorp 1.5 h, Palmera 20 h |
| X14 | `calculateOverrideRate` | `node --test src/tests/reports.test.ts` | `ℹ pass 27`, `ℹ fail 0`; "one client's recruitment numbers never include another client's records" |
| X15 | `isHighMatch` | `node --test src/tests/transformations.test.ts` | `ℹ pass 38`, `ℹ fail 0`; "isHighMatch: 89 false, 90 true, 100 true" |
| X16 | `validateSupportTicket` | `node --test src/tests/validations.test.ts` | `ℹ pass 46`, `ℹ fail 0`; the 6 "ticket rule N" tests |
| X17 | `validateClientCompany` | `node --test src/tests/validations.test.ts` | `ℹ pass 46`, `ℹ fail 0`; the 4 "client rule N" tests |

### E — How to submit (H1–H6)

| ID | What it checks | Command or place to look | Expected result |
| --- | --- | --- | --- |
| H1 | All work on `feature/domain-models` | `git branch --show-current`; `git log --oneline origin/main..HEAD` | `feature/domain-models`; the `[M3-S00]` … `[M3-S10c]` commits |
| H2 | Descriptive commit messages | `git log --format=%s origin/main..HEAD` | `[M3-S<NN>][E<n>] type(scope): description` (exceptions M3-62, M3-77) |
| H3 | Branch pushed | `git status --short --branch` | `## feature/domain-models...origin/feature/domain-models` with no "ahead" |
| H4 | A PR to `main` | `gh pr view` | an open PR from `feature/domain-models` to `main` (S11) |
| H5 | The PR description | the PR page on GitHub | what was implemented, the challenges and their fixes, test-page screenshots, the AI-use statement (S11) |
| H6 | The PR link submitted on 4Geeks | the 4Geeks platform | the developer confirms it (S11) |

### F — Project standards (P1–P5)

| ID | What it checks | Command or place to look | Expected result |
| --- | --- | --- | --- |
| P1 | Security gate | `bash .agents/skills/security-gate/check.sh 3` | 8 `PASS` lines, `security-gate passed (no FAIL)`, exit 0 |
| P2 | Accessibility gate, including the test page | `bash .agents/skills/a11y-gate/check.sh 3` | 95 `PASS`, 0 `FAIL`, `a11y-gate passed (no FAIL)`, exit 0 (takes a few minutes) |
| P3 | Memory bank updated | `bash .agents/skills/update-memory-bank/check.sh` | `All 5 criteria passed` (criterion 2 fails only on a day with no step) |
| P4 | Recap and report | `bash .agents/skills/milestone-recap/check.sh 3` | exit 0 once S11 adds `recap.md` and `report.md` |
| P5 | Every learning-log entry explains its functions | `docs/milestone-3/learning-log.md` | a "How it works" part in every entry; "Check your understanding" from S02, and for S00–S01 in the addendum |


## 4. If a result differs

1. Note the exact command and its output.
2. Look for the criterion in [`verification.md`](./verification.md): each step records what it ran and what it really got.
3. Check [`issues-log-m3.md`](./issues-log-m3.md): a known problem has an ID, a cause and a status.
4. For the test page, follow "If something looks wrong" in the [test-page guide](./test-page-guide.md).
5. If it is new, add it to `issues-log-m3.md` as the next ID (problem, cause, step, status, evidence) and tell the developer.

