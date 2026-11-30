// Test page (S08): thin DOM code that only calls the existing domain functions on the sample data.
// Every result is written with createElement and textContent, never parsed as HTML (decision 16E).
import {
  sampleCandidates,
  sampleClientVacancies,
  sampleClients,
  sampleInvalidCandidate,
  sampleKnowledgeBaseArticles,
  sampleRankingDecisions,
  sampleSelectionProcesses,
  sampleSupportTickets,
  sampleVacancy,
} from "./data/sampleData.ts";
import type { Candidate } from "./types/models.ts";
import {
  filterCandidatesByAvailability,
  filterCandidatesBySeniority,
  filterCandidatesBySkills,
  filterTicketsByClient,
  sortCandidatesByExperience,
  sortCandidatesBySalary,
} from "./utils/collections.ts";
import { AVAILABILITY_ORDER, SENIORITY_LEVELS } from "./utils/levels.ts";
import { binarySearchCandidateBySalary, findCandidateByEmail, findCandidateById, searchKnowledgeBase } from "./utils/search.ts";
import {
  calculateAverageResolutionHours,
  calculateAverageSalary,
  calculateAverageTimeToHire,
  calculateL1ResolutionRate,
  calculateOverrideRate,
  calculateVacancyFillRate,
  countCandidatesByStatus,
  countProcessesByStage,
  findTopSkills,
  getCandidateScoreBreakdown,
  getSlaStatus,
  isHighMatch,
  rankCandidatesForVacancy,
} from "./utils/transformations.ts";
import { validateCandidate } from "./utils/validations.ts";

const ALL_CANDIDATES: Candidate[] = [...sampleCandidates, sampleInvalidCandidate];

const CARD = "rounded-brand-field border border-brand-line bg-brand-cream p-4";
const CHIP = "inline-flex items-center rounded-brand-pill border border-brand-tan-line bg-brand-sand px-2.5 py-0.5 text-[15px]";
const BADGE = "inline-flex items-center rounded-brand-pill bg-brand-green px-3 py-0.5 text-[15px] font-semibold text-brand-cream";
const CHECK_TILE = "flex min-h-12 items-center gap-3 rounded-brand-field border-[1.5px] border-brand-green-mid bg-brand-paper px-4 has-checked:border-brand-green has-checked:bg-brand-sand";
const CHECKBOX = "size-5 shrink-0 accent-brand-green focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-coral";

// --- Small DOM helpers -----------------------------------------------------------

function byId<T extends HTMLElement>(id: string, type: { new (): T }): T {
  const element = document.getElementById(id);
  if (!(element instanceof type)) throw new Error(`Missing element #${id}`);
  return element;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text = ""): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className !== "") element.className = className;
  if (text !== "") element.textContent = text;
  return element;
}

function append(parent: HTMLElement, ...children: HTMLElement[]): HTMLElement {
  parent.append(...children);
  return parent;
}

// A list of "term: value" pairs.
function facts(pairs: Array<[string, string]>): HTMLElement {
  const list = el("dl", "grid gap-x-4 gap-y-1 sm:grid-cols-[max-content_1fr]");
  for (const [term, value] of pairs) append(list, el("dt", "font-semibold", term), el("dd", "", value));
  return list;
}

function chips(values: string[], empty: string): HTMLElement {
  const list = el("ul", "flex flex-wrap gap-2");
  if (values.length === 0) return append(list, el("li", "", empty));
  for (const value of values) append(list, el("li", CHIP, value));
  return list;
}

function heading(text: string): HTMLElement {
  return el("h4", "mt-6 mb-2 font-semibold first:mt-0", text);
}

function render(target: HTMLElement, ...children: HTMLElement[]): void {
  target.replaceChildren(...children);
}

function onSubmit(form: HTMLFormElement, update: () => void): void {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    update();
  });
  update();
}

function formatCounts(counts: Record<string, number>): string {
  return Object.entries(counts)
    .map(([key, count]) => `${key} ${count}`)
    .join(" · ");
}

// --- 1. Candidates -----------------------------------------------------------------

function candidateCard(candidate: Candidate): HTMLElement {
  const check = validateCandidate(candidate);
  const card = el("li", CARD);
  append(
    card,
    el("p", "font-semibold", `${candidate.fullName} (${candidate.id})`),
    facts([
      ["Seniority", candidate.seniority],
      ["Availability", candidate.availability],
      ["Experience", `${candidate.yearsOfExperience} years`],
      ["Expected salary", `${candidate.expectedSalary} USD`],
      ["Skills", candidate.skills.join(", ")],
      ["Validation", check.valid ? "Valid" : `Invalid: ${check.errors.join("; ")}`],
    ]),
  );
  return card;
}

function setUpCandidates(): void {
  const seniority = byId("filter-seniority", HTMLSelectElement);
  for (const level of SENIORITY_LEVELS) seniority.append(new Option(level, level));
  const availabilityBox = byId("filter-availability", HTMLDivElement);
  for (const status of AVAILABILITY_ORDER) {
    const id = `availability-${status.replaceAll(" ", "-").toLowerCase()}`;
    const input = el("input", CHECKBOX);
    input.type = "checkbox";
    input.id = id;
    input.value = status;
    const label = el("label", "", status);
    label.htmlFor = id;
    append(availabilityBox, append(el("div", CHECK_TILE), input, label));
  }

  const results = byId("candidate-results", HTMLDivElement);
  const skillsInput = byId("filter-skills", HTMLInputElement);
  const sortField = byId("sort-field", HTMLSelectElement);
  const sortOrder = byId("sort-order", HTMLSelectElement);

  onSubmit(byId("candidate-form", HTMLFormElement), () => {
    const skills = skillsInput.value.split(",").filter((skill) => skill.trim() !== "");
    let list = filterCandidatesBySkills(ALL_CANDIDATES, skills);
    const level = SENIORITY_LEVELS.find((item) => item === seniority.value);
    if (level !== undefined) list = filterCandidatesBySeniority(list, level);
    const checked = AVAILABILITY_ORDER.filter((status) => availabilityBox.querySelector<HTMLInputElement>(`input[value="${status}"]`)?.checked === true);
    if (checked.length > 0) list = filterCandidatesByAvailability(list, checked);
    const order = sortOrder.value === "desc" ? "desc" : "asc";
    if (sortField.value === "salary") list = sortCandidatesBySalary(list, order);
    if (sortField.value === "experience") list = sortCandidatesByExperience(list, order);

    const cards = el("ul", "grid gap-3 sm:grid-cols-2");
    for (const candidate of list) cards.append(candidateCard(candidate));
    render(results, el("p", "mb-3 font-semibold", `${list.length} of ${ALL_CANDIDATES.length} candidates`), list.length > 0 ? cards : el("p", "", "No candidate matches these filters."));
  });

  const searchResults = byId("search-results", HTMLDivElement);
  const idInput = byId("search-id", HTMLInputElement);
  const emailInput = byId("search-email", HTMLInputElement);
  const salaryInput = byId("search-salary", HTMLInputElement);
  onSubmit(byId("search-form", HTMLFormElement), () => {
    const byIdResult = findCandidateById(ALL_CANDIDATES, idInput.value.trim());
    const byEmailResult = findCandidateByEmail(ALL_CANDIDATES, emailInput.value);
    // Binary search needs a list sorted by expected salary, ascending; it uses the 3 briefing candidates (valid salaries only).
    const sorted = sortCandidatesBySalary(sampleCandidates, "asc");
    const target = Number(salaryInput.value);
    const index = binarySearchCandidateBySalary(sorted, target);
    render(
      searchResults,
      facts([
        ["By id (linear search)", byIdResult === null ? "Not found" : `${byIdResult.fullName} (${byIdResult.id})`],
        ["By email (linear, ignores capitals)", byEmailResult === null ? "Not found" : `${byEmailResult.fullName} (${byEmailResult.email})`],
        [
          `Salary ${target} in the briefing candidates' sorted salaries [${sorted.map((candidate) => candidate.expectedSalary).join(", ")}]`,
          index === -1 ? "Index -1 (not found)" : `Index ${index}: ${sorted[index]?.fullName ?? ""}`,
        ],
      ]),
    );
  });
}

// --- 2. Ranking --------------------------------------------------------------------

function setUpRanking(): void {
  byId("ranking-vacancy", HTMLParagraphElement).textContent =
    `Vacancy ${sampleVacancy.id} "${sampleVacancy.title}" for ${sampleVacancy.companyName}. Score = skills 40 + experience 20 + seniority 15 + English 15 + salary 10.`;
  const results = byId("ranking-results", HTMLDivElement);
  const highOnly = byId("ranking-high-only", HTMLInputElement);

  onSubmit(byId("ranking-form", HTMLFormElement), () => {
    const valid = ALL_CANDIDATES.filter((candidate) => validateCandidate(candidate).valid);
    const invalid = ALL_CANDIDATES.filter((candidate) => !validateCandidate(candidate).valid);
    const ranking = rankCandidatesForVacancy(valid, sampleVacancy).filter(({ score }) => !highOnly.checked || isHighMatch(score));

    const list = el("ol", "grid gap-3");
    ranking.forEach(({ candidate, score }, position) => {
      const parts = getCandidateScoreBreakdown(candidate, sampleVacancy);
      const title = append(el("p", "flex flex-wrap items-center gap-3 font-semibold"), el("span", "", `${position + 1}. ${candidate.fullName}: ${score}/100`));
      if (isHighMatch(score)) title.append(el("span", BADGE, "High match"));
      append(
        list,
        append(
          el("li", CARD),
          title,
          facts([
            ["Points", `skills ${parts.skills} · experience ${parts.experience} · seniority ${parts.seniority} · English ${parts.english} · salary ${parts.salary}`],
            ["Missing required skills", parts.missingRequiredSkills.join(", ") || "none"],
          ]),
          el("p", "mt-2 font-semibold", "Warnings"),
          chips(parts.warnings, "none"),
        ),
      );
    });

    const review = el("ul", "grid gap-3");
    for (const candidate of invalid) {
      append(review, append(el("li", CARD), el("p", "font-semibold", `${candidate.fullName} (${candidate.id})`), chips(validateCandidate(candidate).errors, "")));
    }
    render(
      results,
      heading(`Ranking (${ranking.length} shown)`),
      ranking.length > 0 ? list : el("p", "", highOnly.checked ? "No candidate scores 90 or more." : "No valid candidate to rank."),
      heading("Manual review (not scored)"),
      invalid.length > 0 ? review : el("p", "", "None."),
    );
  });
}

// --- 3. Recruitment report -------------------------------------------------------------

function setUpReport(): void {
  const results = byId("report-results", HTMLDivElement);
  const topNInput = byId("report-top-n", HTMLInputElement);
  onSubmit(byId("report-form", HTMLFormElement), () => {
    const topN = Math.trunc(Number(topNInput.value));
    const top = findTopSkills(sampleCandidates, Number.isFinite(topN) ? topN : 0);
    render(
      results,
      facts([
        ["Candidates by status", formatCounts(countCandidatesByStatus(sampleCandidates))],
        ["Average expected salary", `${calculateAverageSalary(sampleCandidates)} USD`],
        [`Top ${top.length} skills`, top.map(({ skill, count }) => `${skill} (${count})`).join(", ") || "none"],
        ["Fill rate", `${calculateVacancyFillRate(sampleSelectionProcesses)} %`],
        ["Processes by stage", formatCounts(countProcessesByStage(sampleSelectionProcesses))],
        ["Average time to hire", `${calculateAverageTimeToHire(sampleSelectionProcesses)} days`],
      ]),
    );
  });
}

// --- 4. Support, one client at a time ------------------------------------------------------

function setUpSupport(): void {
  const clientSelect = byId("support-client", HTMLSelectElement);
  for (const client of sampleClients) clientSelect.append(new Option(`${client.name} (${client.id}, ${client.office})`, client.id));
  const timeInput = byId("support-time", HTMLInputElement);
  const keywordInput = byId("support-keyword", HTMLInputElement);
  const results = byId("support-results", HTMLDivElement);

  onSubmit(byId("support-form", HTMLFormElement), () => {
    const clientId = clientSelect.value;
    // The input has no time zone; it is read as UTC, so the result does not depend on the viewer's clock.
    const withSeconds = timeInput.value.length === 16 ? `${timeInput.value}:00` : timeInput.value;
    const reportTime = new Date(`${withSeconds}Z`);
    const vacancyIds = sampleClientVacancies.filter((vacancy) => vacancy.clientId === clientId).map((vacancy) => vacancy.id);
    const decisions = sampleRankingDecisions.filter((decision) => vacancyIds.includes(decision.vacancyId));
    const tickets = filterTicketsByClient(sampleSupportTickets, clientId);
    const articles = searchKnowledgeBase(sampleKnowledgeBaseArticles, clientId, keywordInput.value);

    const ticketList = el("ul", "grid gap-2");
    for (const ticket of tickets) {
      const status = Number.isNaN(reportTime.getTime()) ? "Enter a valid report time" : getSlaStatus(ticket, reportTime);
      append(ticketList, el("li", CARD, `${ticket.id} · ${ticket.status} · ${ticket.level} · ${ticket.channel}: SLA ${status}`));
    }
    render(
      results,
      facts([
        ["Ranking override rate", `${calculateOverrideRate(decisions)} % of ${decisions.length} decisions`],
        ["L1 resolution rate", `${calculateL1ResolutionRate(tickets)} % (target 40 % or more)`],
        ["Average resolution", `${calculateAverageResolutionHours(tickets)} h (target under 24 h)`],
      ]),
      heading("Tickets and SLA status"),
      tickets.length > 0 ? ticketList : el("p", "", "No tickets."),
      heading(`Knowledge base: "${keywordInput.value.trim()}"`),
      chips(
        articles.map((article) => `${article.id}: ${article.title}`),
        "No article found for this client.",
      ),
    );
  });
}

setUpCandidates();
setUpRanking();
setUpReport();
setUpSupport();
