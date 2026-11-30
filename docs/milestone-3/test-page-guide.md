# Milestone 3 — Test page guide

A step-by-step guide to check Milestone 3 through its test page, for someone who is not technical. You type or choose something, press a button, and compare what you see with the "Expected" line. Every expected result below was seen in a real browser on 2026-11-29 (step S10c). The full list of checks, with commands, is in [`how-to-validate.md`](./how-to-validate.md).

The page uses only the synthetic sample data: 3 candidates from the briefing, 1 test candidate with invalid data, 2 fictional client companies and their tickets.

## 1. Start the page

1. In the Codespace terminal, type `pnpm serve:page` and press Enter. Wait until it says it is available on port 8081.
2. Open the **Ports** tab (next to the Terminal tab).
3. Find **8081 "Test page"** and click the globe icon next to it. The page "Nexova domain functions — test page" opens in a new browser tab.
4. Leave the port **Private** (do not change its visibility).

Each section has a form and a button; the results appear right below it. When the page opens, every section already shows the results for its default values.

## 2. Candidates

![The Candidates section filtered by TypeScript and Node.js: 2 of 4 candidates, María González and Carolina Silva, then the search results for id, email and salary 4200](./screenshots/guide-candidates.png)

1. In **Required skills**, type `TypeScript, Node.js` and press **Apply filters**.
   - Expected: **"2 of 4 candidates"**: María González and Carolina Silva.
2. Clear **Required skills**, choose **Sort by: Expected salary** and **Order: Descending**, and press **Apply filters**.
   - Expected, in this order: Carolina Silva (6500 USD), María González (4200 USD), Juan Pérez (2800 USD), Test Candidate (invalid data) (0 USD).
3. Look at the card of **Test Candidate (invalid data)**.
   - Expected: **"Validation: Invalid: expectedSalary must be greater than 0; email must be a valid email address"**.
4. In **Search**, keep the values already there (`C-2024-0453`, `JUAN.PEREZ@email.com`, `4200`) and press **Search**.
   - Expected: by id **Carolina Silva (C-2024-0453)**; by email **Juan Pérez (juan.perez@email.com)** (capital letters do not matter); salary **"Index 1: María González"** in the sorted salaries [2800, 4200, 6500].
5. Change **Expected salary (USD)** to `5000` and press **Search**.
   - Expected: **"Index -1 (not found)"**: no candidate asks for exactly 5000.

## 3. Ranking

![The Ranking section: Carolina Silva 100 and María González 92 with High match badges, Juan Pérez 20 with six warnings, and the manual-review list with the test candidate's two errors](./screenshots/guide-ranking.png)

1. Press **Rank candidates**.
   - Expected:
     - **1. Carolina Silva: 100/100** with a **High match** badge, warning `missing-required-skills` (she has no React);
     - **2. María González: 92/100** with a **High match** badge;
     - **3. Juan Pérez: 20/100**, with no badge and six warnings.
   - Below them, **"Manual review (not scored)"**: Test Candidate (invalid data) with its two errors. It is never scored or ranked: a person checks it.
2. Tick **Show only high matches (score 90 or more)** and press **Rank candidates**.
   - Expected: only Carolina Silva and María González.

## 4. Recruitment report

![The Recruitment report section with 4 top skills: Active 3, average expected salary 4500 USD, top skills, fill rate 25 %, processes by stage and average time to hire 42.33 days](./screenshots/guide-report.png)

1. Keep **Number of top skills** at `4` and press **Update report**.
   - Expected:
     - **Candidates by status:** Active 3 · In process 0 · Hired 0 · Inactive 0
     - **Average expected salary:** 4500 USD
     - **Top 4 skills:** Node.js (2), PostgreSQL (2), React (2), TypeScript (2)
     - **Fill rate:** 25 %
     - **Processes by stage:** Screening 1 · Interview 1 · Technical test 0 · Final interview 1 · Offer 0 · Rejected 0 · Hired 1
     - **Average time to hire:** 42.33 days
2. Change **Number of top skills** to `2` and press **Update report**.
   - Expected: **Top 2 skills: Node.js (2), PostgreSQL (2)**.

## 5. Support, one client at a time

![The Support section for TechCorp Solutions at 5 November 2026, 10:00 UTC: override rate 33.33 %, L1 rate 100 %, average resolution 1.5 h, two tickets with their SLA status and one knowledge-base article](./screenshots/guide-support.png)

1. Choose **Client: TechCorp Solutions (CL-001, Valencia)**, keep **Report time (UTC)** at 11/05/2026 10:00 AM and **Knowledge-base keyword** `password`, and press **Show client**.
   - Expected:
     - **Ranking override rate:** 33.33 % of 3 decisions
     - **L1 resolution rate:** 100 % (target 40 % or more)
     - **Average resolution:** 1.5 h (target under 24 h)
     - **TK-2026-0001** · Resolved · L1 · Chat: **SLA On time**
     - **TK-2026-0002** · Open · L2 · Email: **SLA Breached**
     - **Knowledge base:** KB-2026-0001: Resetting a password
2. Choose **Client: Palmera Retail (CL-002, Miami)** and press **Show client**.
   - Expected:
     - **Ranking override rate:** 0 % of 0 decisions
     - **L1 resolution rate:** 0 %
     - **Average resolution:** 20 h
     - **TK-2026-0003** · Open · L1 · Widget: **SLA At risk** (open for exactly 20 hours)
     - **TK-2026-0004** · Resolved · L2 · Phone: **SLA On time**
     - **Knowledge base:** "No article found for this client."
     - No TechCorp ticket appears: one client never sees another client's data.

## 6. Quick checks anyone can do

1. **Keyboard:** click once on the page title, then press **Tab** again and again. Every link, field and button gets a visible orange-coral ring, in order from top to bottom. The report-time field takes a few extra Tabs (one per part of the date); that is normal.
2. **Phone width:** make the browser window as narrow as it goes, or use the browser's phone view. Everything stacks in one column and nothing is cut off or needs sideways scrolling.
3. **Private files stay private:** in the address bar, replace the end of the address with `/BRIEFING.md`, then with `/.env`. Each shows an empty page, because the server answers "404 Not Found": only the page's own files are served, never the project.

## 7. If something looks wrong

1. In the terminal, stop the server with **Ctrl+C**.
2. Run `pnpm demo` and compare its numbers with the page; they come from the same functions and must match.
3. Look for the problem in [`issues-log-m3.md`](./issues-log-m3.md). If it is not there, write down the step, what you expected and what you saw, and tell the developer (it becomes the next issue ID).
