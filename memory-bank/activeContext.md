# Active Context

Type: status

## Current focus

**Milestone 3 — Building Scripts to Automate Tasks** (branch `feature/domain-models`, started 2026-11-22): TypeScript domain utilities for Nexova's candidate scoring and vacancy matching engine, from the official [`BRIEFING.md`](../BRIEFING.md), plus the extensions for both agents ([model](../docs/milestone-3/model.md), [decisions](../docs/milestone-3/decisions.md)).

- **S00 (`95e64c5`):** model and benchmark saved.
- **S00b, environment (2026-11-22):** the three pinned installs are done (workspace packages, axe, Chromium 1247); all checks passed except `pnpm build`, blocked by 7 moderate Next.js advisories (M1-31). Recorded in [verification](../docs/milestone-3/verification.md): do not repeat S00b unless a kickoff finds an install missing or outdated, for example after a container rebuild.
- **S00d (`f2ded98`):** Next.js 16.4.6 in both apps; the baseline is READY (lint, typecheck, build, 30 tests and the security gate exit 0).
- **S01 (`dc68963`):** official briefing, evaluation matrix, decisions, conventions, issues logs and backlog.
- **S02 (`093ce54`):** the 4Geeks project page (`docs/milestone-3/brief.md`), the TypeScript toolchain for `src/`, the domain types, the level ladders, the sample data and 34 tests; the README top now presents Nexova.
- **S03 (`50d8b05`):** `src/utils/search.ts` (`findCandidateById`, `findCandidateByEmail`, `binarySearchCandidateBySalary`, client-scoped `searchKnowledgeBase`) with 17 tests and deliberate-mistake runs.
- **S04 (`bf6b86b`):** `src/utils/collections.ts` (the 5 briefing filters and sorts, `sortCandidatesByFields`, and the ticket functions `filterTicketsByClient`, `filterTicketsByStatus`, `sortTicketsByAge`) with 18 tests; the no-trailer commit rule.
- **S05 (`37acd6e`):** `src/utils/transformations.ts` (`getCandidateScoreBreakdown` with 12 warnings, `calculateCandidateScore`, `rankCandidatesForVacancy`, `groupCandidatesBySeniority`, `isHighMatch`), `AVAILABILITY_ORDER`, `src/demo.ts` (`pnpm demo`) and 27 tests. Review fixes (S05b): `missing-required-skills` for any missing must-have plus `under-half-required-skills`; stored sample scores match the rule (92, 20); the developer's updated `model.png`.
- **S06 (`c804a5c`):** the briefing reports (`countCandidatesByStatus`, `calculateAverageSalary`, `findTopSkills`, `calculateVacancyFillRate`) and the KPIs (`countProcessesByStage`, `calculateAverageTimeToHire`, `getSlaStatus`, `calculateL1ResolutionRate`, `calculateAverageResolutionHours`, `calculateOverrideRate`) in `src/utils/transformations.ts`, with `SLA_HOURS` imported from `packages/shared`; the demo's recruitment and per-client blocks; 26 tests.
- **S07 (2026-11-28, staged for approval):** `src/utils/validations.ts` (`isValidEmail`, `validateCandidate`, `validateVacancy`, `validateSelectionProcess`, `validateClientCompany`, `validateSupportTicket`), `sampleInvalidCandidate`, the demo's validation and manual-review block, 42 tests.

**Milestone 2 — Your Company's Public Website is complete and merged** into `main` on 2026-11-16 as `ee14825` (PR #2). The instructor approved Milestone 2 through the 4Geeks platform before the 2026-11-16 merge; the developer chose not to comment in the PR. It does not block Milestone 3. Briefing: `docs/milestone-2/BRIEFING.md`; evidence: `docs/milestone-2/evaluation.md`.

**Milestone 1 — Monorepo AI Setup is complete and merged** into `main` on 2026-10-13 as PR #1 (merge commit `30f8e47`). Evidence: `docs/milestone-1/evaluation.md`; report: `docs/milestone-1/report.md`; recap: `docs/milestone-1/recap.md`; instructor feedback and the actions taken: [`docs/milestone-1/instructor-feedback.md`](../docs/milestone-1/instructor-feedback.md).

## Next steps

1. **S08:** the optional test page `src/index.html` (Tailwind, served from a `dist` copy on its own port) and the finished demo; DOM types for the page script (M3-58), the page build including `packages/shared/company.ts` (M3-35), the accessibility rule for an English-only page (M3-29).
2. **Nothing is open in `decisions.md`.**
3. **Every step:** ends staged with a review patch; commit and push only with the developer's commit prompt.
4. **Before the recap and PR:** the end-of-milestone decision review.

## Milestone 3 decisions (approved by the developer, 2026-11-22)

- **Location:** all code in root `src/`, tests in `src/tests/` (documented exception); only configuration and docs outside.
- **Exact briefing:** 3 entities and 18 functions never renamed or widened; pure functions, explicit types, no any, inputs never mutated.
- **Extensions:** 6 entities traced to `Company-choice.md`; `ClientRequest` is not included (backlog). One approved extra from the benchmark: the score breakdown.
- **Tenant:** `clientId` is the tenant id in this code (decision 10c); briefing entities reach it through the vacancy; staff have no tenant.
- **Shared SLA:** imported from `packages/shared/company.ts`, never retyped; entity types live in `src/`.
- **Scoring language:** TypeScript for the deterministic score.
- **Test page:** included, served from a `dist` copy on its own port (S08; gate coverage S09; devcontainer S10).
- **AI use (developer decision, 2026-11-27):** the 4Geeks project page encourages solving the milestone "without AI support or, if needed, with only minimal AI usage"; the developer decided that the coding agent writes the code, every step's learning log explains each new function in plain words, and the PR (S11) says so honestly (M3-47, `docs/milestone-3/decisions.md`).
- **Project page:** the 4Geeks project page is kept unmodified in `docs/milestone-3/brief.md` (M3-55).
- **Records:** real results in verification, problems in the issues logs by ID, ideas in `docs/improvements.md`.
- **Scoring (developer, 2026-11-27, decision 13):** A. a salary below the vacancy minimum gives 10 points plus `salary-below-range`; B. ties by required skills matched, then sooner availability, then original order, never salary; C. no required skills gives 0 skills points plus `vacancy-has-no-required-skills`; D. `src/demo.ts` grows from S05 to S08; E. `missing-required-skills` for any missing required skill, `under-half-required-skills` below 50 %; F. stored process scores equal `calculateCandidateScore`; G. `findTopSkills` shows the most common spelling. Expected sample: Carolina 100 (`missing-required-skills`), María 92, Juan 20.
- **Report and KPI rules (decision 14, approved by the developer on 2026-11-27 with the S06 commit):** A. L1 rate = resolved L1 / all resolved, open tickets left out; B. average resolution over tickets with `resolvedAt`; C. SLA: over 24 h Breached, open from 20 h to 24 h inclusive At risk, a resolved ticket within 24 h On time, a `now` before `createdAt` counts as 0 h; D. override rate = Overridden / all decisions; E. time to hire in days. Every report receives one client's list (decision 10c).
- **Validation rules (decision 15, S07):** A. an Open ticket has no `resolvedAt` and a Resolved one has it, so the L1 rate and the average resolution count the same tickets; B. every validator returns all broken rules in order, with fixed messages, never throws (`NaN`, `Infinity` and invalid dates fail their rule), and blank text counts as empty; C. data is validated before scoring, and an invalid candidate goes to manual review, never scored or ranked.
- **Commit messages (developer, 2026-11-27):** exactly the convention line, no trailer (no `Co-Authored-By`); AI use goes in the learning log, `decisions.md` and the PR (M3-62).
- **Merge:** the agent never merges; nothing reaches `main` until the developer asks, after the instructor's approval (recording it in the PR is recommended, not required).
- **End-of-milestone decision review (developer, 2026-11-22):** after the last build and audit steps of Milestone 3, and before its recap and PR, the developer reviews every open question, open issue (M1, M2, M3 logs) and improvement, and decides: do now, plan for a later milestone, accept, or reject. Until then they are recorded, not built, unless a step needs them.

## Milestone 1 history

Done in step 4: coding-agent rules in `.agents/rules/`, with explicit scope (E3).
Done in step 5: root `AGENTS.md` with the pre-commit workflow (E2), now 8 steps (step 7, `security-gate` and `a11y-gate`, added in M2-S02).
Done in step 6: `update-memory-bank` skill in `.agents/skills/update-memory-bank/`, whose `check.sh` verifies its 5 acceptance criteria (E4). From now on, run it before every commit (step 5 of the `AGENTS.md` workflow).
Done in step 7: vendored the external skills `frontend-design` (visual direction, for steps 10 and 11) and `webapp-testing` (Playwright checks and PR screenshots) from `anthropics/skills`, both Apache 2.0, unchanged. `webapp-testing` writes outputs inside the repo under `test-results/`, never to `/tmp` (see its `SOURCE.md`).
Done in step 8: pnpm workspace (`uis/*`, `packages/*`) and Nexova company data defined once in `packages/shared/company.ts`, exported by `@repo/shared-types` (E9, part 1 of 2).
Done in step 9: devcontainer pinned to Node 24 (`javascript-node:24`) with Python 3.12, GitHub CLI, Playwright and Claude Code; `.nvmrc`; plan extended to 13 steps.
Done in step 10: `uis/website` corporate landing page in Next.js 16.4, rebuilt from the approved design `docs/milestone-1/design/nexova-landing-v4.html` (E5, E6). Work now runs in the GitHub Codespace, and the coding agent pushes after each step.
Done in step 11: `uis/backoffice` internal operations overview on port 3001, rebuilt from the approved design `docs/milestone-1/design/nexova-backoffice.html` with all data from `@repo/shared-types` (E7, E8); brand tokens moved to `packages/shared/styles/tokens.css` and imported by both apps (E9 note).
Done in step 12: conventions and cleanup (E9, part 2 of 2): `typecheck` works on a fresh clone (`next typegen`), root `README.md` describes the real state, the forecasting brief moved to `docs/briefs/sales-forecasting.md`, template leftovers documented, push policy updated, backoffice dimmed needs keep AA contrast, verification guide in `docs/milestone-1/verification.md`, and every planning decision recorded in this memory bank.
Done in step 13: `milestone-recap` skill, findings report (`docs/milestone-1/report.md`), learning recap (`docs/milestone-1/recap.md`) and the Milestone 1 pull request.

## Recent decisions

- **M2-S13 final audit (Run 2) fix:** memory bank brought up to date (the audit's only FAIL, E3), S2/S3 rows set to Met, the LinkedIn field placement recorded in `content-decisions.md`; the next free step number for a teacher-requested fix is `[M2-S14]`.
- **M2-S11 recap and PR:** "Why Nexova" changed to 2 columns (2×2 from `md:`) because the briefing asks for 2 columns (the final audit's only FAIL, E26); final `security-gate`, `/security-review` and `a11y-gate` all clean; `recap.md` and `report.md` written; PR opened, not merged.
- **M2-S10 docs:** the public-URL scores are Lighthouse 13.5.0, not PageSpeed (PageSpeed only reached the Codespaces warning page); SEO 92 with `connect-src 'none'` is accepted (developer's decision); the verification guide, README, memory bank and a retroactive Milestone 1 learning log are complete; the devcontainer forwards 8080 and pins its installs (SEC-4 fixed).
- **M2-S09 public URL (tool corrected in S10):** Lighthouse 13.5.0 on the public Codespaces URL (PageSpeed Insights only reached GitHub's development-port warning page): Performance 99/100 (home), 95/100 (form), Accessibility and Best practices 100 (SEO 61 because Codespaces adds `x-robots-tag: noindex`). `robots.txt` and `sitemap.xml` added (developer's approval after S08). Port 8080 stays public until the PR review.
- **M2-S08 quality gates:** Instrument Sans self-hosted (OFL file + licence in `assets/fonts/`, preload, no Google requests, CSP without Google origins), which closes the Google Fonts GDPR production note and took Performance from 87–95 to 100; the cascade creates its animations phase by phase (no long task); transitions no longer animate the focus-ring colour (it appears at once, as in M1); `security-gate` criterion 3 skips the generated Lighthouse reports (developer's decision); the `git-workflow.md` example fix is `[M2-S13]`.
- **M2-S07 the Milestone 1 landing experience (developer's decision):** the public site now has M1's motion and extra sections: the CV cascade hero with Replay and one "Pause animations" control, the marquee, M1 service cards, Process, key figures with count-ups, sector words, and Offices with the photo reveal and live clocks. All of it is in `motion.js` (Web Animations API only, progressive enhancement, reduced motion, no dimmed text at rest). The "static hero" decision is replaced. Also: HTML served with `-c-1`, so a reload always shows the latest files; the Submit button is hidden after a successful submission; steps renumbered (S08 quality gates … S12 merge). "Human & AI" and the role ticker are not ported.
- **M2-S06 validation:** `validation.js` with pure rules + a DOM layer, messages verbatim from both briefings (tested against them), `textContent` only, an error summary with focus, a simulated submission with no data leaving the browser; cache busting (`?v=<hash>`) in the `dist/` copies; the root `pnpm test` also runs the site tests. Rows E1, E5, E6, E8, E10, E12 are re-checked and marked in S08 (developer's decision).
- **M2-S05 form markup:** the 11 briefing fields with the id/name contract in `systemPatterns.md` (pattern 20); five fieldsets with `h2` legends; field borders in `green-mid` instead of `line` (WCAG 1.4.11, 3:1 for control boundaries); hints below the inputs; `method="post"` so a no-JavaScript submit never puts answers in the URL; services heading back to the briefing's "Services" / "Servicios"; absolute `hreflang` and canonical on all four pages.
- **Office photos (developer, 2026-10-23):** the project may use both office photos (Valencia and Miami), including the people visible in the Miami photo; recorded in `docs/milestone-2/content-decisions.md`.
- **M2-S04 landing page:** the briefing copy verbatim in both languages; static hero (the M1 shortlist frozen in the "placed" state, `aria-hidden`); "Why Nexova" figures emphasised in KeyFigures style; contact as a green `radius-cta` panel (coral is reserved for the hero card and the logo dot) with a cream pill CTA; transparent borders on buttons and the panel so they stay visible in forced-colors mode; office photos as 1200 px WebP; canonical to `nexova.com`; `a11y-gate` serves `dist/` like `security-gate`; the S03 deviations were approved by the developer.
- **M2-S03 site setup:** compiled Tailwind 4.3.3 (not the CDN, for PageSpeed); brand tokens imported from `packages/shared` and mapped to `brand-*` names; the server serves only the git-ignored `dist/` allowlist built by `pnpm build:site` (SEC-1); SEC-2 ignored through `auditConfig` in `pnpm-workspace.yaml` (pnpm 12 does not read the `package.json` field); `@parcel/watcher` added to `allowBuilds: false`; `security-gate` criterion 3 matches real Easypanel host URLs only; `test:site` uses a quoted glob because Node 24 rejects a folder argument; the dev MCP servers are approved and connected.
- **M2-S02 gates and tools:** `security-gate` and `a11y-gate` run before every PR; three pinned dev MCP servers in `.mcp.json` (no keys); every tool, service, API, MCP server and library must be free to use. Next.js 16.4.1 approved and applied in both M1 apps as the one exception to "report only".
- **Alpha Playwright kept on purpose:** `@playwright/mcp@0.0.83` pins `playwright@1.64.0-alpha-1790635538000` exactly, so `post-create.sh` installs Chromium with that same version (one-line comment there).

- **Milestone 2 briefing:** the official 4Geeks file, now `docs/milestone-2/BRIEFING.md` (repo `4GeeksAcademy/ai-engineering-syllabus`, commit `ae89516`, SHA-256 checked; at the root until M3-S01), never edited, with the official Spanish copy in `docs/milestone-2/BRIEFING.es.md`. The only deliberate differences from its text are listed in `docs/milestone-2/content-decisions.md` (e.g. "Spanish and US markets" instead of "Latin American market"; plain URLs in the JSON-LD).
- **Branch-name and merge rules (from the M1 instructor feedback):** the milestone branch uses the name the brief asks for, or the milestone title in lowercase with hyphens; the coding agent never merges a PR, which the developer merges after the instructor's approval, with "Create a merge commit" and a `[M<n>-S<last>][E1]…[E<all>] chore(release): …` title.
- **Bilingual site:** English (base language) at the root, Spanish under `es/`; option `value`s identical in both languages.
- **Root location:** the public site lives at the repo root because the brief requires it (documented exception in `.agents/rules/monorepo-structure.md`); `uis/website` stays as the M1 company-facing landing prototype.
- **Compiled Tailwind CSS v4** for the root site only, served with `npx http-server` on port 8080; the M1 Next.js apps keep CSS Modules.
- **Form fields:** exactly the 11 fields of `docs/milestone-2/BRIEFING.md`, no extra fields.
- **Hero:** static in M2-S04; the M1 CV cascade was added in M2-S07 (developer's decision), with reduced motion and a Pause control.
- **Sales manager = Marcos Ibáñez.** Source: the detailed department profile in `CONTEXT.md` ("Sales and Business Development" section, line 62), which matches the forecasting brief `docs/briefs/sales-forecasting.md`. This is the name used throughout the memory bank and the code. `CONTEXT.md` is not modified.
- **Milestone 1 has 13 steps:** 9 devcontainer, 10 website, 11 backoffice, 12 conventions and cleanup, 13 final report and PR.
- **Node 24 on a glibc image** for development, devcontainer and the future VPS Docker images, to match production.
- **Repository language: English** (all files, commits and PRs from step 3 on); the root public site adds Spanish pages under `es/`.
- **The approved design is the website's source of truth:** `docs/milestone-1/design/nexova-landing-v4.html` is rebuilt faithfully, not redesigned. Deliberate deviations: footer links are 44px tall (36px in the design) to meet the touch-target floor, focus rings turn dark green on coral backgrounds, and the marquee is fully `aria-hidden`.
- **`webapp-testing` vendored unchanged** despite hardcoded output paths outside the repo in its examples and `SKILL.md`; approved by the developer on 2026-10-12, with usage notes in `.agents/skills/webapp-testing/SOURCE.md`.

## Open questions

- **Carried forward from Milestone 2:**
  - the Milestone 1 baseline findings not fixed in this milestone (SEC-3, SEC-5, SEC-6, SEC-7 and A11Y-1 to A11Y-6 in the M1 Next.js apps, "Planned: M1 hardening (separate change, needs approval)");
  - the office photos: the developer confirmed permission to use them (S05), but for a real public launch the licence and consent of the source photos must still be on record;
  - port 8080 is Private again (confirmed by the developer on 2026-11-22, M2-12).
- **Milestone 1 baseline findings (decided after S02):** SEC-1 resolved in S03 (`dist/` allowlist); SEC-2 accepted as a documented exception (reviewed in S11: still accepted until a fix is published); SEC-4 fixed in S10 with the other `.devcontainer/` changes; SEC-3, SEC-5–7 and A11Y-1–6 stay in the backlog as "Planned: M1 hardening (separate change, needs approval)" (`docs/milestone-2/security.md`, `accessibility.md`).

- **Official briefing quirks (cannot be fixed, the file stays unmodified):** `docs/milestone-2/BRIEFING.md` is headed "Milestone 1: Your Company's Public Website" (the course's own numbering; in this repo it is Milestone 2), and its link to the Spanish version (`./nexova-BRIEFING.es.md`) does not resolve, because the Spanish copy lives in `docs/milestone-2/BRIEFING.es.md`.
- **Backoffice authentication:** `uis/backoffice` has no sign-in yet ("Internal tool. Sign-in comes later."). Who may access it, and with which identity provider (e.g. Google Workspace, which Nexova already uses), is still to be decided; it must not be exposed publicly until then.
- **Sales contradiction in `CONTEXT.md`:** the general description (line 24) names **Megan Clarke** as head of the 18-person team, while the department profile (line 62) names **Marcos Ibáñez**. The decision is to use Marcos Ibáñez, but it still needs to be confirmed with the author of the context whether Megan Clarke is an error or has another role.
- **`data/raw/nexova_sales.csv` is missing:** the forecasting brief (`docs/briefs/sales-forecasting.md`) assumes it exists, with 120 `consolidated` rows from 2016-01 to 2025-12, but it is not in the repo. It must be obtained or generated with `random_state=42` before tackling that deliverable.
- **Public contact email:** the website uses the placeholder `hello@nexova.example` (`CONTACT_EMAIL` in `uis/website/content/home.ts`) until Nexova confirms the real address.
- **Office headcount split:** the briefing does not say how the 120 employees divide between Valencia and Miami; the backoffice lists it as an open question instead of inventing it.
- **Open technical decisions** (details in `techContext.md`): Qdrant versus pgvector; the LLM provider (Anthropic or OpenAI).
- **Milestone 3, to decide before the step that needs it** (end of `docs/milestone-3/decisions.md`): the score with no required skills and the order of tied scores (S05); the spelling shown by `findTopSkills` (S06).
