// Milestone 3 demo: run with `pnpm demo` (or `node src/demo.ts`). Grows step by step until S08.
import type { Candidate } from "./types/models.ts";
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
import {
  filterCandidatesByAvailability,
  filterCandidatesBySeniority,
  filterCandidatesBySkills,
  filterTicketsByClient,
  filterTicketsByStatus,
  sortCandidatesByExperience,
  sortCandidatesByFields,
  sortCandidatesBySalary,
  sortTicketsByAge,
} from "./utils/collections.ts";
import { compareEnglishLevel, seniorityDistance } from "./utils/levels.ts";
import { binarySearchCandidateBySalary, findCandidateByEmail, findCandidateById, searchKnowledgeBase } from "./utils/search.ts";
import {
  SLA_HOURS,
  calculateCandidateScore,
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
  groupCandidatesBySeniority,
  isHighMatch,
  rankCandidatesForVacancy,
} from "./utils/transformations.ts";
import { isValidEmail, validateCandidate, validateClientCompany, validateSelectionProcess, validateSupportTicket, validateVacancy } from "./utils/validations.ts";

// A fixed report time, so the SLA lines are the same on every run.
const REPORT_TIME = new Date("2026-11-05T10:00:00Z");

function formatCounts(counts: Record<string, number>): string {
  return Object.entries(counts)
    .map(([key, count]) => `${key} ${count}`)
    .join(" · ");
}

const names = (candidates: Candidate[]): string => candidates.map((candidate) => candidate.fullName).join(", ") || "none";

// S03 and S04: search, filters and sorting on the briefing sample.
const bySalary = sortCandidatesBySalary(sampleCandidates, "asc");
console.log("Search, filters and sorting (briefing sample):");
console.log(`   find by id C-2024-0453: ${findCandidateById(sampleCandidates, "C-2024-0453")?.fullName ?? "not found"}`);
console.log(`   find by email JUAN.PEREZ@email.com: ${findCandidateByEmail(sampleCandidates, "JUAN.PEREZ@email.com")?.fullName ?? "not found"}`);
console.log(`   binary search on [${bySalary.map((c) => c.expectedSalary).join(", ")}]: 4200 → ${binarySearchCandidateBySalary(bySalary, 4200)}, 5000 → ${binarySearchCandidateBySalary(bySalary, 5000)}`);
console.log(`   with TypeScript and Node.js: ${names(filterCandidatesBySkills(sampleCandidates, ["TypeScript", "Node.js"]))}`);
console.log(`   Senior: ${names(filterCandidatesBySeniority(sampleCandidates, "Senior"))}`);
console.log(`   available Immediate or 2 weeks: ${names(filterCandidatesByAvailability(sampleCandidates, ["Immediate", "2 weeks"]))}`);
console.log(`   by experience, most first: ${names(sortCandidatesByExperience(sampleCandidates, "desc"))}`);
console.log(`   by salary then name: ${names(sortCandidatesByFields(sampleCandidates, [{ field: "expectedSalary", order: "asc" }, { field: "fullName", order: "asc" }]))}`);
console.log(`   English C1 vs B2: ${compareEnglishLevel("C1", "B2")} (positive = above) · Semi-Senior to Senior: ${seniorityDistance("Semi-Senior", "Senior")} level`);
const maria = findCandidateById(sampleCandidates, "C-2024-0451");
console.log(`   isValidEmail("not-an-email"): ${isValidEmail("not-an-email")} · calculateCandidateScore(María): ${maria === null ? "not found" : calculateCandidateScore(maria, sampleVacancy)}`);
for (const client of sampleClients) {
  const open = filterTicketsByStatus(filterTicketsByClient(sampleSupportTickets, client.id), ["Open"]);
  const oldestFirst = sortTicketsByAge(open, "asc").map((ticket) => ticket.id).join(", ") || "none";
  const articles = searchKnowledgeBase(sampleKnowledgeBaseArticles, client.id, "password").map((article) => article.id).join(", ") || "none";
  console.log(`   ${client.id}: open tickets, oldest first: ${oldestFirst} · knowledge base "password": ${articles}`);
}
console.log("");

// Decision 15C: validate before scoring; a candidate that fails goes to manual review and is never scored.
const vacancyCheck = validateVacancy(sampleVacancy);
const incoming = [...sampleCandidates, sampleInvalidCandidate];
const validCandidates = incoming.filter((candidate) => validateCandidate(candidate).valid);
const manualReview = incoming.filter((candidate) => !validateCandidate(candidate).valid);

console.log(`Validation: vacancy ${sampleVacancy.id} ${vacancyCheck.valid ? "valid" : `invalid (${vacancyCheck.errors.join("; ")})`}; ${validCandidates.length} of ${incoming.length} candidates valid`);
console.log("");
console.log(`Ranking for ${sampleVacancy.id} "${sampleVacancy.title}" (${sampleVacancy.companyName})`);
console.log("Score = skills (40) + experience (20) + seniority (15) + English (15) + salary (10). A ranking aid: the consultant decides.");
console.log("");

rankCandidatesForVacancy(validCandidates, sampleVacancy).forEach(({ candidate, score }, index) => {
  const parts = getCandidateScoreBreakdown(candidate, sampleVacancy);
  const highMatch = isHighMatch(score) ? "  HIGH MATCH" : "";
  console.log(`${index + 1}. ${candidate.fullName} (${candidate.id}): ${score}/100${highMatch}`);
  console.log(`   skills ${parts.skills} · experience ${parts.experience} · seniority ${parts.seniority} · English ${parts.english} · salary ${parts.salary}`);
  console.log(`   missing required skills: ${parts.missingRequiredSkills.join(", ") || "none"}`);
  console.log(`   warnings: ${parts.warnings.join(", ") || "none"}`);
});

console.log("");
console.log("Manual review (not scored):");
for (const candidate of manualReview) {
  console.log(`   ${candidate.fullName} (${candidate.id}): ${validateCandidate(candidate).errors.join("; ")}`);
}

console.log("");
console.log("Candidates by seniority:");
for (const [level, group] of Object.entries(groupCandidatesBySeniority(sampleCandidates))) {
  console.log(`   ${level}: ${group.map((candidate) => candidate.fullName).join(", ") || "none"}`);
}

console.log("");
console.log("Recruitment report (all sample data):");
console.log(`   candidates by status: ${formatCounts(countCandidatesByStatus(sampleCandidates))}`);
console.log(`   average expected salary: ${calculateAverageSalary(sampleCandidates)} USD`);
console.log(`   top 4 skills: ${findTopSkills(sampleCandidates, 4).map(({ skill, count }) => `${skill} (${count})`).join(", ")}`);
console.log(`   fill rate: ${calculateVacancyFillRate(sampleSelectionProcesses)} %`);
console.log(`   processes by stage: ${formatCounts(countProcessesByStage(sampleSelectionProcesses))}`);
console.log(`   average time to hire: ${calculateAverageTimeToHire(sampleSelectionProcesses)} days`);

console.log("");
console.log(`Per client (one client's data only; SLA ${SLA_HOURS} h, report time ${REPORT_TIME.toISOString()}):`);
for (const client of sampleClients) {
  const vacancyIds = sampleClientVacancies.filter((vacancy) => vacancy.clientId === client.id).map((vacancy) => vacancy.id);
  const decisions = sampleRankingDecisions.filter((decision) => vacancyIds.includes(decision.vacancyId));
  const tickets = filterTicketsByClient(sampleSupportTickets, client.id);
  console.log(`   ${client.name} (${client.id}, ${client.office}):`);
  console.log(`      ranking override rate: ${calculateOverrideRate(decisions)} % of ${decisions.length} decisions`);
  console.log(`      L1 resolution rate: ${calculateL1ResolutionRate(tickets)} % · average resolution: ${calculateAverageResolutionHours(tickets)} h`);
  for (const ticket of tickets) {
    console.log(`      ${ticket.id} ${ticket.status} ${ticket.level}: ${getSlaStatus(ticket, REPORT_TIME)}`);
  }
}

const passed = <T>(items: T[], validate: (item: T) => { valid: boolean }): string =>
  `${items.filter((item) => validate(item).valid).length} of ${items.length}`;
console.log("");
console.log(
  `Sample data validation: clients ${passed(sampleClients, validateClientCompany)} · processes ${passed(sampleSelectionProcesses, validateSelectionProcess)} · tickets ${passed(sampleSupportTickets, validateSupportTicket)} valid`,
);

