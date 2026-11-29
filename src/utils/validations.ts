import type { Candidate, ClientCompany, SelectionProcess, SupportTicket, ValidationResult, Vacancy } from "../types/models.ts";

// Decision 15B: every rule is checked, all broken rules are returned in order, nothing throws.

function isBlank(text: string): boolean {
  return text.trim() === "";
}

// NaN and Infinity are never valid numbers here.
function isFiniteBetween(value: number, min: number, max: number): boolean {
  return Number.isFinite(value) && value >= min && value <= max;
}

function isPositive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

function hasNonBlankItem(items: string[]): boolean {
  return items.some((item) => !isBlank(item));
}

function isValidDate(date: Date): boolean {
  return date instanceof Date && !Number.isNaN(date.getTime());
}

// Keeps the message of every rule that is broken, in the order given.
function brokenRules(rules: Array<[broken: boolean, message: string]>): string[] {
  return rules.filter(([broken]) => broken).map(([, message]) => message);
}

function result(errors: string[]): ValidationResult {
  return { valid: errors.length === 0, errors };
}

// Decision 7 as tightened by 17C: one "@", no spaces, no "..", a local part that does not start or end with ".",
// and a domain with at least one "." whose parts between dots are never empty.
export function isValidEmail(email: string): boolean {
  if (/\s/.test(email) || email.includes("..")) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local = "", domain = ""] = parts;
  const localOk = local !== "" && !local.startsWith(".") && !local.endsWith(".");
  const labels = domain.split(".");
  return localOk && labels.length >= 2 && labels.every((label) => label !== "");
}

// Rule 7 (decision 17B): a skill listed as required must not appear again as preferred (trim, any case).
function repeatsRequiredSkill(vacancy: Vacancy): boolean {
  const required = new Set(vacancy.requiredSkills.filter((skill) => !isBlank(skill)).map((skill) => skill.trim().toLowerCase()));
  return vacancy.preferredSkills.some((skill) => !isBlank(skill) && required.has(skill.trim().toLowerCase()));
}

export function validateCandidate(candidate: Candidate): { valid: boolean; errors: string[] } {
  return result(
    brokenRules([
      [!isFiniteBetween(candidate.yearsOfExperience, 0, 50), "yearsOfExperience must be between 0 and 50"],
      [!isPositive(candidate.currentSalary), "currentSalary must be greater than 0"],
      [!isPositive(candidate.expectedSalary), "expectedSalary must be greater than 0"],
      [!hasNonBlankItem(candidate.skills), "skills must contain at least 1 skill"],
      [!isValidEmail(candidate.email), "email must be a valid email address"],
      [isBlank(candidate.phone), "phone must not be empty"],
    ]),
  );
}

export function validateVacancy(vacancy: Vacancy): { valid: boolean; errors: string[] } {
  return result(
    brokenRules([
      [!hasNonBlankItem(vacancy.requiredSkills), "requiredSkills must contain at least 1 skill"],
      [!(Number.isFinite(vacancy.minYearsExperience) && vacancy.minYearsExperience >= 0), "minYearsExperience must be 0 or more"],
      [
        !(Number.isFinite(vacancy.maxYearsExperience) && vacancy.maxYearsExperience >= vacancy.minYearsExperience),
        "maxYearsExperience must be greater than or equal to minYearsExperience",
      ],
      [!isPositive(vacancy.salaryRangeMin), "salaryRangeMin must be greater than 0"],
      [!isPositive(vacancy.salaryRangeMax), "salaryRangeMax must be greater than 0"],
      [
        !(Number.isFinite(vacancy.salaryRangeMax) && vacancy.salaryRangeMax >= vacancy.salaryRangeMin),
        "salaryRangeMax must be greater than or equal to salaryRangeMin",
      ],
      [repeatsRequiredSkill(vacancy), "preferredSkills must not repeat a required skill"],
    ]),
  );
}

export function validateSelectionProcess(process: SelectionProcess): ValidationResult {
  const datesValid = isValidDate(process.createdAt) && isValidDate(process.updatedAt);
  return result(
    brokenRules([
      [isBlank(process.id), "id must not be empty"],
      [isBlank(process.candidateId), "candidateId must not be empty"],
      [isBlank(process.vacancyId), "vacancyId must not be empty"],
      [!isFiniteBetween(process.score, 0, 100), "score must be between 0 and 100"],
      [!isValidDate(process.createdAt), "createdAt must be a valid date"],
      [!isValidDate(process.updatedAt), "updatedAt must be a valid date"],
      [datesValid && process.updatedAt.getTime() < process.createdAt.getTime(), "updatedAt must be on or after createdAt"],
    ]),
  );
}

export function validateClientCompany(client: ClientCompany): ValidationResult {
  return result(
    brokenRules([
      [isBlank(client.name), "name must not be empty"],
      [isBlank(client.taxId), "taxId must not be empty"],
      [!isValidEmail(client.contactEmail), "contactEmail must be a valid email address"],
      [client.services.length === 0, "services must contain at least 1 service"],
    ]),
  );
}

// Decision 15A: the status and resolvedAt always agree, so the L1 rate and the average resolution count the same tickets.
export function validateSupportTicket(ticket: SupportTicket): ValidationResult {
  const { createdAt, resolvedAt } = ticket;
  const datesValid = isValidDate(createdAt) && resolvedAt !== null && isValidDate(resolvedAt);
  return result(
    brokenRules([
      [isBlank(ticket.clientId), "clientId must not be empty"],
      [!isValidDate(createdAt), "createdAt must be a valid date"],
      [ticket.status === "Resolved" && resolvedAt === null, "a Resolved ticket must have resolvedAt"],
      [ticket.status === "Open" && resolvedAt !== null, "an Open ticket must not have resolvedAt"],
      [datesValid && resolvedAt.getTime() < createdAt.getTime(), "resolvedAt must be on or after createdAt"],
      [ticket.level === "L2" && isBlank(ticket.escalationSummary), "an L2 ticket must have an escalationSummary"],
    ]),
  );
}
