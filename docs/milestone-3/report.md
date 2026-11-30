# Milestone 3 — Report

Deliverable report for the instructor on Milestone 3 ("Building Scripts to Automate Tasks") of the Nexova Solutions monorepo, branch `feature/domain-models`. The evidence for each row is in the [evaluation matrix](./evaluation.md), how to re-check it in the [verification guide](./verification.md) and the [validation guide](./how-to-validate.md), the learning recap in [recap.md](./recap.md), and the step-by-step notes in the [learning log](./learning-log.md).

## Summary

The milestone built Nexova's recruitment and support logic in TypeScript, from the official [`BRIEFING.md`](../../BRIEFING.md), in root `src/` as the brief's structure requires:

- **Models:** the briefing's 3 interfaces (`Candidate`, `Vacancy`, `SelectionProcess`) and 6 union types copied exactly in `src/types/models.ts`, plus 6 extensions from `Company-choice.md` (`ClientCompany`, `ClientVacancy`, `NexovaEmployee`, `RankingDecision`, `SupportTicket`, `KnowledgeBaseArticle`).
- **Functions:** the briefing's 18 functions (F1–F18) with their exact signatures, plus 11 extension functions (X7–X17: knowledge-base search, ticket filters and sorting, SLA status, support KPIs, `isHighMatch`, two validators) and a few helpers such as the multi-field sort and `validateSelectionProcess`.
- **An explained score:** five parts (skills 40, experience 20, seniority 15, English 15, salary 10), each with its points and warnings. On the briefing sample: Carolina Silva 100, María González 92, Juan Pérez 20. No candidate is rejected automatically; invalid data goes to manual review (GDPR Art. 22).
- **Tests:** 219 domain tests with `node:test` (`pnpm test:domain`), including a conformance test that parses the briefing, purity and no-`any` tests, and frozen inputs that prove no function changes its input. `pnpm test` runs 249 in total (15 package, 15 site, 219 domain).
- **Demo and test page:** `pnpm demo` prints every result in the terminal; `pnpm serve:page` builds the Tailwind test page into `dist-page/` and serves only that copy on port 8081.
- **Quality gates:** `security-gate` 8 PASS and `a11y-gate` 95 PASS (4 site pages and the test page, 9 criteria), both exit 0 in the final run (S11); `/security-review` found no vulnerabilities.

| Group | Criteria | Status |
| --- | --- | --- |
| Technical correctness | E1–E9 | Met |
| Structure and organization | E10–E12 | Met |
| Context adaptation | E13–E15 | Met |
| Code quality | E16–E18 | Met (E17 strengthened by decision 17A in S10c) |

`npx tsc --noEmit`, `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test` and `pnpm demo` all exit 0.

## Evaluation criteria and evidence

| ID | Criterion | Evidence |
| --- | --- | --- |
| E1 | Interfaces model the briefing entities | [`src/types/models.ts`](../../src/types/models.ts); `briefingConformance.test.ts` (10 tests). |
| E2 | Filters return the right elements | [`src/utils/collections.ts`](../../src/utils/collections.ts); `collections.test.ts`. |
| E3 | Sorting ascending and descending | Salary and experience sorts, both orders, on a copy; `collections.test.ts`. |
| E4 | Linear search on unsorted arrays | `findCandidateById`, `findCandidateByEmail` in [`src/utils/search.ts`](../../src/utils/search.ts); `search.test.ts`. |
| E5 | Binary search on sorted arrays | `binarySearchCandidateBySalary`: on [2800, 4200, 6500], 4200 → 1 and 5000 → -1. |
| E6 | Aggregations | Score totals and reports in [`src/utils/transformations.ts`](../../src/utils/transformations.ts): average salary 4500, fill rate 25 %, time to hire 42.33 days; `reports.test.ts`. |
| E7 | Validations reject invalid data | [`src/utils/validations.ts`](../../src/utils/validations.ts); one failing test per rule with its exact message; `validations.test.ts` (46 tests). |
| E8 | No compilation errors | `npx tsc --noEmit` exit 0 over `src/`, the tests and the page. |
| E9 | Documented command | `npx tsc --noEmit`, `pnpm test:domain`, `pnpm demo` in the root `README.md`. |
| E10 | Files by responsibility | types, collections, search, transformations, validations, data and tests in separate files. |
| E11 | One responsibility per function | One helper per score part; small validator predicates; independent reviewer PASS (S09). |
| E12 | Descriptive names | camelCase, PascalCase, UPPER_SNAKE; independent reviewer PASS (S09). |
| E13 | Names match the briefing exactly | The conformance test compares names, field order and types with `BRIEFING.md`. |
| E14 | Validations match the business rules | Every briefing rule (6 candidate, 6 vacancy), plus vacancy rule 7 (decision 17B). |
| E15 | Reports answer the briefing's needs | `pnpm demo` and the test page: the ranking with points and warnings, the recruitment report and the support KPIs per client. |
| E16 | Pure functions | `quality.test.ts` (no clock, randomness, console, Node `process` or top-level `let`) and frozen-input tests. |
| E17 | Edge cases | The S09 edge-case table in [`verification.md`](./verification.md) and the 17A guards (invalid experience or salary data earn 0 points with a warning). |
| E18 | TypeScript best practices | `noAny.test.ts`, explicit return types, `const` by default. |

## Deliverables and standards

| Group | Items | Status |
| --- | --- | --- |
| Backend / Logic | D1–D10 | Met. |
| Frontend / Testing (optional) | T1–T4 | Met: the test page ([screenshots](./screenshots/)), served only from `dist-page/`. |
| Code quality | Q1–Q6 | Met (no linter covers `src/` yet: backlog TS-03). |
| The briefing's 18 functions | F1–F18 | Met: exact signatures, each tested. |
| The briefing's acceptance criteria | B1–B8 | Met (B3 since S10c, decision 17A). |
| Company-choice extensions | X1–X17 | Met. |
| How to submit | H1–H6 | H1–H5 met with the PR; H6 pending: the developer submits the PR link on the 4Geeks platform. |
| Standards | P1 security gate, P2 accessibility gate, P3 memory bank, P4 recap and report, P5 learning log | Met ([`security.md`](./security.md), [`accessibility.md`](./accessibility.md)). |

## Decisions

All 18 decisions, with their reasons, are in [`decisions.md`](./decisions.md). The main ones:

- **Code in root `src/`**, as the brief's structure; the briefing's types copied verbatim, the extensions in a separate block.
- **Scoring (13A–G):** below-range salary earns 10 points plus a warning; ties broken by required skills, then availability, never by salary; any missing must-have skill shows a warning; stored sample scores follow the rule.
- **Reports (14A–E):** the L1 rate counts only resolved tickets; SLA 24 h (imported from `packages/shared/company.ts`) with "At risk" from 20 h.
- **Validations (15A–C):** every broken rule is returned, nothing throws; data is validated before scoring and failures go to manual review.
- **Test page (16A–E):** compiled with the installed `tsc`, served only from `dist-page/`, rendered with `textContent`, the same CSP as the Milestone 2 site.
- **Decision review (17A–D):** the score defends itself against invalid data; a vacancy may not repeat a required skill as preferred; a stricter email check; the small items planned.
- **S11 code-review findings (18):** M3-81 to M3-88 accepted for a later milestone (backlog CODE-06), because the functions work on validated data; M3-89 accepted.

## Milestone 1 feedback applied

From [`docs/milestone-1/instructor-feedback.md`](../milestone-1/instructor-feedback.md), still applied in this milestone:

| Feedback | Action in Milestone 3 |
| --- | --- |
| Use the branch name the brief asks for | Branch `feature/domain-models`, the name the brief gives. |
| Put the briefing in `BRIEFING.md` | The official file at the root, unmodified (SHA-256 checked in every step), with the Spanish copy in `docs/milestone-3/BRIEFING.es.md`. |
| Do not merge your own PR before validation | The coding agent never merges; the PR stays open until the instructor validates it, and the developer merges it with a merge commit only when they decide to. |

## How AI was used

The 4Geeks project page encourages solving this challenge with minimal AI, and the briefing says "This is pure programming — no AI, no prompting" (M3-47). The developer decided (2026-11-27) that the coding agent (Claude Code) writes the code under these conditions:

- The developer drives each step with a prompt and reviews the staged changes and a review patch before approving the commit.
- Every step's learning log explains each new function in plain words, with "Check your understanding" questions.
- An independent reviewer (S09) and `/code-review` and `/security-review` checked the work; every finding is in the issues log.
- Every scoring, report and validation rule was decided by the developer and written down before it was built ([`decisions.md`](./decisions.md)).

## Problems found and fixed

The problems are listed in [recap.md](./recap.md), with symptom, cause, fix and lesson, and in full in [`issues-log-m3.md`](./issues-log-m3.md):

- **Environment:** the Next.js 16.4.1 build failure on advisories (fixed by 16.4.6 in `f2ded98`).
- **Scoring:** a perfect score with a missing must-have skill (M3-64), stale stored scores (M3-63), a skill counted twice (M3-70), a score that trusted invalid data (M3-78).
- **Validation:** an email check that was too loose (M3-76), Open tickets with a resolution date (M3-65).
- **Tests and gates:** a non-mutation test that could not fail (M3-61), gates that did not cover the new code (M3-28), a purity test's false alarm (M3-69).
- **Test page:** the misaligned salary field (M3-67, now checked by `a11y-gate` criterion 9) and the `form.id` quirk (M3-68).
- **Process:** an unrequested commit trailer (M3-62), log edits that deleted lines (M3-59).

## Open items

- **Final review findings, accepted for a later milestone (decision 18):** M3-81 to M3-88 from the S11 `/code-review` (the reports and the SLA status trust their input; small validator, score and page details), planned as backlog CODE-06. None is a security issue. Reason: every report, SLA and search function works on data that has passed its validator first (decision 15C: the demo and the test page validate before they compute); decision 17A guarded the score itself because it ranks people; the same guards for the reports, the SLA status and the test-page inputs belong to the milestone that connects real data (the API and the agents). The functions never throw today.
- **Backlog:** [`docs/improvements.md`](../improvements.md), including the test-page favicon, FE-05 (the client dropdown cuts long names), DATA-32, TS-03, TS-04 and TEST-03.
- **Milestone 1 items planned for later (decision 17D):** M1-32 (`minimatch` advisory), M1-33 (deprecated ESLint 9), M1-34 (memory check criterion 2).
- **M3-60:** a broken binary search hangs the tests instead of failing by name (TEST-03).
- **M3-80:** the step prompt's link check reads external links as files (a real link check is OPS-04).
- **Carried over:** the Sales manager discrepancy (Megan Clarke or Marcos Ibáñez) in `CONTEXT.md`.

Academic project for 4Geeks Academy: fictional company, no real data.
