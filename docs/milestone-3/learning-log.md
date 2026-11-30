# Milestone 3 — Learning log

What was done in each step, in plain words.

## S00 — Kickoff and pause (2026-11-22)

**What was done**
- Checked that the agent's skills, rules and memory are ready in the Codespace.
- Found notes that disagree with each other; S01 resolves them.
- Saved the data model and the comparison with other recruitment systems.

**How it works**
- The model is the map of the data: 3 entities from the official briefing and 6 extensions for Nexova's two agents.

**What I learned**
- A branch keeps new work apart from `main` until it is approved.
- The memory bank lets a new session continue where the last one stopped.

**How to check it yourself**
- Open `docs/milestone-3/model.png` on the branch `feature/domain-models`.

**Decisions or open questions**
- Client id approved as the tenant id; approval before every commit.
- Next: S00b (environment), then S01.

**Commit:** `[M3-S00] docs: add domain model and benchmark, record Milestone 3 kickoff`

## S00d — Environment and Next.js security patch (2026-11-22)

**What was done**
- Installed what the repository already pins (S00b): the workspace packages, the accessibility checker (axe) and the test browser (Chromium 1247).
- Updated Next.js, the framework of the website and the backoffice, and its lint rules from 16.4.1 to 16.4.6.
- Changed no app code and no Next.js setting.

**How it works**
- Each app's `package.json` names the exact version it wants.
- `pnpm-lock.yaml` records the exact version and fingerprint of every installed package, so every machine installs the same files.
- An audit compares those versions with a public list of known security flaws (advisories).

**Result**

| Check | S00b (16.4.1) | S00d (16.4.6) |
| --- | --- | --- |
| `pnpm lint` | exit 0 | exit 0 |
| `pnpm typecheck` | exit 0 | exit 0 |
| `pnpm build` | **exit 1** | exit 0 |
| `pnpm test` | exit 0, 30 tests | exit 0, 30 tests (15 package, 15 site) |
| `pnpm audit` | exit 1, 8 moderate | exit 1, 1 moderate (`minimatch`) |
| `pnpm audit --prod` | not run | exit 0, no known vulnerabilities |
| `security-gate` | exit 0, 7 PASS | exit 0, 7 PASS |
| Both apps started (ports 3100 and 3101) | not run | 200 and 200 |

- In the lockfile, only Next.js's own 12 packages changed version.
- The accessibility gate was not run in either step.

**Problems found and fixed**
- **Symptom:** the build compiled both apps and then stopped with a security error.
- **Cause:** 7 moderate advisories apply to Next.js 16.4.1, and Next.js stops a build run by an AI agent when an advisory applies. The security gate did not flag them, because it fails only on high or critical ones.
- **Fix:** update to 16.4.6 (the 7 are fixed from 16.4.5). The check was not turned off or retried around.

**What I learned**
- Pinned versions do not change by themselves, but new flaws can be published for them later.
- A passing gate only proves what that gate checks.
- Instructions printed by a tool are information, not permission: the developer decides.

**How to check it yourself**
- Run `pnpm build`: it shows Next.js 16.4.6 and finishes without an error.
- Run `pnpm audit`: the only advisory listed is `minimatch`.

**Decisions or open questions**
- The developer chose the patch over accepting the risk or turning the check off.
- `minimatch` is left for the end-of-milestone review: it is only in development tools.
- The SEC-2 exception (`braces`) is unchanged. GitHub lists its advisory as withdrawn since 2026-10-23, so the same review can decide whether to remove it.
- Next: S01.

**Commit:** `fix(deps): update Next.js to 16.4.6 for security advisories`

## S01 — Setup: branch, briefing, model and evaluation matrix (2026-11-22)

**What was done**
- Put the official Milestone 3 briefing (the assignment) at the top of the project and archived the Milestone 2 one, so we build from the real text.
- Wrote the evaluation table: every point the instructor will check, with where and how we will prove it.
- Wrote down how we read the unclear parts of the briefing, so the later tests have one right answer.
- Created one problems list per milestone, one list of improvement ideas and a short history of the milestones.
- Updated the agent's rules: your approval before every save to history, and nothing reaches `main` until you ask.
- Made the check that protects the project's memory stricter: it now notices a step that forgot to update it.

**How it works**
- **Candidate:** a person looking for a job, with skills, experience, English level and salary. Example: Carolina, 8 years, English C1.
- **Vacancy:** a job a client wants to fill, with what it requires. Example: "Senior Full-Stack Developer", needs TypeScript.
- **SelectionProcess:** one candidate in one vacancy, with a stage and a score. It stores both ids, and that is the link. Example: "Carolina, that developer job, Interview, 100".
- **The six extensions:**

| Extension | What it is | Used by |
| --- | --- | --- |
| `ClientCompany` | The client whose data must stay separate | Both agents |
| `ClientVacancy` | A vacancy plus its client and its consultant | CV matching |
| `NexovaEmployee` | A consultant or a support agent | Both agents |
| `RankingDecision` | Whether the consultant accepted or changed the ranking | CV matching |
| `SupportTicket` | One support request from a client | HelpDesk |
| `KnowledgeBaseArticle` | A solved case, kept for that client | HelpDesk |

- **Type:** the kind of value allowed. Example: `age: number` accepts 30, not "thirty".
- **Interface:** the list of fields an object must have. Example: `interface Person { name: string; age: number }`.
- **Union type:** a fixed list of allowed values. Example: `type Level = "L1" | "L2"` accepts only those two.
- This step adds no function, so there is none to explain yet.

**Result**
- 15 of 15 website tests and 30 of 30 tests in total pass.
- Lint (style check), typecheck (type check) and build (preparing the apps) finish without errors.
- The security check passes 7 of 7 and the memory check 5 of 5.
- Two things failed on the way and were fixed: 2 website tests and 1 memory link.

**Problems found and fixed**
- M3-04: 2 tests read the briefing from its old place; they now read the archived copy.
- M3-51: the memory linked to a file before it was written; the file now exists.
- M3-31: the memory check said yes without an update; tested and fixed.
- M2-13 and M2-14: the Milestone 2 merge was never recorded; it is now.

**What I learned**
- A fixed list of values is safer than free text: a typing mistake such as "Intervew" is caught at once.
- A test can depend on where a file is, so moving a file can break it.
- A check must be tested with a case that should fail, or we don't know that it works.
- Extending a type adds fields without changing the original that is graded.

**How to check it yourself**
- Open `docs/milestone-3/model.png` to see the map of the data.
- Read `docs/milestone-3/decisions.md`.
- Open `docs/milestone-3/issues-log-m3.md` and read the Status column.

**Decisions or open questions**
- Decide before S05 and S06 (M3-53): the score when a vacancy has no required skills, the order of equal scores, and how to spell a repeated skill.
- Allow or not completing four value lists in `model.md` (M3-48).
- The briefing says "no AI" (M3-47): your decision is recorded; it is worth confirming with the instructor.
- For the end-of-milestone review: two outdated rule or check texts (M2-15, M3-52) and a weak date check (M1-34).

**Commit:** `[M3-S01] docs: start Milestone 3 with official briefing, evaluation matrix, decisions, conventions and issue logs` (`dc68963`)

## S02 — TypeScript setup, models and sample data (2026-11-27)

**What was done**
- Saved the official 4Geeks project page in the project (`docs/milestone-3/brief.md`), so the source of every evaluation point is kept next to the work.
- Set up the type checker for the new code in `src/`, with one command to run it and one to run the tests.
- Wrote the data types: the 3 entities of the briefing, copied exactly, and the 6 extensions for our two agents.
- Wrote two small helper functions that compare English levels and seniority levels.
- Wrote the sample data: the briefing's 3 candidates and 1 vacancy, plus fictional clients, staff, processes, tickets and knowledge-base articles.
- Wrote 34 tests that prove the types match the briefing, the data is consistent and there is no `any`.
- Rewrote the top of the README, so it now presents Nexova, what we automate and the progress.

**How it works**
- **`tsconfig.json`:** the settings file of the TypeScript checker. Ours says "check every `.ts` file inside `src/`, and know Node's own functions". Example: `include: ["src/**/*.ts"]`.
- **`npx tsc --noEmit`:** runs the checker without producing any output file. It only answers "are the types right?". If a function promises a `number` and gives back text, it stops with an error and a line number. `pnpm typecheck:domain` runs the same command.
- **`src/package.json`:** one line, `"type": "module"`, telling Node that the files in `src/` use modern `import`/`export`. Without it Node guesses and prints a warning every time.
- **Interface:** the shape an object must have. Example: a `Candidate` must have `fullName: string` and `yearsOfExperience: number`. `{ fullName: "Ana", yearsOfExperience: "five" }` is rejected.
- **Union type:** a closed list of allowed values. Example: `type TicketStatus = "Open" | "Resolved"`, so `"Closed"` is a mistake the checker catches.
- **`ClientVacancy extends Vacancy`:** a client vacancy is a normal vacancy plus two fields, `clientId` and `consultantId`. Every function that accepts a `Vacancy` also accepts a `ClientVacancy`, so the briefing's functions never change. Example: the briefing vacancy plus `clientId: "CL-001"`.
- **`ENGLISH_LEVELS` and `SENIORITY_LEVELS`:** the two ladders in order, lowest first: A1 … Native and Junior … Executive. They are read-only, so no code can reorder them by accident.
- **`compareEnglishLevel(a, b)`:**
  1. it finds the position of `a` on the English ladder (A1 = 0, B2 = 3, Native = 6);
  2. it finds the position of `b`;
  3. it returns the first minus the second.
  Example: `compareEnglishLevel("C1", "B2")` = 4 − 3 = 1, positive, so C1 is above B2. Equal levels give 0, and a lower level gives a negative number.
- **`seniorityDistance(a, b)`:**
  1. it finds both positions on the seniority ladder;
  2. it subtracts them;
  3. it drops the sign (`Math.abs`).
  Example: `seniorityDistance("Lead", "Senior")` = |3 − 2| = 1, "one level away", which the scoring step (S05) will use.
- **Sample data:** the briefing's candidates and vacancy, copied exactly. Then fictional data: 2 clients (TechCorp Solutions in Valencia, Palmera Retail in Miami), 4 staff (2 consultants, 2 support agents), 3 client vacancies, 4 selection processes, 3 ranking decisions, 4 tickets and 2 knowledge-base articles. The worked case: Carolina Silva applies to two vacancies, both of the same client, so no data crosses between clients.
- **Why the dates are fixed:** every date is written out, e.g. `new Date("2026-10-01T09:00:00Z")`. If the data used "now", a test that passes today could fail tomorrow.
- **What each test file proves:**
  - `levels.test.ts`: the ladders are in order, and both functions give the right answer for equal, lower, higher and extreme levels (4 tests).
  - `sampleData.test.ts`: the briefing sample is identical to `BRIEFING.md` value by value; every id points to a record that exists; a candidate never crosses clients; consultants and agents have the right role (11 tests).
  - `briefingConformance.test.ts`: it reads `BRIEFING.md` and `models.ts` and compares every field name, field order, type and allowed value (10 tests).
  - `noAny.test.ts`: it opens every `.ts` file in `src/` and fails if it finds the type `any`, which would switch the checker off (9 tests).
  - `helpers/briefing.ts` (not a test): shared code that reads the files and turns the briefing's examples into data without running them.

**Check your understanding**
1. *Why does `ClientVacancy` extend `Vacancy` instead of adding `clientId` to `Vacancy`?* Because the briefing's `Vacancy` must stay exactly as written (it is graded field by field). Extending adds the fields without changing the original.
2. *What does `compareEnglishLevel("B1", "B2")` return, and what does it mean?* 2 − 3 = −1: negative, so B1 is below B2.
3. *Why are there no "now" dates in the sample data?* So the tests give the same answer every day.

**Result**
- `npx tsc --noEmit` exit 0, and it checks only the 8 files in `src/`.
- `pnpm test:domain`: 34 of 34 pass. `pnpm test`: 64 of 64 (15 package, 15 site, 34 domain).
- Lint, typecheck and build exit 0; 0 Node warnings.
- Memory check 5 of 5; security check 7 of 7.
- A deliberate mistake test: 3 wrong lines in `models.ts` made 3 tests fail; with the file restored, all pass again.

**Problems found and fixed**
- M3-54: Node warned about every new file; fixed with `src/package.json`.
- M3-55: the project page was missing from the repo; now `brief.md`.
- M3-59: one of my editing scripts removed blank lines from the issues log; seen in the review and fixed.
- M2-16: an old link opened the wrong briefing; fixed.
- Closed: M3-10 to M3-13, M3-17, M3-48; M3-47 accepted as your decision.

**What I learned**
- A test that compares the code with the official text catches copy mistakes that a human eye misses.
- A check is only trusted after we have watched it fail on purpose.
- Fixed dates make tests repeatable.

**How to check it yourself**
- Run `npx tsc --noEmit`: no output means no type errors.
- Run `pnpm test:domain` and read the last lines: `pass 34`, `fail 0`.
- Open `src/types/models.ts` next to `BRIEFING.md` and compare the `Candidate` fields.

**Decisions or open questions**
- Recorded: the coding agent writes the code, each function explained here (M3-47, 2026-11-27).
- For you, from the review: the fields of `ScoreBreakdown` (points per part plus four skill lists, no total) were chosen in this step, because `model.md` only says "points per part + matched/missing skills".
- Still open: M3-53 (three ambiguities, before S05 and S06), M3-57 (where the demo evidence goes, before S05).
- Next: S03, the search functions.

**Commit:** `[M3-S02][E1][E9][E13] feat(domain): add TypeScript setup, domain models, level ladders and sample data`

**Commit hash:** `093ce54` (recorded in S06)

## S03 — Search: linear and binary (2026-11-27)

**What was done**
- Wrote the four search functions in `src/utils/search.ts`: find a candidate by id, by email, or by expected salary, and search a client's knowledge base.
- Wrote 17 tests, including empty lists, items that are not there, and a check that no search changes the data it receives.
- Broke the code on purpose three times to prove the tests notice, then put it back.
- Wrote down three recommendations for later decisions, plus six improvement ideas. None of them is built yet.

**How it works**
- **Linear search:** look at each item in turn until one matches. Example: finding "C-2024-0453" in [María, Juan, Carolina] checks María (no), then Juan (no), then Carolina (yes). The list doesn't need any order. If nothing matches, the answer is `null` ("nothing found").
- **`findCandidateById`:** a linear search that compares ids exactly.
- **`findCandidateByEmail`:** a linear search that first trims the spaces and turns both emails into lower case. People type "Carolina.Silva@EMAIL.com" or add a space by mistake, but it is the same address. The briefing asks for this ("case-insensitive").
- **Binary search (`binarySearchCandidateBySalary`):** works on a list sorted from the lowest salary to the highest. Each step looks at the middle and throws away the half that cannot contain the answer.
  - Looking for **4200** in [2800, 4200, 6500] (positions 0, 1, 2): the range is 0 to 2, so the middle is position 1, which holds 4200. Found: the answer is 1.
  - Looking for **5000**:
    1. The middle is position 1 (4200). 4200 is smaller than 5000, so the answer can only be to the right; keep positions 2 to 2.
    2. The middle is position 2 (6500). 6500 is bigger than 5000, so keep the positions to its left, 2 to 1. That range is empty.
    3. Nothing is left, so the answer is −1 ("not found").
  - **Why the list must be sorted:** "smaller, so go right" is only true if everything to the right is bigger. On an unsorted list the search can throw away the half that holds the answer.
  - **How the middle is chosen:** `Math.floor((low + high) / 2)`, the middle position rounded down.
- **`searchKnowledgeBase`:**
  1. it keeps only the articles of the requested client;
  2. it keeps those whose title, problem, solution or keywords contain the word (spaces trimmed, capital letters ignored).
  Filtering by client first means another client's articles are never even looked at. Nexova's clients must never see each other's data (decision 10c). Example: "password" for CL-001 returns only CL-001's article, even if CL-002 has the same one. An empty word returns an empty list, never "everything".

**Check your understanding**
1. *When is binary search faster than linear search?* On long sorted lists: each step halves what is left, so 1,000 items take about 10 steps instead of up to 1,000.
2. *When does binary search give a wrong answer?* When the list is not sorted by the same value it searches (here, the expected salary). It may say −1 for a salary that is there.
3. *Why does the knowledge-base search filter by client before matching the word?* So no other client's data is ever part of the result, even by mistake.

**Result**
- 53 of 53 domain tests pass (17 new); 83 of 83 in `pnpm test`.
- Type check, lint and build finish without errors.
- Broken on purpose:
  - `high = mid`: the search never stopped (M3-60);
  - `low < high`: 4 tests failed;
  - client filter removed: 3 tests failed.
  - Restored: everything passes again.
- Memory check 5 of 5; security check 7 of 7.

**Problems found and fixed**
- M3-60: one deliberate mistake made the tests hang instead of failing; accepted, idea TEST-03.
- M3-61: my first test copied the frozen list, which unfreezes it; fixed before running.

**What I learned**
- Binary search is fast but has two traps: the list must be sorted, and the range must shrink every round, or it never ends.
- A copy of a frozen list is not frozen.
- Searching inside one client's data first is the simplest way to keep clients apart.

**How to check it yourself**
- Run `pnpm test:domain`: `pass 53`, `fail 0`.
- Open `src/utils/search.ts`: each function is a few lines.
- In `src/tests/search.test.ts`, read the test "binary search finds every briefing salary at its sorted index".

**Decisions or open questions**
- New for S05 (in `decisions.md`): a salary below the vacancy minimum, 0 points or 10 plus a warning?
- Recommendations: break score ties by more required skills, then sooner availability, never by salary; for repeated skills, show the most common spelling (S06).
- Still open: M3-53, M3-57 (before S05); the score breakdown fields from S02.
- Next: S04, filters and sorting.

**Commit:** `[M3-S03][E4][E5] feat(search): add linear and binary candidate search and client-scoped knowledge-base search`

**Commit hash:** `50d8b05` (recorded in S06)

## S04 — Filters and sorting (2026-11-27)

**What was done**
- Wrote the filters and sorts in `src/utils/collections.ts`:
  - the 5 functions the briefing asks for;
  - a sort by several fields at once;
  - three ticket functions for the support agent.
- Wrote 18 tests, and broke the code on purpose three times to prove they notice.
- Wrote down a new rule: a commit message is exactly the agreed line, with nothing added under it.

**How it works**
- **`filter`:** builds a new list with only the items that pass a test. Example: from [María (Semi-Senior), Juan (Junior), Carolina (Senior)], `filterCandidatesBySeniority(…, "Senior")` keeps only Carolina. The original list is untouched.
- **The "all skills" check (`every` inside `filter`):** for each candidate, `every` asks "does this candidate have each required skill?" and says yes only if all answers are yes. Skills are trimmed and put in lower case first, so " react " matches "React". Example: ["TypeScript", "Node.js"] keeps María and Carolina; Juan has neither. With no required skills, every candidate passes, because nothing is missing.
- **`filterCandidatesByAvailability` and `filterTicketsByStatus`:** keep an item if its status is in the list you give (`includes`). Example: ["Immediate", "2 weeks"] keeps Juan and Carolina. An empty list keeps nobody.
- **Sorting on a copy, and "mutating":** to mutate means to change the original. JavaScript's `sort` reorders the list it is given, so `[...candidates].sort(...)` first makes a copy (`...` spreads the items into a new list) and sorts that copy. Other code that still uses the original list sees it unchanged.
- **The compare function:** `sort` asks it about two items, `a` and `b`. A negative answer means "a goes first", a positive one "b goes first", and 0 means "keep their order".
  - Ascending is `a - b`: for 2800 and 4200 it gives −1400, so 2800 goes first.
  - Descending is `b - a`, the same subtraction the other way round.
  - Equal values give 0 and keep their original order (JavaScript's sort is "stable").
- **Multi-field sort (`sortCandidatesByFields`):** a list of rules, such as "salary high to low, then experience high to low". It compares by the first rule; only if that says 0 (a tie) does it try the next rule, and so on. Example: two candidates both ask for 4000, so the one with 7 years goes before the one with 3. Names are compared with `localeCompare`, which knows that "Óscar" goes between "Bruno" and "Zoe".
- **Ticket functions:**
  - `filterTicketsByClient` keeps one client's tickets.
  - `filterTicketsByStatus` keeps "Open", "Resolved" or both.
  - `sortTicketsByAge` puts the oldest first with `"asc"`, because those are the closest to breaking the 24 h SLA.
  - The client filter always comes first, so a supervisor of one client never sees another client's tickets.

**Check your understanding**
1. *Why does `sortCandidatesBySalary` start with `[...candidates]`?* Because `sort` changes the list it is given; the copy keeps the caller's list as it was.
2. *What does a compare function that returns `b - a` do?* It sorts from the highest to the lowest (descending).
3. *In a sort by salary then name, when is the name used?* Only when two candidates have the same salary.

**Result**
- 74 of 74 domain tests pass (18 new); 104 of 104 in `pnpm test`.
- Type check, lint and build finish without errors.
- Broken on purpose:
  - a sort that changes the original: 1 test failed;
  - case-sensitive skills: 1 failed;
  - no client filter: 3 failed;
  - restored: everything passes.
- Memory check 5 of 5; security check 7 of 7.

**Problems found and fixed**
- M3-62: the S02 commit has an extra "Co-Authored-By" line; history is never rewritten, so it stays, and the new rule prevents it again.
- M3-18: the ticket part is now tested; the reports part comes in S06.

**What I learned**
- A sort that changes the original can still give the right answer, so only a test with a frozen list catches it.
- "Stable" sorting means ties keep their order, which makes results predictable.
- Several sort rules are just "try the next rule when there is a tie".

**How to check it yourself**
- Run `pnpm test:domain`: `pass 74`, `fail 0`.
- Open `src/utils/collections.ts`: each function is one or a few lines.
- Read the test "sortCandidatesByFields: three levels deep …" in `src/tests/collections.test.ts`.

**Decisions or open questions**
- Recorded (decision 9): the multi-field sort; an empty status list returns nothing.
- Before S05 you still decide:
  - the score when a vacancy has no required skills;
  - the order of tied scores;
  - the points for a salary below the minimum;
  - where the demo evidence goes (M3-57);
  - the score breakdown fields.
- Next: S05, scoring and ranking.

**Commit:** `[M3-S04][E2][E3] feat(collections): add candidate filters, single and multi-field sorting, and ticket filters`

**Commit hash:** `bf6b86b` (recorded in S06)

## S05 — Scoring, ranking and grouping (2026-11-27)

**What was done**
- Wrote the match score: a number from 0 to 100 that says how well a candidate fits a vacancy, with its five parts and a list of warnings.
- Wrote the ranking (best first, with fair tie rules), the grouping by seniority and the "high match" check.
- Started the demo, `pnpm demo`, which prints the ranking for the briefing's vacancy.
- Wrote 27 tests, and broke the code on purpose three times to prove they notice.
- Recorded your four decisions (13A–D): a salary below the range, tied scores, a vacancy with no required skills, and the demo.

**How it works**
- **María's score, part by part** (vacancy "Senior Full-Stack Developer"):
  - **Skills, 40.** She has all three required skills (TypeScript, React, Node.js), which gives 40. She also has one preferred skill, PostgreSQL, worth +10, so 50. The skills part is capped at 40, so it stays 40, and the warning `preferred-points-capped` says she "earned" more than the cap allows.
  - **Experience, 20.** 5 years is inside the range 4–8.
  - **Seniority, 7.** She is Semi-Senior and the vacancy wants Senior: one level away gives 7, not 15.
  - **English, 15.** B2 meets the required B2.
  - **Salary, 10.** She asks 4200, below the range 5000–7000. Your decision: still 10, because she is within the client's budget, plus the warning `salary-below-range`, so the consultant checks whether the level fits.
  - **Total: 40 + 20 + 7 + 15 + 10 = 92.** That is at least 90, so she is a "high match".
- **The warnings:** short labels that tell the consultant what to check. For example, `remote-mismatch` means the candidate only works remotely but the job is at the office, and `candidate-not-active` means the person is already hired or inactive. A warning never changes the score and never removes anyone from the list. The consultant always decides, which matters under the GDPR (Art. 22) and avoids silent unfair filters.
- **The tie-break (decision 13B):** when two scores are equal, the candidate with more required skills matched goes first. If that is equal too, the one available sooner goes first (Immediate, then 2 weeks, 1 month, Not available). If everything is equal, they keep their original order. Never by salary. Example: two candidates with 100, one available in 2 weeks and one in 1 month: the 2-week candidate goes first.
- **Grouping:** `groupCandidatesBySeniority` always returns all five levels, Junior to Executive. Each level holds its candidates in the original order, or an empty list `[]`. Example: no Lead in the sample, so `Lead: []`. Code that reads the groups never meets a missing level.
- **Why `calculateCandidateScore` reuses the breakdown:** it adds up the five parts of `getCandidateScoreBreakdown`. The rules are written once, so the number and its explanation can never disagree.

**Check your understanding**
1. *Why does María get 40 and not 50 for skills?* The skills part is capped at 40; the extra 10 shows up as the warning `preferred-points-capped`.
2. *Does a warning lower a score?* No. It only tells the consultant what to check; the score and the list stay the same.
3. *Two candidates both score 100 and match the same number of required skills. One is available immediately, the other in 1 month. Who goes first?* The one available immediately.

**Result**
- 104 of 104 domain tests pass (27 new); 134 of 134 in `pnpm test`.
- Type check, lint and build finish without errors; `pnpm demo` exit 0.
- The demo prints:
  - Carolina Silva 100 (40/20/15/15/10), a high match, no warnings;
  - María González 92 (40/20/7/15/10), a high match, warnings `preferred-points-capped` and `salary-below-range`;
  - Juan Pérez 20 (0/10/0/0/10), with five warnings;
  - then the groups: Junior Juan, Semi-Senior María, Senior Carolina, Lead and Executive none.
- Broken on purpose:
  - no 40 cap: 3 tests failed;
  - `<` instead of `≤` at 120 %: 1 failed;
  - no availability tie-break: 1 failed;
  - restored: everything passes.
- Memory check 5 of 5; security check 7 of 7.

**Problems found and fixed**
- M3-57: fixed, the demo now starts here.
- M3-53: two of the three questions are decided; the spelling one stays for S06.
- M3-63 (open, needs your decision): the sample processes still store María 82 and Juan 10, and `model.md` still says so; the score now gives 92 and 20.

**What I learned**
- Writing the rules once (the breakdown) and adding them up elsewhere keeps the number and its explanation in step.
- An exact limit such as 120 % is safer in whole numbers (`× 100 ≤ × 120`) than with decimals.
- Explaining a score ("why") is as important as the score, because a person makes the decision.

**How to check it yourself**
- Run `pnpm demo` and compare María's line with the calculation above.
- Run `pnpm test:domain`: `pass 104`, `fail 0`.
- Open `src/utils/transformations.ts` and find each part: `scoreSkills`, `scoreExperience`, `scoreSeniority`, `scoreEnglish`, `scoreSalary`.

**Decisions or open questions**
- Recorded: decisions 13A–D.
- New for you:
  - Carolina scores 100 while missing React, and no warning says so: add a warning for any missing must-have skill (DATA-25), or keep the briefing's rule?
  - May I update the two stale sample scores and the `model.md` line (M3-63)?
- Still open: the spelling shown by `findTopSkills` (S06).
- Next: S06, reports and KPIs.

**Review fixes (S05b)**
- **A missing must-have skill now always shows.** Carolina still scores 100 (the briefing's rule), but her breakdown now carries `missing-required-skills` because she lacks React. A recruiter needs to see a missing requirement on its own: a client may treat React as non-negotiable, and a perfect score could hide it. The old meaning, "fewer than half the required skills", is now its own warning, `under-half-required-skills` (Juan gets both).
- **Stored scores match the rule.** María's process said 82 and Juan's said 10, the values from before your salary decision; the rule now gives 92 and 20. Stored data that disagrees with the rule misleads whoever reads it later, so both were updated. A new test compares every stored score with the calculation, so they can't drift apart again.
- **Decided for S06:** `findTopSkills` will show the most common spelling of a skill.
- **Result:** 108 of 108 domain tests and 138 of 138 in total pass. Removing the new warning made 5 tests fail, and putting 82 back made 1 fail. Memory check 5 of 5; security check 7 of 7.

**Commit:** `[M3-S05][E6][E15] feat(scoring): add explainable candidate score with warnings, ranking, grouping and demo`

**Commit hash:** `37acd6e` (recorded in S06)

## S06 — Reports and KPIs (2026-11-27)

**What was done**
- Wrote the 4 reports the briefing asks for: candidates by status, average expected salary, top skills and the vacancy fill rate.
- Wrote 6 more for both agents:
  - processes by stage;
  - average time to hire;
  - the SLA traffic light;
  - the Level 1 (L1) resolution rate;
  - the average resolution time;
  - the consultant override rate.
- Grew the demo: a recruitment report, then each client's own numbers.
- Wrote 26 tests, including one that proves one client's numbers never include another client's records.
- Recorded the saved-step codes (commit hashes) of S02–S05 in the verification guide and this log.

**How it works**
- **Top skills (`findTopSkills`):** each candidate counts a skill only once, even if they list it twice. Spellings are grouped without spaces or capital letters, so " react", "React" and "REACT" are the same skill. The name shown is the spelling used most often; on a tie, the first one found. The list is sorted by count, then alphabetically. Example: TypeScript, React, Node.js and PostgreSQL each appear for 2 of the 3 candidates, so the top 4 are those, in alphabetical order.
- **Fill rate, 25 %:** there are 4 selection processes and 1 of them reached "Hired"; 1 ÷ 4 × 100 = 25.
- **Time to hire, 42.33 days:** the hired process started on 1 August at 09:00 and ended on 12 September at 17:00. That is 42 days and 8 hours; 8 hours is a third of a day, so 42.33.
- **The SLA traffic light (`getSlaStatus`):** it counts the hours since the ticket was opened, up to "now" if it is still open, or up to when it was solved.
  - Under 20 h: "On time".
  - From 20 h to 24 h, still open: "At risk", so a supervisor can step in.
  - Over 24 h: "Breached".
  - Example: TK-2026-0003 was opened on 4 November at 14:00. At the report time, 5 November at 10:00, exactly 20 hours have passed, so it is "At risk". A solved ticket can no longer be at risk: TK-2026-0004 took 20 hours and is "On time".
- **The L1 rate:** of the tickets that are solved, how many the Level 1 agent solved alone. Open tickets are left out because nobody knows yet who will solve them; counting them would make the rate look better or worse than it is. CL-001's only solved ticket was L1, so 100 %; CL-002's was L2, so 0 %.
- **One client at a time:** every report gets one client's list, already filtered: tickets with `filterTicketsByClient`, processes and decisions through that client's vacancies. The two-client test adds a hired process and an overridden decision for CL-002. TechCorp's (CL-001) numbers stay exactly the same (25, 42.33, 33.33), while CL-002 gets its own (100, 10, 100). Mixed together, they would read 40 and 50, numbers that belong to nobody.
- **Why the SLA is imported:** `SLA_HOURS` reads the 24 from `packages/shared/company.ts`, the one place where Nexova's company facts live. If the promise ever changes to 12 h, it changes in one place, and the website, the backoffice and these reports all follow.

**Check your understanding**
1. *Why is TK-2026-0003 "At risk" and not "On time"?* It is still open and has been open for exactly 20 hours, the start of the at-risk window.
2. *Why are open tickets left out of the L1 rate?* They have no outcome yet; we can't say whether L1 or a human will solve them.
3. *A client asks for its fill rate. Which processes go into it?* Only the processes of that client's vacancies, never all processes.

**Result**
- 135 of 135 domain tests pass (26 new); 165 of 165 in `pnpm test`.
- Type check, lint and build finish without errors; `pnpm demo` exit 0.
- The demo prints:
  - **recruitment:** Active 3; average 4500 USD; top skills Node.js, PostgreSQL, React, TypeScript (2 each); fill rate 25 %; stages Screening 1, Interview 1, Final interview 1, Hired 1; time to hire 42.33 days;
  - **TechCorp Solutions:** override rate 33.33 %, L1 rate 100 %, 1.5 h, TK-0001 On time, TK-0002 Breached;
  - **Palmera Retail:** override rate 0 %, L1 rate 0 %, 20 h, TK-0003 At risk, TK-0004 On time.
- Broken on purpose:
  - counting a skill every time: 1 test failed;
  - `>=` at 24 h: 1 failed;
  - no resolved-only filter: 4 failed;
  - restored: everything passes.
- Memory check 5 of 5; security check 7 of 7.

**Problems found and fixed**
- M3-18, M3-21 and M3-33: fixed and tested (client isolation of the KPIs, the shared SLA, the two-client composition).
- M3-35: the import works; only the S08 page build is left.
- M3-53: the spelling rule is built.

**What I learned**
- A rate needs a clear "out of what": here, out of the solved tickets, not all tickets.
- Keeping each client's data apart is easiest when every report only ever receives one client's list.
- Fixed report times make time-based results repeatable.

**How to check it yourself**
- Run `pnpm demo` and read the two new blocks at the end.
- Run `pnpm test:domain`: `pass 135`, `fail 0`.
- In `src/tests/reports.test.ts`, read "one client's recruitment numbers never include another client's records".

**Decisions or open questions**
- Decision 14 (A–E: the L1 rate, the average resolution, the SLA traffic light, the override rate and the time to hire) waits for your approval of S06.
- Next: S07, validations.

**Commit:** `[M3-S06][E6][E15] feat(reports): add recruitment reports, support KPIs and SLA status`

**Commit hash:** `c804a5c` (recorded in S07)

## S07 — Validations (2026-11-28)

**What was done**
- Wrote the checks that make sure data follows Nexova's business rules before it is used:
  - candidates and vacancies (the briefing's rules) and the email format;
  - selection processes, client companies and support tickets.
- Added one deliberately broken sample candidate, and made the demo send it to "manual review" instead of scoring it.
- Added your new rule: an open ticket can't have a "solved at" date.
- Wrote 42 tests, and broke the code on purpose three times to prove they notice.
- Recorded your approval of decision 14 (the report rules).

**How it works**
- **Collect every error:** a check goes through all the rules and lists every broken one, instead of stopping at the first. Whoever fixes the record sees everything at once. Example: the test candidate gets both "expectedSalary must be greater than 0" and "email must be a valid email address". If it only reported the first, the consultant would fix the salary, try again, and only then learn about the email.
- **`isValidEmail`:**
  1. it rejects anything with a space;
  2. it needs exactly one "@";
  3. it needs some text before the "@";
  4. it needs a dot after the "@", with characters on both sides of the dot.
  - "maria.gonzalez@email.com" passes: one "@", "maria.gonzalez" before it, and "email.com" has a dot in the middle.
  - "a@b." fails: the only dot after the "@" is at the very end.
  - It is a basic check, as the briefing says, not a full address check.
- **Why `NaN` fails instead of crashing:** `NaN` means "not a number"; it appears when a CV parser can't read a value. Every comparison with it says "no", so "between 0 and 50" can't be confirmed, and the check simply reports "yearsOfExperience must be between 0 and 50". `Infinity` and an unreadable date are treated the same way. Nothing throws an error, so one bad record never stops the whole list.
- **The Open/Resolved date rule (15A):** a "Resolved" ticket must have a solved date, and an "Open" one must not.
  - The L1 rate (14A) picks tickets by their status.
  - The average solving time (14B) picks them by their date.
  - With the rule, both always look at the same tickets, so the two support numbers can't disagree.
- **Manual review instead of 0 points:** if invalid data were scored, the candidate would get a low score and drop to the bottom, which in practice is a silent rejection by a machine. Under the GDPR (Art. 22) and decision 10, a person must decide. So the demo leaves that candidate out of the ranking and lists it, with its errors, for the consultant to check and fix.

**Check your understanding**
1. *Why does a check return all errors and not only the first?* So the record can be fixed in one go, without trying again and again.
2. *Is "a@@b.c" a valid email here, and why?* No: it has two "@".
3. *A candidate has an expected salary of 0. Is it ranked with 0 points?* No. It fails validation and goes to manual review; it is never scored.

**Result**
- 179 of 179 domain tests pass (42 new); 209 of 209 in `pnpm test`.
- Type check, lint and build finish without errors; `pnpm demo` exit 0.
- The demo starts with "Validation: vacancy V-2024-0892 valid; 3 of 4 candidates valid".
- The ranking is still Carolina 100, María 92, Juan 20.
- Then "Manual review (not scored): Test Candidate (invalid data) (C-TEST-9001): expectedSalary must be greater than 0; email must be a valid email address".
- At the end, "Sample data validation: clients 2 of 2 · processes 4 of 4 · tickets 4 of 4 valid".
- Broken on purpose:
  - `>` instead of `>=` at 0: 2 tests failed;
  - two "@" accepted: 1 failed;
  - rule 15A removed: 2 failed;
  - restored: everything passes.
- Memory check 5 of 5; security check 7 of 7.

**Problems found and fixed**
- M3-65: an open ticket could carry a solved date; fixed with rule 15A.
- S06's commit hash is now recorded.

**What I learned**
- A good check lists every problem, so fixing is one round.
- Unreadable numbers (`NaN`) are safest treated as "rule not met", never as a crash.
- Bad data should reach a person, not get a silent low score.

**How to check it yourself**
- Run `pnpm demo` and find "Manual review (not scored)".
- Run `pnpm test:domain`: `pass 179`, `fail 0`.
- Open `src/utils/validations.ts`: each validator is a list of rules with their messages.

**Decisions or open questions**
- Recorded: decision 14 approved (2026-11-27, with the S06 commit); decision 15 (A–C).
- Nothing is open in `decisions.md`.
- Next: S08, the test page and the finished demo.

**Commit:** `[M3-S07][E7][E14] feat(validations): add business-rule validations and manual review in the demo`

**Commit hash:** `08c0590` (recorded in S08)

## S08 — Test page and finished demo (2026-11-28)

**What was done**
- Built a small internal web page where anyone at Nexova can try the domain functions by hand, with the Milestone 2 look (Tailwind, the brand colours and font). It has four sections: candidates, ranking, recruitment report, and support for one client at a time.
- Set up its build with tools already installed: TypeScript turns the code into browser files, and Tailwind makes the stylesheet. Only a separate copy of the page is served, on port 8081.
- Finished the demo: `pnpm demo` now uses every function in `src/utils/`.
- Wrote 6 file-reading tests and checked the page in a real browser (axe, keyboard, 320 px, console, requests).
- Took three screenshots for the README.

**How it works**
- **Why a browser can't run `.ts`:** browsers understand JavaScript, not TypeScript. `tsc -p tsconfig.page.json` removes the types and writes `.js` files into `dist-page/js/`.
  - Example: `function seniorityDistance(a: SeniorityLevel, b: SeniorityLevel): number` becomes `function seniorityDistance(a, b)`.
  - The imports must end in `.js` too, because the browser asks the server for exactly the file named in the import, and only `.js` files exist in the copy. The `rewriteRelativeImportExtensions` setting changes `./utils/levels.ts` into `./utils/levels.js`. Without it the build stops (deliberate mistake b).
- **Why the page is served from `dist-page/`:** a server that serves the whole project folder would also hand out `.git`, `.env` and the docs to anyone with the address (the Milestone 2 finding SEC-1). `pnpm build:page` puts only the page, its CSS, its scripts and the font into `dist-page/`, and only that folder is served.
- **Why `textContent` and not `innerHTML`:** `innerHTML` treats text as HTML, so a candidate whose name contained `<img src=x onerror=…>` could run code on the consultant's screen. `textContent` always shows text as plain text, whatever it contains. A test fails if `innerHTML` ever appears in `page.ts` (deliberate mistake a).
- **One control, from the form to the result:** in "Recruitment report", type 2 in "Number of top skills" and press "Update report".
  1. The page stops the normal form submit (`preventDefault`).
  2. It reads the number.
  3. It calls `findTopSkills(sampleCandidates, 2)`.
  4. It writes "Node.js (2), PostgreSQL (2)" into the results area. That area is marked `aria-live="polite"`, so a screen reader announces the new result.
- **What the browser check proves:**
  - **axe:** a tool that checks the page against many accessibility rules (labels, contrast, structure). It found 0 problems.
  - **Keyboard:** Tab alone reaches all 26 controls in order, each with a visible coral focus ring, so someone who can't use a mouse can use every part.
  - **320 px:** at the width of a small phone, nothing needs sideways scrolling.

**Check your understanding**
1. *Why must the compiled imports end in `.js`?* The browser asks for the exact file named in the import, and only `.js` files exist in `dist-page/js/`.
2. *Why not serve the repository folder directly on port 8081?* Private files such as `.git` or `.env` could then be downloaded; only the `dist-page/` copy is served.
3. *A candidate's name is `<b>Ana</b>`. What does the page show?* The text `<b>Ana</b>` exactly, not bold "Ana", because results use `textContent`.

**Result**
- 187 of 187 domain tests pass (6 new); 217 of 217 in `pnpm test`.
- Type check (now including the page), lint, build, `build:page` and `build:site` finish without errors; `styles.css` unchanged.
- `dist-page/` holds only `index.html`, `page.css`, the font and 9 `.js` files (including `js/packages/shared/company.js`).
- Browser check:
  - 0 console errors;
  - 11 requests, none failed, and the font loads;
  - axe 0 violations;
  - 26 controls reached by keyboard in order;
  - 0 px sideways scroll at 320 px.
- Broken on purpose:
  - `innerHTML` added: 1 test failed;
  - import rewrite removed: the build stopped with TS5096;
  - a function removed from the demo: 1 test failed;
  - restored: everything passes.
- Memory check 5 of 5; security check 7 of 7 (it covers the page from S09).

**Problems found and fixed**
- M3-66: the new test first failed on the word "innerHTML" in one of my comments; the comment was reworded and the test kept strict.
- M3-27, M3-29, M3-35, M3-57, M3-58: closed (page build, accessibility scope, the shared SLA in the browser, the finished demo, the browser types).
- M3-67 (your review): the salary label was too long and wrapped, so its box sat lower than the other two. The label is now "Expected salary (USD)", with the binary-search note as a small hint under the box. Every field now shares its row's "lines" with its neighbours (CSS subgrid), so if any label ever wraps, all the boxes in that row still start at the same height. Measured in the browser: equal in every row at three widths.

**What I learned**
- The browser and Node read the same TypeScript only after it is compiled, and the import names must match the files that exist.
- Serving a clean copy is the simplest way to never leak private files.
- Writing results as text, never as HTML, closes a whole family of attacks.

**How to check it yourself**
- Run `pnpm serve:page`. In Codespaces, open the **Ports** tab and click the globe next to **8081**; keep the port Private.
- Try one thing per section:
  - type "TypeScript" in "Required skills" and press "Apply filters";
  - tick "Show only high matches" and press "Rank candidates";
  - set "Number of top skills" to 2;
  - pick "Palmera Retail" and press "Show client".
- Look at `docs/milestone-3/screenshots/test-page-ranking.png`.

**Decisions or open questions**
- Recorded: decision 16 (A–E) and B4 marked met (S07).
- Nothing is open in `decisions.md`.
- Next: S09, the quality gates on the new code and the page.

**Commit:** `[M3-S08] feat(test-page): add Tailwind test page for the domain functions and finish the demo`

**Commit hash:** `061cbed` (recorded in S09)

## S09 — Quality gates and full re-check (2026-11-28)

**What was done**
- Widened the two automatic checks (the "gates") so they now also judge the new code in `src/` and the test page, not only the Milestone 2 website.
- Added a new check that catches the problem you found in S08: form boxes in the same row that don't start at the same height.
- Had the work reviewed three ways:
  - Claude Code's built-in code review;
  - its security review;
  - a separate reviewer agent that judged 16 evaluation points on its own.
- Fixed the four small findings, and listed the bigger ones for you.
- Added 16 tests that check purity and explicit types, and 4 more edge-case tests.
- Re-checked every row of the evaluation table.

**How it works**
- **What a gate is:** a script that runs before every pull request and answers only "pass" or "fail". It is useful only if it really fails when something is wrong, so we broke the code on purpose three times:
  - putting `innerHTML` in the page: the security gate failed on criterion 6;
  - deleting the page's security header (CSP): it failed on criterion 7;
  - rebuilding your misaligned salary field: the accessibility gate failed on criterion 9 and named the three fields.
  - After each mistake, the code was put back and both gates passed again.
- **How the alignment check decides two fields are in the same row:**
  1. For each box (input or dropdown) inside a form, it finds the box's "wrapper": the block that sits directly in the form's grid or flex layout, usually a label plus its box.
  2. Wrappers whose tops are at the same height (within 1 pixel) are one row.
  3. Inside a row, the boxes themselves must also start within 1 pixel of each other.
  - In your bug, the three wrappers started together, but the salary box was 27 pixels lower because its label took two lines. So the check failed.
- **Why the reviewer is a separate agent:** an agent that only gets the code, the briefing and the criteria, and never hears what we think, judges with fresh eyes. It can't simply agree with us. It found one real gap (B3) that our own tests had missed.
- **"Pure function", with an example:** a function that uses only what it receives and changes nothing outside itself. `getSlaStatus(ticket, now)` gets the time as a parameter instead of reading the clock, so the same ticket and time always give the same answer.
- **"Edge case", with an example:** an unusual input at the limits. `findCandidateByEmail(candidates, "")` with an empty email returns "nothing found" (`null`) instead of crashing or returning a random candidate.

**Check your understanding**
1. *Why did we break the code on purpose after changing the gates?* To prove each gate fails when the problem is there; a gate that never fails proves nothing.
2. *Two fields' wrappers start at the same height, but one box is 27 pixels lower. Does criterion 9 pass?* No: same row, boxes not level, so it fails.
3. *Why doesn't `getSlaStatus` call `new Date()` itself?* Then its answer would change every second, and tests could not give the same result every day; passing `now` keeps it pure.

**Result**
- 208 of 208 domain tests pass (21 new); 238 of 238 in `pnpm test`.
- Type check, lint and build finish without errors.
- Security gate: 8 PASS (the website and the test page). Accessibility gate: 95 PASS, 0 FAIL, on the 4 website pages and the test page.
- Reviews:
  - code review: 9 findings (4 fixed, 3 for you, 2 recorded);
  - security review: no findings;
  - independent reviewer: 15 of 16 PASS, with B3 needing changes.
- The evaluation table: every row now has a result; B3 is "Not met" until you decide on M3-78.

**Problems found and fixed**
- M3-28: the gates now cover `src/` and the test page.
- M3-67: now caught automatically (criterion 9).
- M3-68: the new check first printed the form's name as `<Node>`, because a field called `id` hides the form's own id; fixed.
- M3-69: the purity test confused a parameter named `process` with Node's global `process`; fixed.
- M3-72 to M3-75: four small fixes on the test page and the gate.

**What I learned**
- A check must be watched failing before it can be trusted.
- An independent reviewer finds what the author's own tests assume away (here: the score trusts that data was validated first).
- Small DOM details matter: a form field named `id` changes what `form.id` means.

**How to check it yourself**
- Run `bash .agents/skills/security-gate/check.sh 3`: every line PASS, then "security-gate passed".
- Run `bash .agents/skills/a11y-gate/check.sh 3`: it takes a few minutes; look for the `[9]` lines and "a11y-gate passed".
- Open `docs/milestone-3/security.md` and `accessibility.md`.

**Decisions or open questions (needs the developer)**
- M3-70: a skill listed as both required and preferred scores twice. Remove it from the preferred list when counting, or reject such vacancies?
- M3-76: `isValidEmail` accepts "ana@mail.com." and "ana@mail..com". Make decision 7 stricter, or keep the briefing's "very basic" check?
- M3-78 (B3): the score gives 20 experience points to an unreadable (NaN) experience, and counts a repeated required skill twice. Guard the score itself, or keep "validate first" as the rule?
- Next: S10, documentation and the devcontainer.

**Commit:** `[M3-S09][E8][E10][E11][E12][E16][E17][E18] chore(quality): extend the gates to the domain code and test page and re-check every criterion`

**Commit hash:** `de8366c` (recorded in S10)

## S10 — Documentation and devcontainer (2026-11-29)

**What was done**
- Finished the README, the project's front page:
  - the progress is now up to date;
  - the Milestone 3 description says what really exists;
  - there is a picture of the test page;
  - it has the two quality-check commands;
  - one false line about a file that doesn't exist was corrected.
- Added the remaining steps to the plan: S10b, a final audit, then your decision review, then S10c, the fixes plus a validation guide.
- Changed the Codespace setup (the devcontainer):
  - port 8081 opens with the name "Test page";
  - the accessibility tool is installed automatically.
- Recorded S09's saved-step code (`de8366c`).

**How it works**
- **The devcontainer:** a recipe for the computer the Codespace runs on: which Node and Python versions, which tools, which ports. Each rebuild creates a fresh computer from it, so everyone gets the same environment.
- **Forwarding a port:** a program inside the Codespace, such as the test page on port 8081, runs on a remote machine. Your browser can't see it until GitHub "forwards" the port, which creates a private link to it in the Ports tab. Listing 8081 in the devcontainer makes that link appear on its own, with the name "Test page".
- **Why exact versions are installed:** `post-create.sh` runs once after each rebuild. It installs `axe-playwright-python==0.1.8`, the exact version written in the gate's `requirements.txt`, so the accessibility gate gives the same results everywhere. Before this step, a fresh Codespace had Playwright but no axe. The accessibility gate would have stopped with "Python tools missing" until someone installed it by hand (M3-03, found in the first kickoff).
- **Why the README comes first:** it is the first page GitHub shows. An evaluator reads it to learn what the project is, what is done and how to run it. A wrong line, such as an old status or a file that doesn't exist, makes them doubt everything else, so every link and claim was checked against the real repository.

**Check your understanding**
1. *The test page runs on port 8081 in the Codespace. Why do we need port forwarding to see it?* The page runs on a remote machine; forwarding creates the link your browser uses to reach it.
2. *What would happen to the accessibility gate after a rebuild without the new setup line?* It would stop with "Python tools missing", because axe would not be installed.
3. *Why check every link in the README?* A broken link or a false claim on the first page makes the whole project look unreliable to an evaluator.

**Result**
- README: 53 relative links, none missing.
- Devcontainer: valid JSON, port 8081 "Test page", the setup script's syntax OK; the new install line run once: "Requirement already satisfied".
- Type check, tests (238), demo, lint and build pass; security gate 8 PASS; accessibility gate 95 PASS with criterion 9 still passing.
- No code, test, check or website file changed.

**Problems found and fixed**
- M3-03: the accessibility tool is now installed by the setup script.
- M3-56: the README is finished.
- M3-79: the README's template part claimed a `docker-compose.yml` file that doesn't exist yet; corrected.

**What I learned**
- A Codespace is rebuilt from a recipe, so anything installed by hand disappears unless the recipe installs it too.
- The first page of a project deserves the same checking as the code.

**How to check it yourself**
- After the commit, open the README on GitHub and scroll to "Screenshots": the test page is the last picture.
- Open `.devcontainer/devcontainer.json`: 8081 is in `forwardPorts`, with the label "Test page".
- After the next rebuild (not now), the Ports tab shows "Test page" when `pnpm serve:page` runs.

**Decisions or open questions**
- Still open for the decision review: M3-70, M3-76, M3-78 (B3).
- Next: S10b, the final audit (read-only, run twice); then the decision review with you; then S10c.

**Commit:** `[M3-S10] docs(milestone-3): finish the README and records, forward port 8081 and install axe in the devcontainer`

**Commit hash:** `9d53933` (recorded in S10c)

## Addendum (S10c) — "Check your understanding" for S00, S00d and S01

These three entries were written before the "Check your understanding" part was required (S02 onwards). The log is append-only, so the questions are added here instead of inside the old entries (decision 17D).

**S00 — Kickoff and pause**
1. *What is the domain model, and why was it drawn before writing code?* It is the map of the data: the 3 briefing entities, the 6 extensions and how they link. Agreeing on it first means the code, the tests and the documents all use the same names and fields.
2. *Why does `SelectionProcess` hold `candidateId` and `vacancyId` instead of the whole candidate and vacancy?* One candidate can be in many processes and one vacancy can have many candidates; storing the ids links them without copying their data.
3. *Why was the work paused before S01?* So the developer could review and approve the model and the plan before any rule or file changed.

**S00d — Environment and Next.js security patch**
1. *What is a security advisory?* A public notice that a version of a package has a known flaw; `pnpm audit` compares the installed versions with that list.
2. *What does `pnpm-lock.yaml` guarantee?* That every machine installs exactly the same versions and files, so "it works on my computer" means it works everywhere.
3. *Why were only `next` and `eslint-config-next` updated?* They were the packages with the advisories; changing anything else would add risk without fixing the problem.

**S01 — Setup: briefing, evaluation matrix, decisions and conventions**
1. *Why is `BRIEFING.md` never edited, even when it contains a slip such as "TrackFlow Tech Team"?* It is the official assignment and is graded as it is; slips are recorded in `decisions.md` (decision 11) instead.
2. *What is the evaluation matrix for?* It lists every point the instructor checks, with where and how it is proven, so each step knows what it must deliver and the evidence stays in one place.
3. *Why was the stricter memory check tested with a change that should fail (M3-31)?* A check is only trustworthy after it has been seen failing on a real problem; the old one said "PASS" even when the memory was not updated.

## S10c — Decision review fixes and validation guides (2026-11-29)

**What was done**
- Applied your four decisions from the review (decision 17):
  - the score now protects itself from bad data;
  - a vacancy may not list the same skill as both required and preferred;
  - the email check is stricter;
  - three small text fixes.
- Wrote 11 new tests and broke the code on purpose four times to prove they notice.
- Wrote two guides:
  - `how-to-validate.md`, a checklist of every evaluation point with its command and expected result;
  - `test-page-guide.md`, a click-by-click guide to the test page with four screenshots.
- Followed the test-page guide myself in a real browser; every step gave the expected result.
- Added "Check your understanding" questions for S00, S00d and S01 at the end of this log.

**How it works**
- **Why the score must not trust its input (defence in depth):** the demo and the page already check data before scoring (decision 15C). But the score function could one day be called by other code that forgets that check. Before this step, a CV parser that failed to read the years of experience (`NaN`, "not a number") gave the candidate the full 20 experience points. That's because every comparison with `NaN` answers "no", so "below the minimum?" and "above the maximum?" were both no, which looked like "inside the range". Now the score itself sees an unusable number and gives 0 points for that part, with the warning `invalid-experience-data` for the consultant. Two locks on the same door: if one is forgotten, the other still holds.
- **Why a repeated skill is a vacancy error, not a scoring rule:** a vacancy that lists "Docker" as required and " docker" as preferred was written wrongly. The score shouldn't silently fix the vacancy; the consultant should fix it with the client. So `validateVacancy` now reports `preferredSkills must not repeat a required skill`, and the score stays exactly as the briefing describes it.
- **The stricter email check, with two examples:**
  - "ana.gomez@mail.co.uk" passes: one "@"; "ana.gomez" doesn't start or end with a dot; and the domain splits into "mail", "co" and "uk", none of them empty.
  - "ana@mail..com" fails: it contains "..", so the domain would have an empty part between the two dots.
- **What each guide is for:**
  - `how-to-validate.md` is for an evaluator or the developer who wants to prove the milestone is complete. It starts with a 5-minute quick check (seven commands), then lists all 92 evaluation points with their command and the exact expected output.
  - `test-page-guide.md` is for someone who doesn't use the terminal. It says what to type and click on the test page and what must appear, with a picture of each section.

**Check your understanding**
1. *The data is already validated before scoring. Why also guard the score?* Defence in depth: if some future caller skips validation, the score still gives 0 for unusable numbers instead of full points.
2. *Is "ana@mail.com." a valid email now?* No: the last part of the domain after the final dot is empty.
3. *Which guide would you send to a non-technical colleague?* `test-page-guide.md`; it only needs the browser and the steps on the page.

**Result**
- 219 of 219 domain tests pass (11 new). `pnpm test`: 15 + 15 + 219.
- Type check, lint and build pass; security gate 8 PASS; accessibility gate 95 PASS.
- The demo shows exactly the same values as before (Carolina 100, María 92, Juan 20, and every report number).
- Broken on purpose:
  - no experience guard: 3 tests failed;
  - no skill de-duplication: 3 failed;
  - no rule 7: 1 failed;
  - ".." allowed: 1 failed;
  - restored: all pass.
- Browser walk-through of the test-page guide: 17 of 17 steps as expected.

**Problems found and fixed**
- M3-78 (the score trusted invalid data), M3-70 (a skill in both lists), M3-76 (loose emails), M3-52 (an old comment) and M2-15 (an old rule text): fixed.
- M3-80: the step's link-check command mistook external web links for missing files; the real links were all checked and exist.
- My first browser script had four mistakes of its own (a wrong button, a name comparison, too many Tabs, its own 404 checks counted as errors). The page was right each time; the script was fixed and run again.

**What I learned**
- "Validate first" is a good rule, but a function that protects itself is safer.
- A wrong record should be reported where it is created (the vacancy), not quietly corrected later (in the score).
- A guide is only trustworthy after someone has followed it step by step.

**How to check it yourself**
- Open `docs/milestone-3/how-to-validate.md` and run its 5-minute quick check (section 2).
- Open `docs/milestone-3/test-page-guide.md`, run `pnpm serve:page` and try two of its steps.

**Decisions or open questions**
- Decided: 17A (the score defends itself), 17B (rule 7), 17C (the stricter email) and 17D (the small items now; M3-60, M1-32, M1-33 and M1-34 planned for a later milestone).
- Nothing is open in `decisions.md`.
- Next: S11 (recap, report and pull request), then the second run of the final audit.

**Commit:** `[M3-S10c][E7][E14][E17] fix(scoring): guard the score against invalid data, tighten the email and vacancy checks, and add the validation guides`


**Commit hash:** `9452711` (recorded in S11)

## S11 — Recap, report and pull request (2026-11-29)

**What was done**
- Ran the final checks on the whole branch: both gates, a security review and a code review. The security review found nothing; the code review found 10 small points, logged as M3-81 to M3-89 for the developer to decide. No code was changed in this step.
- Wrote the milestone recap ([`recap.md`](./recap.md)) and the final report ([`report.md`](./report.md)).
- Closed the evaluation matrix: every criterion is met, except H6 (the developer submits the PR link on the 4Geeks platform).
- Drafted the pull request description (`test-results/review/pr-body.md`, not committed), with the screenshots of the test page.
- Added the test-page favicon idea to the backlog (FE-06).

**How it works**
- **A pull request (PR)** asks to bring the branch's commits into `main`. It shows the instructor every change, file by file, with the description on top. It stays open until the instructor validates it, because the instructor checks the milestone before it becomes part of the main project. If they ask for a fix, it goes on the same branch as a new step (`[M3-S13]`), and the PR updates itself. The coding agent never merges it; the developer does, only after approval.
- **The recap** is for learning. It is written for a classmate (or the developer later) and explains each step, decision and problem, and why. The `milestone-recap` check proves it covers every commit and every criterion.
- **The report** is for the instructor. It is short: the numbers, each group of criteria with its status and evidence, the decisions, how AI was used and what is still open.
- **The code-review findings** are recorded, not fixed. The step's prompt forbids changing `src/`, and each fix would change how a function behaves, so the developer decides first.

**Check your understanding**
- *Why does the PR stay open after it is created?* The instructor must validate the milestone first; only then does the developer merge it with a merge commit.
- *Who reads the recap and who reads the report?* The recap is for learning (a classmate or the developer). The report is for the instructor, who checks the criteria and evidence.
- *Why were the code-review findings not fixed here?* Fixing them changes `src/`, which this step does not touch, and each one changes a function's behaviour, so the developer decides.

**Result**

| Check | Result |
| --- | --- |
| `security-gate` | exit 0, 8 PASS |
| `a11y-gate` | exit 0, 95 PASS |
| `/security-review` | no findings |
| `/code-review` | 10 findings, logged (M3-81 to M3-89) |
| `milestone-recap` check | exit 0, 6 of 6 |
| `npx tsc --noEmit`, `pnpm lint`, `pnpm typecheck`, `pnpm build` | exit 0 |
| `pnpm test` | 249 tests pass (219 domain) |
| `pnpm demo` | the same values as before |

**Problems found and fixed**
- A small script error while adding the issues-log rows (nothing was written; fixed and rerun).
- The accessibility gate rewrote two screenshots again; they were restored.

**What I learned**
- A milestone ends with evidence for two readers: a recap to learn from and a report to grade.
- A review that finds problems late should record them with their options, not rush a fix into a documentation step.

**How to check it yourself**
- Run `bash .agents/skills/milestone-recap/check.sh 3` (6 PASS).
- Open [`report.md`](./report.md) and follow a few evidence links.
- Read the PR draft before approving: it is what the instructor will see first.

**Decisions or open questions**
- M3-81 to M3-88: accepted for a later milestone (decision 18, backlog CODE-06). The functions work on validated data today; the guards belong to the milestone that connects real data. M3-89 accepted (the history is never rewritten).
- Next: the commit prompt commits, pushes and opens the PR; then the final audit's Run 2; then the developer submits the PR link (H6). The merge (S12) happens only when the developer asks, after the instructor's approval.

**Commit:** `[M3-S11][E1][E2][E3][E4][E5][E6][E7][E8][E9][E10][E11][E12][E13][E14][E15][E16][E17][E18] docs(milestone-3): add the recap and the final report, and close the evaluation matrix`

**Commit hash:** `2fdabf5` (recorded in S13). It opened [PR #3](https://github.com/4GeeksAcademy/ai-engineering-company-project-monorepo-dochoadi-Nexova/pull/3).

## S13 — Final audit fixes (2026-11-29)

**What was done**
- The final audit's second run checked everything again after the PR was opened. The code, the tests, the test page and the PR passed; it found 3 small documentation problems.
- Fixed them: two rows of the quick check in the validation guide (M3-90, M3-91) and the memory bank, which still said S11 was waiting for approval (M3-92).
- Ran the quick check again exactly as written, in order: all 7 rows match.
- Added a backlog idea (OPS-05): the accessibility gate should not rewrite its screenshots on every run.

**How it works**
- **A guide must be tested by following it exactly.** Each row had been checked on its own, but nobody had run the rows one after another as a reader would. Row 6 changes two screenshots, and row 7 then fails because it sees those changes. Only following the guide step by step, in order, shows that kind of problem.
- **Expected output must be copied, not summarised.** Row 3 said "tests 15 (package)", which is true in total, but the terminal prints three lines with 6, 4 and 5. A reader comparing what they see with the guide would think something is wrong.
- **Why the audit caught what the steps missed.** Each step checks its own work. The audit comes afterwards, with fresh eyes and the whole picture: it saw that the memory bank could not know the S11 commit and the PR number while S11 was being written, because both only exist after the commit.

**Check your understanding**
- *Why did row 7 fail even though the memory bank was fine?* Row 6, the accessibility gate, rewrote two screenshots, and the memory check counts any change outside `memory-bank/` that comes without a memory-bank update; restoring the screenshots first fixes it.
- *Why can't a step record its own commit hash?* The hash is calculated from the commit's content, so it only exists after the commit; the next step records it.
- *Why was the gate not changed to stop rewriting the screenshots?* The gates are protected checks; changing one needs explicit permission, so the idea went to the backlog (OPS-05) and the guide got a required restore step instead.

**What I learned**
- Test instructions the way their reader will use them: in order, from the start, comparing every line.
- A final audit after the PR is worth it: it checks what only exists at the end (the commit, the PR, the whole history together).

**Commit:** `[M3-S13] docs(milestone-3): fix the quick check in the validation guide and record S11 and PR #3`
