# Milestone 3 — Accessibility (WCAG 2.2 AA gate)

Results of the `a11y-gate` skill (`.agents/skills/a11y-gate/`) for Milestone 3. Rule: [`.agents/rules/accessibility.md`](../../.agents/rules/accessibility.md) (since S08 it covers the test page `src/index.html` and `src/page.ts`; the page is English-only, so rule 2, the language switcher, does not apply). Findings are recorded in the [issues log](./issues-log-m3.md) by ID.

## S08 — The test page (manual browser check)

Before the gate covered it, the page was checked with a throwaway Playwright script (S08 verification): axe 0 violations, the keyboard reaches all 26 controls in order with a 3 px focus ring, no horizontal scroll at 320 px, no console errors. The developer's review then found the misaligned salary field (M3-67), fixed with a subgrid layout and re-measured at 1280, 1024 and 768 px.

## S09 — The gate extended to the test page (2026-11-28)

### What the gate checks now

Authorised by the S09 prompt (protected checks, `AGENTS.md`): coverage was only added; the Milestone 2 pages run exactly as before.

- **Pages:** the 4 site pages (`dist/`) as before, **plus** the test page: `pnpm build:page`, `dist-page/` served on `127.0.0.1:8099`, checked with `--label test-page`, forced-colors screenshot in `docs/milestone-3/a11y/test-page/` (never over the site's files).
- **Criteria 1–8:** unchanged. One refinement to criterion 5: a native `date`, `time`, `datetime-local`, `month` or `week` input takes one Tab per part in Chromium, so extra Tabs on the same such input are not counted as new stops (the test page's report time is a `datetime-local`; the site pages have no such input, so nothing changes for them).
- **New criterion 9 (M3-67 follow-up):** form fields in the same row start at the same height at 1280 px. Inside each `form`, each visible `input`, `select` or `textarea` (not checkboxes, radios or buttons) has a field wrapper: its closest ancestor that is a direct child of a grid or flex container. Wrappers within 1 px of the same `top` form one row, and their controls must start within 1 px of each other.
- **`check.sh` fix (M3-75):** when no site page exists yet, the test page is still checked (the early exit came first before).

### `a11y-gate` output (1280 px, 320 px, reduced motion, forced colors and the new criterion; the 375 and 768 px lines of criteria 1–5 also PASS)

```text
$ bash .agents/skills/a11y-gate/check.sh 3
a11y-gate — Milestone 3
PASS [1] index.html @1280px: axe: 0 serious or critical violations
PASS [2] index.html @1280px: lang set and correct, exactly one h1, no skipped heading levels
PASS [3] index.html @1280px: every img has a non-empty alt, or alt="" with aria-hidden (3 images)
PASS [4] index.html @1280px: every form control has an associated label (0 controls)
PASS [5] index.html @1280px: Tab reaches every interactive element in DOM order with a visible focus style (20 elements)
PASS [9] index.html @1280px: form fields in the same row start at the same height (0 rows of 2+ fields)
PASS [6] index.html @320px: reflow: no horizontal scroll at 320px
PASS [7] index.html reduced-motion: prefers-reduced-motion: reduce leaves no running CSS animations
PASS [8] index.html forced-colors: forced-colors screenshot saved for manual review — docs/milestone-3/a11y/index-forced-colors.png
PASS [1] application.html @1280px: axe: 0 serious or critical violations
PASS [2] application.html @1280px: lang set and correct, exactly one h1, no skipped heading levels
PASS [3] application.html @1280px: every img has a non-empty alt, or alt="" with aria-hidden (1 images)
PASS [4] application.html @1280px: every form control has an associated label (14 controls)
PASS [5] application.html @1280px: Tab reaches every interactive element in DOM order with a visible focus style (28 elements)
PASS [9] application.html @1280px: form fields in the same row start at the same height (2 rows of 2+ fields)
PASS [6] application.html @320px: reflow: no horizontal scroll at 320px
PASS [7] application.html reduced-motion: prefers-reduced-motion: reduce leaves no running CSS animations
PASS [8] application.html forced-colors: forced-colors screenshot saved for manual review — docs/milestone-3/a11y/application-forced-colors.png
PASS [1] es/index.html @1280px: axe: 0 serious or critical violations
PASS [2] es/index.html @1280px: lang set and correct, exactly one h1, no skipped heading levels
PASS [3] es/index.html @1280px: every img has a non-empty alt, or alt="" with aria-hidden (3 images)
PASS [4] es/index.html @1280px: every form control has an associated label (0 controls)
PASS [5] es/index.html @1280px: Tab reaches every interactive element in DOM order with a visible focus style (20 elements)
PASS [9] es/index.html @1280px: form fields in the same row start at the same height (0 rows of 2+ fields)
PASS [6] es/index.html @320px: reflow: no horizontal scroll at 320px
PASS [7] es/index.html reduced-motion: prefers-reduced-motion: reduce leaves no running CSS animations
PASS [8] es/index.html forced-colors: forced-colors screenshot saved for manual review — docs/milestone-3/a11y/es-index-forced-colors.png
PASS [1] es/application.html @1280px: axe: 0 serious or critical violations
PASS [2] es/application.html @1280px: lang set and correct, exactly one h1, no skipped heading levels
PASS [3] es/application.html @1280px: every img has a non-empty alt, or alt="" with aria-hidden (1 images)
PASS [4] es/application.html @1280px: every form control has an associated label (14 controls)
PASS [5] es/application.html @1280px: Tab reaches every interactive element in DOM order with a visible focus style (28 elements)
PASS [9] es/application.html @1280px: form fields in the same row start at the same height (2 rows of 2+ fields)
PASS [6] es/application.html @320px: reflow: no horizontal scroll at 320px
PASS [7] es/application.html reduced-motion: prefers-reduced-motion: reduce leaves no running CSS animations
PASS [8] es/application.html forced-colors: forced-colors screenshot saved for manual review — docs/milestone-3/a11y/es-application-forced-colors.png
PASS [1] test-page/index.html @1280px: axe: 0 serious or critical violations
PASS [2] test-page/index.html @1280px: lang set and correct, exactly one h1, no skipped heading levels
PASS [3] test-page/index.html @1280px: every img has a non-empty alt, or alt="" with aria-hidden (0 images)
PASS [4] test-page/index.html @1280px: every form control has an associated label (16 controls)
PASS [5] test-page/index.html @1280px: Tab reaches every interactive element in DOM order with a visible focus style (26 elements)
PASS [9] test-page/index.html @1280px: form fields in the same row start at the same height (4 rows of 2+ fields)
PASS [6] test-page/index.html @320px: reflow: no horizontal scroll at 320px
PASS [7] test-page/index.html reduced-motion: prefers-reduced-motion: reduce leaves no running CSS animations
PASS [8] test-page/index.html forced-colors: forced-colors screenshot saved for manual review — docs/milestone-3/a11y/test-page/index-forced-colors.png
a11y-gate passed (no FAIL)
```

Totals: 95 PASS (19 per page: criteria 1–5 at 375, 768 and 1280 px, plus 6, 7, 8 and 9), 0 FAIL, 0 SKIP, exit 0. Criterion 9 found 2 rows on each form page of the site and 4 rows on the test page.

### Deliberate mistake (the gate must fail)

| Mistake | Result |
| --- | --- |
| The M3-67 bug rebuilt: the search fields back in plain `<div>`s and the long label "Expected salary (USD, binary search)" | `FAIL [9] test-page/index.html @1280px: form fields in the same row start at the same height (4 rows of 2+ fields) — search-form: search-id -1809.4, search-email -1809.4, search-salary -1782.2`, exit 1 (the salary input 27 px lower) |
| Restored | 95 PASS, exit 0 |

The first run of this mistake printed the form's name as `<Node>` (M3-68: a field named `id` shadows `form.id`); fixed with `getAttribute('id')`.

### Forced-colors review (manual)

`docs/milestone-3/a11y/test-page/index-forced-colors.png`: borders, field outlines, buttons, checkboxes and links stay visible; the "High match" badge loses its fill but keeps its text, so no information depends on colour. The site's forced-colors screenshots were regenerated for Milestone 3 in `docs/milestone-3/a11y/` (the site itself did not change in this milestone).

### Findings

None open for accessibility. M3-67 (fixed in S08) now has an automatic check (criterion 9).

## Final run (S11) — before the pull request (2026-11-29)

Run on `feature/domain-models` at `9452711` (S10c), before any S11 change (S11 changes only documents). The test-page part of the output:

```text
PASS [1] test-page/index.html @375px: axe: 0 serious or critical violations
PASS [2] test-page/index.html @375px: lang set and correct, exactly one h1, no skipped heading levels
PASS [3] test-page/index.html @375px: every img has a non-empty alt, or alt="" with aria-hidden (0 images)
PASS [4] test-page/index.html @375px: every form control has an associated label (16 controls)
PASS [5] test-page/index.html @375px: Tab reaches every interactive element in DOM order with a visible focus style (26 elements)
PASS [1] test-page/index.html @768px: axe: 0 serious or critical violations
PASS [2] test-page/index.html @768px: lang set and correct, exactly one h1, no skipped heading levels
PASS [3] test-page/index.html @768px: every img has a non-empty alt, or alt="" with aria-hidden (0 images)
PASS [4] test-page/index.html @768px: every form control has an associated label (16 controls)
PASS [5] test-page/index.html @768px: Tab reaches every interactive element in DOM order with a visible focus style (26 elements)
PASS [1] test-page/index.html @1280px: axe: 0 serious or critical violations
PASS [2] test-page/index.html @1280px: lang set and correct, exactly one h1, no skipped heading levels
PASS [3] test-page/index.html @1280px: every img has a non-empty alt, or alt="" with aria-hidden (0 images)
PASS [4] test-page/index.html @1280px: every form control has an associated label (16 controls)
PASS [5] test-page/index.html @1280px: Tab reaches every interactive element in DOM order with a visible focus style (26 elements)
PASS [9] test-page/index.html @1280px: form fields in the same row start at the same height (4 rows of 2+ fields)
PASS [6] test-page/index.html @320px: reflow: no horizontal scroll at 320px
PASS [7] test-page/index.html reduced-motion: prefers-reduced-motion: reduce leaves no running CSS animations
PASS [8] test-page/index.html forced-colors: forced-colors screenshot saved for manual review — docs/milestone-3/a11y/test-page/index-forced-colors.png
a11y-gate passed (no FAIL)
```

Totals: 95 PASS (19 per page for the 4 site pages and the test page), 0 FAIL, 0 SKIP, exit code 0. Criterion 9 found 2 rows on each form page of the site (`application.html`, `es/application.html`), 0 on the two landing pages and 4 on the test page.

The gate rewrites the site's forced-colors screenshots on every run (`docs/milestone-3/a11y/index-forced-colors.png` and `es-index-forced-colors.png` changed by a few bytes); they were restored with `git restore docs/milestone-3/a11y/`, so the committed screenshots are the reviewed ones.

### Findings

None open for accessibility. The `/code-review` nit M3-87 (an empty salary field searches for 0) is about the page's behaviour, not its accessibility: the field keeps its label and hint.
