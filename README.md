# Nexova Solutions — AI engineering monorepo

Nexova Solutions is a human resources consulting and talent acquisition firm headquartered in Valencia (Spain), with an expansion office in Miami (Florida). It sells executive and mid-management headhunting, customer support team outsourcing for technology companies, and corporate training in soft skills and leadership.

This is an academic project for the 4Geeks Academy AI Engineering programme: Nexova is a fictional company and the repository holds no real data.

## What we are automating

Two flagship AI agents, chosen in [`Company-choice.md`](./Company-choice.md):

- **L1 HelpDesk Support Agent** (Customer Support): incidents take 48 h on average against a committed 24 h SLA; the target is to resolve at least 40 % of tickets at Level 1, without human intervention, with each client's data strictly isolated.
- **CV–Vacancy Matching Agent** (Talent Selection): 40 consultants read 30–80 CVs by hand per search; the target is an explainable candidate ranking (measured by top-5 recall and the consultant override rate), where the consultant always makes the final decision.

**Milestone 3** builds the data layer both agents will use: typed TypeScript models and pure functions in [`src/`](./src/) for candidate scoring, vacancy matching, search, reports and validations, plus the support tickets, knowledge base and SLA data ([domain model](./docs/milestone-3/model.md)).

## Progress

- **Milestone 1 — Monorepo AI Setup:** merged (PR #1); criteria E1–E9 met.
- **Milestone 2 — Your Company's Public Website:** merged (PR #2); criteria E1–E30 met.
- **Milestone 3 — Building Scripts to Automate Tasks:** on `feature/domain-models`: S00–S13, PR #3 open, waiting for the instructor ([report](./docs/milestone-3/report.md), [recap](./docs/milestone-3/recap.md)).

Details per milestone: the [Milestone log](./docs/README.md#milestone-log).

## Screenshots

![Nexova corporate landing page in the Next.js website at desktop width: hero with the CV cascade and the main call to action](./docs/milestone-1/screenshots/website-desktop.png)

_Milestone 1: the corporate website (`uis/website`, Next.js)._

![Nexova backoffice operations overview at desktop width: SLA and headcount tiles, work by type and the department cards](./docs/milestone-1/screenshots/backoffice-desktop.png)

_Milestone 1: the internal backoffice (`uis/backoffice`, Next.js)._

![Nexova public landing page in English at 1280 pixels wide: header, hero and services](./docs/milestone-2/screenshots/landing-en-1280.png)

_Milestone 2: the public landing page (plain HTML and Tailwind CSS)._

![Talent pool application form in English after an empty submission: error summary and a specific message under each required field](./docs/milestone-2/screenshots/form-en-errors.png)

_Milestone 2: the talent pool form with its real-time validation errors._

![Class diagram of the Milestone 3 domain model: Candidate, Vacancy and SelectionProcess from the briefing, and the six extensions for both agents](./docs/milestone-3/model.png)

_Milestone 3: the data model (3 briefing entities, 6 extensions)._

![Nexova domain functions test page at 1280 pixels wide: candidate filters and search, the ranking with High match badges and manual review, the recruitment report and one client's support numbers](./docs/milestone-3/screenshots/test-page-desktop.png)

_Milestone 3: the internal test page (port 8081) running the domain functions on the sample data._

## Current status

This repository is the Nexova Solutions monorepo, built on the 4Geeks template (guide at the end). Milestone 1 ("Monorepo AI Setup", PR #1) and Milestone 2 ("Your Company's Public Website", PR #2) are merged into `main`. Milestone 3 ("Building Scripts to Automate Tasks") is on the branch `feature/domain-models`, with its pull request open and waiting for the instructor.

**Current milestone briefing:** [`BRIEFING.md`](./BRIEFING.md) (Milestone 3, "Building Scripts to Automate Tasks": the official 4Geeks file, unmodified). Earlier briefing: [Milestone 2](./docs/milestone-2/BRIEFING.md).

**What exists:**

| Part | Where | What it is |
| --- | --- | --- |
| Corporate website | [`uis/website/`](./uis/website/README.md) | Public landing page, Next.js 16, port **3000**. |
| Backoffice | [`uis/backoffice/`](./uis/backoffice/README.md) | Internal operations overview, Next.js 16, port **3001**, no authentication yet. |
| Public website (Milestone 2) | repo root (`index.html`, `application.html`, `es/`) | The official public site of the brief: landing page and talent pool form, EN + ES, port **8080** (see "Public website" below). |
| Domain utilities (Milestone 3, in progress) | root `src/` (from S02) | TypeScript models and pure functions for candidate scoring, vacancy matching and support KPIs ([model](./docs/milestone-3/model.md)). It now has the domain models and sample data, search, filters and sorts, the explained match score and ranking, recruitment reports and support KPIs (SLA status, L1 rate), business-rule validations with manual review, and an internal Tailwind test page (`pnpm serve:page`, port 8081), all with tests. Since S09, both quality gates also cover the domain code and the test page. |
| Shared package | [`packages/shared/`](./packages/shared/README.md) | `@repo/shared-types`: Nexova company data, types and the brand tokens (`styles/tokens.css`), defined once and imported by both UIs. |
| Coding-agent configuration | [`AGENTS.md`](./AGENTS.md), [`.agents/`](./.agents/skills/README.md), [`memory-bank/`](./memory-bank/) | Operating protocol, rules with explicit scope, skills, and the persistent project memory. `CLAUDE.md` loads `AGENTS.md` for Claude Code. |

The company context is in [`CONTEXT.md`](./CONTEXT.md). Agents, the API, data pipelines and workflows come in later milestones; their folders keep the template guidance below.

**How to run it** (Node 24, pnpm via Corepack; the devcontainer sets both up):

```bash
pnpm install          # install the workspace
pnpm dev              # website (3000) and backoffice (3001) in parallel
pnpm dev:website      # website only, http://localhost:3000
pnpm dev:backoffice   # backoffice only, http://localhost:3001
pnpm test             # unit tests (node:test) of every package, the site tests and the domain tests
npx tsc --noEmit      # Milestone 3: type-check src/ (same as pnpm typecheck:domain)
pnpm test:domain      # Milestone 3: the domain tests in src/tests/
pnpm demo             # Milestone 3: validate, then print the ranking, manual review, reports and each client's support KPIs
pnpm serve:page       # Milestone 3: build the test page into dist-page/ and serve it on port 8081
bash .agents/skills/security-gate/check.sh 3   # security gate: secrets, audit, safe servers (site and test page), unsafe APIs, CSP
bash .agents/skills/a11y-gate/check.sh 3       # accessibility gate (WCAG 2.2 AA): the 4 site pages and the test page, 9 criteria
```

`pnpm lint`, `pnpm typecheck` and `pnpm build` run the other checks across the workspace.

**Milestone 3 test page:** run `pnpm serve:page`, then open port **8081** (in Codespaces: the **Ports** tab, globe icon next to 8081, which the devcontainer forwards with the label "Test page"; keep the port **Private**). It is an internal English-only page that runs the domain functions on the sample data. Only the git-ignored `dist-page/` copy is served, never the repository root.

To check Milestone 3: the step-by-step [test-page guide](./docs/milestone-3/test-page-guide.md) and the full [how-to-validate guide](./docs/milestone-3/how-to-validate.md) (a 5-minute quick check, then every criterion with its command and expected result).

**Milestone documentation:** [`docs/milestone-1/`](./docs/milestone-1/README.md), [`docs/milestone-2/`](./docs/milestone-2/README.md) and [`docs/milestone-3/`](./docs/milestone-3/README.md), summarised in the [Milestone log](./docs/README.md#milestone-log). Each has its evaluation matrix, verification guide, learning log and issues log.

**Improvement backlog:** [`docs/improvements.md`](./docs/improvements.md), ideas to compare and apply in the final milestone.

## Public website

Milestone 2 ("Your Company's Public Website") builds Nexova's public website from [`docs/milestone-2/BRIEFING.md`](./docs/milestone-2/BRIEFING.md): plain HTML, compiled Tailwind CSS 4.3.3 and vanilla JavaScript at the repository root (the brief requires them there), bilingual, WCAG 2.2 AA, with the Milestone 1 look and motion.

| Page | What it is |
| --- | --- |
| `index.html` | Landing page (English, the base language): hero with the CV cascade, services, process, why Nexova, offices, contact. |
| `application.html` | Talent pool application form: the 11 briefing fields, validated in real time by `validation.js`; the submission is simulated (nothing is sent). |
| `es/index.html`, `es/application.html` | The same two pages in Spanish. |

Supporting files: `tailwind.css` (source) → `styles.css` (compiled), `motion.js` (animations), `validation.js` (form rules and messages), `assets/` (logo, favicon, photos, self-hosted font), `robots.txt`, `sitemap.xml`, `tests/site/`.

**Run it locally** (from the repository root, after `pnpm install`):

```bash
pnpm build:site && npx http-server@14.1.1 dist -p 8080 -a 0.0.0.0 -d false -c-1
```

Then open <http://localhost:8080/> (Spanish: <http://localhost:8080/es/>). `pnpm serve:site` runs the same command.

What each part does:

- **`pnpm build:site`** compiles `tailwind.css` into the minified `styles.css` (Tailwind CLI) and then runs `scripts/build-site.mjs`, which copies **only** the public files (`index.html`, `application.html`, `validation.js`, `motion.js`, `styles.css`, `assets/`, `es/`, `robots.txt`, `sitemap.xml`) into `dist/` (git-ignored).
- **`http-server … dist`** serves that clean copy, never the repository root. That way `.git`, `.env`, `.mcp.json` and the docs can never be downloaded from the site: a CISO requirement (finding SEC-1 in [`docs/milestone-2/security.md`](./docs/milestone-2/security.md)).
- **`-p 8080`**: port 8080, because 3000 belongs to the Next.js website (`uis/website`) and 3001 to the backoffice.
- **`-a 0.0.0.0`**: listen on every network interface, so Codespaces can forward the port.
- **`-d false`**: no directory listings.
- **`-c-1`**: no browser caching, so a reload always shows the latest pages and scripts. (A one-hour cache once kept old HTML pointing to old files.) The copies in `dist/` also ask for `styles.css`, `validation.js` and `motion.js` with a `?v=<hash>` version tag.

**Rebuild the CSS** after changing classes in a page: run `pnpm build:site` again, or keep `pnpm watch:site` running while you work (it rebuilds `styles.css` on every save, unminified). Run `pnpm build:site` before committing, so the committed `styles.css` is minified. Styles are Tailwind utility classes on the markup, with the Nexova brand tokens from `packages/shared/styles/tokens.css` exposed as `brand-*` names (e.g. `bg-brand-green`).

**Open it in GitHub Codespaces:** start the command in the Codespace terminal, open the **Ports** tab, and click the globe icon next to port **8080** (the devcontainer forwards it with the label "Public site"). To share it, right-click the port → **Port Visibility** → **Public**. PageSpeed Insights cannot test a Codespace (it only reaches GitHub's development-port warning page), so measure the public URL with Lighthouse; set the port back to Private afterwards.

**Run the tests:**

```bash
pnpm test        # package tests (shared, website, backoffice), the site tests and the Milestone 3 domain tests
pnpm test:site   # only the site tests: tests/site/validation.test.cjs (every validation rule and message)
```

**Run the quality gates** (both must exit 0 before every pull request):

```bash
bash .agents/skills/security-gate/check.sh 2   # secrets, IPs, dependency audit, safe server, unsafe APIs, CSP
bash .agents/skills/a11y-gate/check.sh 2       # WCAG 2.2 AA: axe, structure, labels, keyboard, reflow, reduced motion
```

**Documentation:** [`docs/milestone-2/`](./docs/milestone-2/README.md): the [evaluation matrix](./docs/milestone-2/evaluation.md), the [verification guide](./docs/milestone-2/verification.md) (with the manual checklists and a five-command re-check), [content decisions](./docs/milestone-2/content-decisions.md), [security](./docs/milestone-2/security.md), [accessibility](./docs/milestone-2/accessibility.md), [performance](./docs/milestone-2/performance.md) and the [learning log](./docs/milestone-2/learning-log.md).

---

## Repository guide (from the 4Geeks template)

The original template's guide to the folders, kept for orientation.

### How to think about this monorepo

You are building **one company** across many milestones and projects. Each top-level folder has a **single responsibility** — like a real engineering team repo.

| Layer               | Folders                           | What lives here                                                  |
| ------------------- | --------------------------------- | ---------------------------------------------------------------- |
| **Company context** | `CONTEXT.md`                      | Domain facts, field names, constraints for your assigned company |
| **User-facing**     | `uis/`, `services/`               | Frontends and backends users (or operators) interact with        |
| **Data**            | `data/`                           | Raw files, pipelines, processed datasets, evaluation sets        |
| **AI**              | `agents/`, `skills/`, `mcps/`     | Agents, reusable agent capabilities, MCP tool servers            |
| **Automation**      | `workflows/`                      | n8n flows and cross-system orchestration                         |
| **Reuse**           | `packages/`, `shared/`            | Shared types, SDKs, schemas, templates                           |
| **Operations**      | `infra/`, `scripts/`, `internal/` | Docker, deploy configs, one-off scripts, internal CLIs           |
| **Documentation**   | `docs/`                           | Architecture, decisions, conventions for the whole repo          |

**Rule of thumb:** if it has a UI → `uis/`. If it exposes an API or runs in the background → `services/`. If it moves or transforms data → `data/`. If an AI model does the work → `agents/` (+ `skills/` or `mcps/` as needed).

---

### Folder guide — what goes where

Read the linked `README.md` inside each folder before you start coding there.

#### Root files

| Path                         | Purpose                                                                   | What you do here                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| [`CONTEXT.md`](./CONTEXT.md) | Single source of truth for your company (Brasaland, TrackFlow, or Nexova) | **First step:** copy your assigned company briefing here so every app, agent, and prompt uses the same domain |
| `docker-compose.yml`         | Local dev orchestration for the whole stack (not created yet: planned for the first milestone that needs a database) | Keep at repo root — wires `services/`, databases, and other containers from one place                         |
| `README.md`                  | This guide                                                                | Orientation — you are here                                                                                    |

#### `uis/` — user interfaces

**Purpose:** All frontend applications — anything a human sees and clicks.

**Put here:**

- Public website (`website/`)
- Internal admin / backoffice (`backoffice/`)
- Customer portals, loyalty apps, Streamlit/Gradio tools, dashboards with a UI

**Examples:** corporate landing page, operations backoffice, loyalty portal, telemetry dashboard UI

→ See [`uis/README.md`](./uis/README.md)

#### `services/` — centralized company API (FastAPI)

**Purpose:** One **centralized FastAPI backend** for the whole company — a single entry point that keeps complexity low as the project grows.

**Put here:**

- One main FastAPI app (e.g. `api/`) with routers/modules per domain (locations, menus, sales, telemetry, etc.)
- Background workers only when they truly need to run separately from the API

**Recommendation:** avoid splitting into many microservices early. Add endpoints to the same FastAPI app; extract a worker only when necessary.

**Examples:** `/locations`, `/menus`, `/sales/reports`, webhook handlers, scheduled jobs

→ See [`services/README.md`](./services/README.md)

#### `data/` — datasets, pipelines, and evaluation

**Purpose:** Everything data-related, from raw files to production-ready tables.

| Subfolder                                       | Purpose                      | What you do here                                                          |
| ----------------------------------------------- | ---------------------------- | ------------------------------------------------------------------------- |
| [`data/raw/`](./data/raw/README.md)             | Untouched source data        | Store dumps, exports, sample CSVs/JSON — document origin and PII rules    |
| [`data/pipelines/`](./data/pipelines/README.md) | ETL/ELT jobs                 | Write ingestion, cleaning, and transformation scripts                     |
| [`data/process/`](./data/process/README.md)     | Clean / intermediate outputs | Save artifacts produced by pipelines (features, aggregates, clean tables) |
| [`data/eval/`](./data/eval/README.md)           | Quality measurement          | Golden sets, RAG/agent eval datasets, experiment metrics                  |

**Flow:** `raw` → `pipelines` → `process` → consumed by `services/`, `uis/`, or `agents/`. Use `eval` to prove quality.

#### `agents/` — AI agents

**Purpose:** Autonomous or semi-autonomous AI assistants for the company.

**Put here:**

- One subfolder per agent (e.g. `support-agent/`, `onboarding-agent/`)
- Agent config, prompts, tools wiring, tests
- Start from [`agents/_template/`](./agents/_template/README.md) when creating a new agent

**Examples:** customer support bot, employee onboarding copilot, training assistant

→ See [`agents/README.md`](./agents/README.md)

#### `skills/` — reusable agent capabilities

**Purpose:** Packaged instructions + scripts that agents (or you in Cursor) reuse across the repo.

**Put here:**

- Skills for data analysis, code review, scraping, research, etc.
- Each skill = a folder with `SKILL.md`, optional scripts and resources

**Example included:** `skills/data-analysis/` (pandas cleaning script + metrics reference)

→ See [`skills/README.md`](./skills/README.md)

#### `mcps/` — Model Context Protocol servers

**Purpose:** Bridge AI models to your systems — databases, APIs, GitHub, custom tools.

**Put here:**

- One subfolder per MCP server (e.g. `database-mcp/`, `github-mcp/`)
- Tool definitions, resources, and server config

**When to use:** when an agent needs live access to data or actions your codebase alone cannot provide

→ See [`mcps/README.md`](./mcps/README.md)

#### `workflows/` — automation and orchestration

**Purpose:** Connect systems without writing full apps — scheduled jobs, webhooks, notifications.

**Put here:**

- n8n workflow exports, Make/Zapier configs, or orchestration docs
- Flows that link `services/`, `data/pipelines/`, and `agents/`

**Examples:** new-order → Slack alert, nightly ETL trigger, lead → CRM sync

→ See [`workflows/README.md`](./workflows/README.md)

#### `packages/` — shared libraries

**Purpose:** Versionable code reused by multiple apps, agents, or pipelines.

**Put here:**

- Shared TypeScript types (`packages/shared/` → `@repo/shared-types`)
- UI component libraries, API clients, analytics SDKs

**Rule:** if `uis/` and `services/` both need the same interface → extract it here

→ See [`packages/README.md`](./packages/README.md)

#### `shared/` — loose shared assets

**Purpose:** Resources that are not a full package — schemas, templates, static assets, short docs.

**Put here:**

- JSON schemas, email templates, OpenAPI specs, design tokens
- Anything reused but too small or non-code for `packages/`

→ See [`shared/README.md`](./shared/README.md)

#### `docs/` — cross-cutting documentation

**Purpose:** Architecture and decisions that span the whole company project.

**Put here:**

- System architecture diagrams, ADRs, security/observability guides
- Conventions not tied to one app or agent

→ See [`docs/README.md`](./docs/README.md)

#### `infra/` — infrastructure and deployment

**Purpose:** How the company project runs in Docker, cloud, or CI.

**Put here:**

- Dockerfiles, Terraform, K8s manifests, Nginx configs, CI/CD pipelines

**Keep at repo root:** `docker-compose.yml` — orchestrates local dev for `services/`, databases, and other containers from one place.

→ See [`infra/README.md`](./infra/README.md)

#### `scripts/` — helper scripts

**Purpose:** Small, repeatable automation — not full apps.

**Put here:**

- Setup scripts, seed data generators, lint wrappers, one-off migrations
- Document each script: what it does, args, and how to run it

**Difference from `internal/`:** scripts are usually single files; `internal/` tools are structured projects with their own deps and tests.

→ See [`scripts/README.md`](./scripts/README.md)

#### `internal/` — internal developer tools

**Purpose:** Robust utilities for the engineering team.

**Put here:**

- CLIs, packaged migration tools, prompt evaluators
- Tools with their own `package.json`, tests, and install steps

→ See [`internal/README.md`](./internal/README.md)

---

### Where should I put this?

Quick decision guide:

```text
Does it have buttons and screens?          → uis/
Does it run on a server / API / queue?     → services/
Is it raw or transformed data?             → data/raw/ or data/process/
Does it move data between systems?         → data/pipelines/
Do you measure AI/pipeline quality?        → data/eval/
Is it an AI assistant with a goal?         → agents/
Is it a reusable AI capability/instruction?→ skills/
Does AI need to call external tools/APIs?  → mcps/
Is it n8n / scheduled automation?          → workflows/
Will 2+ folders import the same code?      → packages/
Is it a schema/template/asset, not a lib?  → shared/
Is it architecture or team-wide docs?      → docs/
Is it docker-compose for local dev?        → repo root
Is it Docker / deploy / cloud config?      → infra/
Is it a one-off script?                    → scripts/
Is it a CLI tool with its own package?     → internal/
```

---

### Repository structure (tree)

```text
ai-engineering-company-project-monorepo/
├── README.md                # This guide
├── CONTEXT.md                 # ← Replace with your company briefing
├── docker-compose.yml         # ← Local dev orchestration (repo root; not created yet)
├── uis/                       # Frontends (website, backoffice, dashboards)
├── services/                  # Centralized FastAPI company API
├── data/
│   ├── raw/                   # Source datasets
│   ├── pipelines/             # ETL/ELT jobs
│   ├── process/               # Clean / intermediate outputs
│   └── eval/                  # Evaluation sets and metrics
├── agents/                    # AI agents (+ _template/ starter)
├── skills/                    # Reusable agent skills
├── mcps/                      # MCP servers for tool access
├── workflows/                 # n8n and automation flows
├── packages/                  # Shared libraries (@repo/shared-types, …)
├── shared/                    # Schemas, templates, loose assets
├── docs/                      # Architecture and cross-cutting docs
├── infra/                     # Docker, Terraform, deployment
├── scripts/                   # Helper scripts
└── internal/                  # Internal CLIs and dev tools
```

---

### Links

- [4Geeks Academy — AI Engineering](https://4geeksacademy.com/es/programas-de-carrera/ingenieria-ia)
- [How to start a coding project](https://4geeks.com/lesson/how-to-start-a-project)

---

### Contributors

This template was built as part of the 4Geeks Academy AI Engineering Career Program by [@marcogonzalo](https://www.linkedin.com/in/marcogonzalo) and [@alesanchezr](https://x.com/alesanchezr) and many other contributors. Find out more about our [AI Engineering Course](https://4geeksacademy.com/en/career-programs/ai-engineering), and [other courses](https://4geeksacademy.com/en/program-comparison).

You can find other templates and resources like this at the [4Geeks Academy GitHub page](https://github.com/4geeksacademy).

_This template is maintained by 4Geeks Academy for the AI Engineering track. For exclusive use in the programme._
