# Milestone 3 recap — Building Scripts to Automate Tasks

A learning recap of Milestone 3, written with the `milestone-recap` skill. Its main source is the [learning log](./learning-log.md) (S00–S10c), together with the real history (`git log origin/main..HEAD`), the [evaluation matrix](./evaluation.md), the [verification guide](./verification.md), the [decisions](./decisions.md), the [issues log](./issues-log-m3.md), the [report](./report.md) and the memory bank. It explains what was built and why, for a classmate who was not there.

## Milestone goal

Write the TypeScript code that Nexova's recruiters and support team will rely on later: typed models for candidates, vacancies and selection processes, and small pure functions that filter, sort, search, score, report and validate them, exactly as the official [`BRIEFING.md`](../../BRIEFING.md) asks. A candidate's score must explain itself and never decide on its own: the selection consultant decides (GDPR Art. 22). An optional Tailwind test page lets anyone try every function in the browser.

## What we built, step by step

| Step | Commit | What it delivered | Why it matters |
| --- | --- | --- | --- |
| S00 | `95e64c5` | The kickoff: the domain model ([`model.md`](./model.md), `model.png`) and a benchmark of recruiting tools ([`benchmark.md`](./benchmark.md)), then a pause before coding. | Knowing what to build and how real tools explain scores before writing any code. |
| S00d | `f2ded98` | Next.js 16.4.1 → 16.4.6 for security advisories (listed here by hand: its message has no `[M3-S..]` prefix, so the recap check does not look for it, M3-46). | The build failed on a known advisory; patching first kept every later check green. |
| S01 | `dc68963` | The milestone branch `feature/domain-models` (named by the brief), the official briefing unmodified (SHA-256 checked) and its Spanish copy, the evaluation matrix, decisions 1–12, conventions and the issue logs. | Every criterion had a row and a place for its evidence before the first line of code. |
| S02 | `093ce54` | TypeScript setup in root `src/` (`npx tsc --noEmit`, `pnpm test:domain`), the 3 briefing interfaces and 6 unions copied exactly, 6 extensions from `Company-choice.md`, the level ladders and the sample data. | E1, E9 and E13: a conformance test parses the briefing and the code and fails on any difference in a name, field order or type. |
| S03 | `50d8b05` | Linear search by id and email, iterative binary search by salary on a sorted copy, and a knowledge-base search that filters by client first. | E4 and E5: two kinds of search, each used where it fits; the client filter keeps one client's data away from another's. |
| S04 | `bf6b86b` | Candidate filters (skills, seniority, availability), sorts by salary and experience in both orders, a multi-field sort, and ticket filters and sorting. | E2 and E3, and no mutation: every sort works on a copy, proven with frozen inputs. |
| S05 | `37acd6e` | The explained score (skills 40, experience 20, seniority 15, English 15, salary 10), warnings, the ranking with fair tie-breaks, grouping by seniority, `isHighMatch` and the first `pnpm demo`. | E6 and E15: the consultant sees every point and every warning; nothing is rejected automatically. |
| S06 | `c804a5c` | Recruitment reports (status counts, average salary, top skills, fill rate, processes by stage, time to hire) and support KPIs (SLA status, L1 rate, resolution hours, override rate). | E6 and E15: the numbers the briefing's managers asked for, per client. |
| S07 | `08c0590` | Business-rule validators that return every broken rule with its exact message, and a "manual review" list in the demo for data that fails. | E7 and E14: invalid data is never scored; a person checks it instead. |
| S08 | `061cbed` | The Tailwind test page (`src/index.html`, `src/page.ts`) built into `dist-page/` and served on port 8081, plus the finished demo. | The optional deliverable: anyone can try each function without reading code. |
| S09 | `de8366c` | Both gates extended to the domain code and the test page, purity and no-`any` tests, an edge-case table, `/code-review`, `/security-review` and an independent reviewer, then a re-check of every criterion. | E8, E10, E11, E12, E16, E17 and E18 proven by tests and by a reviewer who did not write the code. |
| S10 | `9d53933` | README and records finished, port 8081 forwarded and axe installed by the devcontainer. | Someone opening a new Codespace can run everything with the documented commands. |
| S10c | `9452711` | The developer's decision review applied (decision 17): the score guards itself against invalid data (17A), a vacancy may not repeat a required skill as preferred (17B), a stricter email check (17C); the validation guides ([`how-to-validate.md`](./how-to-validate.md), [`test-page-guide.md`](./test-page-guide.md)). | Closes the last "needs the developer" findings (M3-70, M3-76, M3-78) and lets a non-technical reviewer check the milestone. |
| S11 | this commit | Final gates and reviews, this recap, the [report](./report.md), the closed matrix and the PR description. | Hands the milestone to the instructor with its evidence. |

S00b and S10b were checks without a commit (S00b installed the pinned tools; S10b Run 1 was a read-only audit).

## Evaluation criteria and evidence

| ID | Criterion (short) | Where it is proven |
| --- | --- | --- |
| E1 | Interfaces model the briefing entities | `src/types/models.ts`; `briefingConformance.test.ts` (S02). |
| E2 | Filters return the right elements | `src/utils/collections.ts`; filter tests (S04). |
| E3 | Sorting ascending and descending | Salary and experience sorts on a copy; sort tests (S04). |
| E4 | Linear search on unsorted arrays | `findCandidateById`, `findCandidateByEmail` (S03). |
| E5 | Binary search on sorted arrays | `binarySearchCandidateBySalary`: [2800, 4200, 6500], 4200 → 1, 5000 → -1 (S03). |
| E6 | Aggregations | Score totals (S05); counts, averages and rates in `reports.test.ts` (S06). |
| E7 | Validations reject invalid data | One failing test per briefing rule, with its exact message (S07, S10c). |
| E8 | No compilation errors | `npx tsc --noEmit` exit 0 over `src/`, tests and page (S09). |
| E9 | Documented command | `npx tsc --noEmit`, `pnpm test:domain`, `pnpm demo` in `README.md` (S02). |
| E10 | Files by responsibility | types, collections, search, transformations, validations, data, tests (S09). |
| E11 | One responsibility per function | One helper per score part; small validator predicates; independent reviewer PASS (S09). |
| E12 | Descriptive names | camelCase, PascalCase, UPPER_SNAKE; independent reviewer PASS (S09). |
| E13 | Names match the briefing exactly | The conformance test compares names, field order and types (S02). |
| E14 | Validations match the business rules | Every briefing rule, plus rule 7 of 17B (S07, S10c). |
| E15 | Reports answer the briefing's needs | `pnpm demo` and the test page: ranking, recruitment report, support KPIs per client (S05, S06). |
| E16 | Pure functions | `quality.test.ts` (no clock, randomness, console or globals) and frozen-input tests (S09). |
| E17 | Edge cases | The S09 edge-case table and the 17A guards (S09, S10c). |
| E18 | TypeScript best practices | `noAny.test.ts`, explicit return types, `const` by default (S09). |

The deliverables (D1–D10, T1–T4, Q1–Q6), the 18 briefing functions (F1–F18), the briefing's acceptance criteria (B1–B8), the extensions (X1–X17), submission (H1–H6) and standards (P1–P5) are in the [evaluation matrix](./evaluation.md).

## Key decisions and their reasons

| Decision | Reason |
| --- | --- |
| All code in root `src/`, exactly as the brief's structure | The brief names the files; following it lets the instructor find each one. |
| The briefing's types copied verbatim, extensions in a separate block (`ClientVacancy extends Vacancy`) | E13 asks for exact names; the extensions add Nexova's clients without changing a briefing field. |
| Skills part capped at 40, ranges inclusive, rounding to 2 decimals (decisions 1, 2, 8) | The briefing's wording allowed more than one reading; writing one down makes the tests unambiguous. |
| Salary below the range earns 10 points plus a warning (13A) | The candidate fits the client's budget; the consultant checks whether the level fits. |
| Ties broken by required skills, then availability, never by salary (13B) | Breaking ties by salary pushes pay down and can discriminate. |
| `missing-required-skills` whenever any must-have is missing (13E) | Carolina scored 100 without React and no warning (M3-64); recruiting tools always show a missing requirement. |
| Report rules: L1 rate only over resolved tickets, SLA 24 h with "At risk" from 20 h (14A–E) | Open tickets have no outcome yet; the 24 h figure is imported from `packages/shared/company.ts`, not retyped. |
| Validators return every broken rule and never throw (15B) | Fixing data is faster when every problem is listed at once. |
| Validate before scoring; failures go to manual review (15C) | Invalid data is never ranked; a person decides (GDPR Art. 22). |
| The test page is served only from `dist-page/` (16C) | The server never sees the repository, so `.env` or `BRIEFING.md` cannot leak (the M2 SEC-1 lesson). |
| The score defends itself against invalid data (17A) | Defence in depth: if someone forgets to validate, a `NaN` still earns nothing. |
| The coding agent writes the code; the learning log explains every function (M3-47) | The developer's decision, 2026-11-27; the brief prefers minimal AI, so every use is recorded. |

## Problems we hit and how we solved them

| Symptom | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| The build stopped on a security error (S00d) | Next.js 16.4.1 had published advisories | Updated to 16.4.6 in its own commit (`f2ded98`) | Patch the environment before starting; keep the patch separate. |
| A log-editing script deleted blank lines (M3-59) | It filtered out empty lines | Restored from `HEAD`; every diff checked before staging | Always read the diff of an automated edit. |
| A non-mutation test would not have caught a mutation (M3-61) | `[...frozen]` creates a new, changeable array | A `deepFrozen` helper passed straight to the function | A test must be shown to fail before it is trusted. |
| The S02 commit carried a trailer nobody asked for (M3-62) | The agent's session settings add one | A no-trailer rule and a one-line check in every commit prompt | Session defaults can contradict the project; the project wins. |
| Carolina scored 100 while missing React (M3-64) | The warning fired only below half of the skills | Decision 13E; stored scores updated (13F, M3-63) | A score that looks perfect must still show what is missing. |
| The salary field sat lower than its neighbours (M3-67) | A long label wrapped in a narrow column | Subgrid fields and a shorter label; `a11y-gate` criterion 9 now checks it | A bug found by eye deserves an automatic check. |
| The a11y gate printed a form's name as `<Node>` (M3-68) | A field named `id` hides `form.id` | `getAttribute('id')` | DOM properties can be shadowed by form fields. |
| A purity test flagged a parameter called `process` (M3-69) | The pattern matched any `process.` | Match only Node's global members | A strict test must still avoid false alarms. |
| The score trusted invalid data: `NaN` years got 20 points (M3-78) | It assumed validated input | Decision 17A guards and seven tests | Validation in one place is not enough; important functions defend themselves. |
| The gates did not cover the new code (M3-28) | Their file lists were fixed to the M2 site | Extended in S09; deliberate mistakes made them fail | A gate that never fails proves nothing. |
| A binary-search mistake made the tests hang (M3-60) | An endless loop never yields to the test timer | Accepted; a loop guard is backlog TEST-03 | Some failures are visible as a hang, not a red test name. |

## Concepts learned

- **Interfaces and union types.** An `interface` describes the shape of an object; a union such as `"Junior" | "Senior"` allows only those exact strings, so a typo is a compile error. The briefing's names are copied exactly, because other code and the instructor depend on them.
- **Pure functions.** A pure function uses only its parameters and returns a new value; it does not read the clock, change a global or modify its input. That is why `getSlaStatus` receives `now` instead of calling `new Date()`, and why tests can freeze the input to prove nothing is changed.
- **Copy before sorting.** `Array.prototype.sort` changes the array it sorts, so every sort starts with `[...candidates]`.
- **Linear and binary search.** Linear search checks each element in turn and works on any list. Binary search halves a sorted list at each step, so it needs far fewer checks, but only on sorted data; on [2800, 4200, 6500] it finds 4200 at index 1 and returns -1 for 5000.
- **`filter`, `map` and `reduce`.** `filter` keeps the elements that pass a test, `map` turns each element into a new value, and `reduce` folds a list into one result (a total or an average).
- **An explained score.** The score is the sum of five parts, each with its points and warnings, so a consultant can see why Carolina has 100, María 92 and Juan 20. A warning never changes a score and never removes anyone; the consultant decides (GDPR Art. 22).
- **Validation that collects every error.** Each validator checks every rule and returns the list of broken ones. Data that fails goes to manual review and is never scored.
- **Defence in depth (17A).** Even after validation, the score checks for `NaN`, negative years and repeated skills itself.
- **Tests that must fail.** Each step broke the code on purpose (a wrong boundary, a removed guard, `innerHTML` in the page) and saw the right test or gate fail before trusting it. An independent reviewer that did not write the code checked the criteria in S09.
- **Serving a copy.** The test page is built into `dist-page/` and only that folder is served, so the repository's private files can never be fetched.
- **Staged review, then commit.** Each step ends with its changes staged and a review patch; the developer approves before the commit, so every commit is one reviewed step.

## What I would do differently

- Decide the scoring and report rules (13–15) before writing the matrix, so fewer rows needed updating later.
- Make the core functions guard their input from the start (17A came after an audit).
- Name sub-steps with two-digit numbers (S11, S12) instead of letters (S10b, S10c), so every commit matches the convention (M3-89).
- Add a loop guard to the binary-search test early, so a broken search fails with a name instead of hanging (TEST-03).

## Open questions carried forward

- The S11 `/code-review` findings M3-81 to M3-88 (reports and the SLA status trust their input; small validator and page details): accepted for a later milestone (decision 18, backlog CODE-06). Every report, SLA and search function works on data that has passed its validator first (decision 15C: the demo and the test page validate before they compute); decision 17A guarded the score itself because it ranks people; the same guards for the reports, the SLA status and the test-page inputs belong to the milestone that connects real data (the API and the agents). The functions never throw today.
- The backlog in [`docs/improvements.md`](../improvements.md), including the test-page favicon, FE-05 (the client dropdown cuts long names), DATA-32 and TS-04.
- M1-32 (`minimatch` advisory), M1-33 (deprecated ESLint 9) and M1-34 (memory check criterion 2): planned for a later milestone (decision 17D).
- M3-60: the binary-search hang, planned as TEST-03.
- M3-80: the step prompt's link check reads external links as files; a real link check is backlog OPS-04.
- Carried over: the Sales manager discrepancy (Megan Clarke or Marcos Ibáñez) in `CONTEXT.md`.

## Glossary

| Term | Meaning |
| --- | --- |
| Interface | A TypeScript description of an object's fields and their types. |
| Union type | A type that allows only a fixed list of values, such as the English levels. |
| Pure function | A function whose result depends only on its parameters and that changes nothing outside itself. |
| Mutation | Changing an existing array or object instead of returning a new one. |
| Linear search | Checking each element in turn until a match is found. |
| Binary search | Searching a sorted list by halving it at each step. |
| Score breakdown | The points per part of the match score, the matched and missing skills, and the warnings. |
| Warning | A fact the consultant should check; it never changes the score. |
| Manual review | The list of records that failed validation; a person checks them, they are never scored. |
| SLA | Service level agreement: the 24 hours Nexova commits to for a support ticket. |
| L1 / L2 | First-line support (simple, quick answers) and second-line support (escalated cases). |
| Override rate | How often a consultant changed the suggested ranking. |
| Tenant isolation | One client company never sees another's data; every query filters by client first. |
| Gate | A script (`check.sh`) that checks the branch and exits 0 only when every criterion passes. |
| `dist-page/` | The built copy of the test page; the only folder the page server shows. |
