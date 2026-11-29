import { test } from "node:test";
import assert from "node:assert/strict";
import {
  sampleCandidates,
  sampleClientVacancies,
  sampleClients,
  sampleInvalidCandidate,
  sampleSelectionProcesses,
  sampleSupportTickets,
  sampleVacancy,
} from "../data/sampleData.ts";
import type { Candidate, ClientCompany, SelectionProcess, SupportTicket, Vacancy } from "../types/models.ts";
import {
  isValidEmail,
  validateCandidate,
  validateClientCompany,
  validateSelectionProcess,
  validateSupportTicket,
  validateVacancy,
} from "../utils/validations.ts";

const validCandidate: Candidate = sampleCandidates[0] ?? assert.fail("sample data missing");
const validProcess: SelectionProcess = sampleSelectionProcesses[0] ?? assert.fail("sample data missing");
const validClient: ClientCompany = sampleClients[0] ?? assert.fail("sample data missing");
const openTicket: SupportTicket = sampleSupportTickets.find((ticket) => ticket.status === "Open" && ticket.level === "L1") ?? assert.fail("missing");
const resolvedL2: SupportTicket = sampleSupportTickets.find((ticket) => ticket.status === "Resolved" && ticket.level === "L2") ?? assert.fail("missing");
const INVALID_DATE = new Date("not a date");

const candidateErrors = (changes: Partial<Candidate>): string[] => validateCandidate({ ...validCandidate, ...changes }).errors;
const vacancyErrors = (changes: Partial<Vacancy>): string[] => validateVacancy({ ...sampleVacancy, ...changes }).errors;
const processErrors = (changes: Partial<SelectionProcess>): string[] => validateSelectionProcess({ ...validProcess, ...changes }).errors;
const clientErrors = (changes: Partial<ClientCompany>): string[] => validateClientCompany({ ...validClient, ...changes }).errors;
const ticketErrors = (base: SupportTicket, changes: Partial<SupportTicket>): string[] => validateSupportTicket({ ...base, ...changes }).errors;

// --- The sample data ---------------------------------------------------------------

test("every sample record passes its validator", () => {
  for (const candidate of sampleCandidates) assert.deepEqual(validateCandidate(candidate), { valid: true, errors: [] }, candidate.id);
  for (const vacancy of [sampleVacancy, ...sampleClientVacancies]) assert.deepEqual(validateVacancy(vacancy), { valid: true, errors: [] }, vacancy.id);
  for (const process of sampleSelectionProcesses) assert.deepEqual(validateSelectionProcess(process), { valid: true, errors: [] }, process.id);
  for (const client of sampleClients) assert.deepEqual(validateClientCompany(client), { valid: true, errors: [] }, client.id);
  for (const ticket of sampleSupportTickets) assert.deepEqual(validateSupportTicket(ticket), { valid: true, errors: [] }, ticket.id);
});

test("sampleInvalidCandidate returns exactly its 2 errors, in order", () => {
  assert.deepEqual(validateCandidate(sampleInvalidCandidate), {
    valid: false,
    errors: ["expectedSalary must be greater than 0", "email must be a valid email address"],
  });
});

// --- Candidate: one test per rule ------------------------------------------------------

test("candidate rule 1: yearsOfExperience must be between 0 and 50", () => {
  assert.deepEqual(candidateErrors({ yearsOfExperience: 51 }), ["yearsOfExperience must be between 0 and 50"]);
});

test("candidate rule 2: currentSalary must be greater than 0", () => {
  assert.deepEqual(candidateErrors({ currentSalary: 0 }), ["currentSalary must be greater than 0"]);
});

test("candidate rule 3: expectedSalary must be greater than 0", () => {
  assert.deepEqual(candidateErrors({ expectedSalary: -10 }), ["expectedSalary must be greater than 0"]);
});

test("candidate rule 4: skills must contain at least 1 skill", () => {
  assert.deepEqual(candidateErrors({ skills: [] }), ["skills must contain at least 1 skill"]);
});

test("candidate rule 5: email must be a valid email address", () => {
  assert.deepEqual(candidateErrors({ email: "maria.gonzalez@email" }), ["email must be a valid email address"]);
});

test("candidate rule 6: phone must not be empty", () => {
  assert.deepEqual(candidateErrors({ phone: "" }), ["phone must not be empty"]);
});

// --- Vacancy: one test per rule ----------------------------------------------------------

test("vacancy rule 1: requiredSkills must contain at least 1 skill", () => {
  assert.deepEqual(vacancyErrors({ requiredSkills: [] }), ["requiredSkills must contain at least 1 skill"]);
});

test("vacancy rule 2: minYearsExperience must be 0 or more", () => {
  assert.deepEqual(vacancyErrors({ minYearsExperience: -1 }), ["minYearsExperience must be 0 or more"]);
});

test("vacancy rule 3: maxYearsExperience must be greater than or equal to minYearsExperience", () => {
  assert.deepEqual(vacancyErrors({ maxYearsExperience: 3 }), ["maxYearsExperience must be greater than or equal to minYearsExperience"]);
});

test("vacancy rule 4: salaryRangeMin must be greater than 0", () => {
  assert.deepEqual(vacancyErrors({ salaryRangeMin: 0 }), ["salaryRangeMin must be greater than 0"]);
});

test("vacancy rule 5: salaryRangeMax must be greater than 0", () => {
  // A max of 0 is also below the min, so rule 6 breaks with it.
  assert.deepEqual(vacancyErrors({ salaryRangeMin: -5, salaryRangeMax: 0 }), [
    "salaryRangeMin must be greater than 0",
    "salaryRangeMax must be greater than 0",
  ]);
  assert.ok(vacancyErrors({ salaryRangeMax: 0 }).includes("salaryRangeMax must be greater than 0"));
});

test("vacancy rule 6: salaryRangeMax must be greater than or equal to salaryRangeMin", () => {
  assert.deepEqual(vacancyErrors({ salaryRangeMax: 4999 }), ["salaryRangeMax must be greater than or equal to salaryRangeMin"]);
});

// --- SelectionProcess: one test per rule (decision 9) ---------------------------------------

test("process rule 1: id must not be empty", () => {
  assert.deepEqual(processErrors({ id: " " }), ["id must not be empty"]);
});

test("process rule 2: candidateId must not be empty", () => {
  assert.deepEqual(processErrors({ candidateId: "" }), ["candidateId must not be empty"]);
});

test("process rule 3: vacancyId must not be empty", () => {
  assert.deepEqual(processErrors({ vacancyId: "" }), ["vacancyId must not be empty"]);
});

test("process rule 4: score must be between 0 and 100", () => {
  assert.deepEqual(processErrors({ score: 101 }), ["score must be between 0 and 100"]);
});

test("process rule 5: createdAt must be a valid date (no date comparison then)", () => {
  assert.deepEqual(processErrors({ createdAt: INVALID_DATE }), ["createdAt must be a valid date"]);
});

test("process rule 6: updatedAt must be a valid date", () => {
  assert.deepEqual(processErrors({ updatedAt: INVALID_DATE }), ["updatedAt must be a valid date"]);
});

test("process rule 7: updatedAt must be on or after createdAt", () => {
  assert.deepEqual(processErrors({ updatedAt: new Date("2026-09-30T00:00:00Z") }), ["updatedAt must be on or after createdAt"]);
});

// --- ClientCompany: one test per rule ------------------------------------------------------

test("client rule 1: name must not be empty", () => {
  assert.deepEqual(clientErrors({ name: "" }), ["name must not be empty"]);
});

test("client rule 2: taxId must not be empty", () => {
  assert.deepEqual(clientErrors({ taxId: "  " }), ["taxId must not be empty"]);
});

test("client rule 3: contactEmail must be a valid email address", () => {
  assert.deepEqual(clientErrors({ contactEmail: "talent.techcorp.example" }), ["contactEmail must be a valid email address"]);
});

test("client rule 4: services must contain at least 1 service", () => {
  assert.deepEqual(clientErrors({ services: [] }), ["services must contain at least 1 service"]);
});

// --- SupportTicket: one test per rule (decision 15A) ------------------------------------------

test("ticket rule 1: clientId must not be empty", () => {
  assert.deepEqual(ticketErrors(openTicket, { clientId: "" }), ["clientId must not be empty"]);
});

test("ticket rule 2: createdAt must be a valid date", () => {
  assert.deepEqual(ticketErrors(openTicket, { createdAt: INVALID_DATE }), ["createdAt must be a valid date"]);
});

test("ticket rule 3: a Resolved ticket must have resolvedAt", () => {
  assert.deepEqual(ticketErrors(resolvedL2, { resolvedAt: null }), ["a Resolved ticket must have resolvedAt"]);
});

test("ticket rule 4 (15A): an Open ticket must not have resolvedAt", () => {
  assert.deepEqual(ticketErrors(openTicket, { resolvedAt: new Date("2026-11-05T09:00:00Z") }), ["an Open ticket must not have resolvedAt"]);
});

test("ticket rule 5: resolvedAt must be on or after createdAt", () => {
  assert.deepEqual(ticketErrors(resolvedL2, { resolvedAt: new Date("2026-10-31T00:00:00Z") }), ["resolvedAt must be on or after createdAt"]);
});

test("ticket rule 6: an L2 ticket must have an escalationSummary", () => {
  assert.deepEqual(ticketErrors(resolvedL2, { escalationSummary: "   " }), ["an L2 ticket must have an escalationSummary"]);
});

// --- Boundaries ------------------------------------------------------------------------------

test("boundaries: experience 0 and 50 valid; -1 and 51 invalid", () => {
  assert.deepEqual(candidateErrors({ yearsOfExperience: 0 }), []);
  assert.deepEqual(candidateErrors({ yearsOfExperience: 50 }), []);
  assert.deepEqual(candidateErrors({ yearsOfExperience: -1 }), ["yearsOfExperience must be between 0 and 50"]);
  assert.deepEqual(candidateErrors({ yearsOfExperience: 51 }), ["yearsOfExperience must be between 0 and 50"]);
});

test("boundaries: salary 0 invalid, 1 valid", () => {
  assert.deepEqual(candidateErrors({ currentSalary: 0 }), ["currentSalary must be greater than 0"]);
  assert.deepEqual(candidateErrors({ currentSalary: 1, expectedSalary: 1 }), []);
});

test("boundaries: min equal to max is valid for experience and for salary", () => {
  assert.deepEqual(vacancyErrors({ minYearsExperience: 5, maxYearsExperience: 5 }), []);
  assert.deepEqual(vacancyErrors({ salaryRangeMin: 6000, salaryRangeMax: 6000 }), []);
  assert.deepEqual(vacancyErrors({ minYearsExperience: 0 }), []);
});

test("boundaries: score 0 and 100 valid; -1 and 101 invalid", () => {
  assert.deepEqual(processErrors({ score: 0 }), []);
  assert.deepEqual(processErrors({ score: 100 }), []);
  assert.deepEqual(processErrors({ score: -1 }), ["score must be between 0 and 100"]);
  assert.deepEqual(processErrors({ score: 101 }), ["score must be between 0 and 100"]);
});

test("boundaries: updatedAt equal to createdAt is valid; resolvedAt equal to createdAt is valid", () => {
  assert.deepEqual(processErrors({ updatedAt: validProcess.createdAt }), []);
  assert.deepEqual(ticketErrors(resolvedL2, { resolvedAt: resolvedL2.createdAt }), []);
});

// --- Edge cases (decision 15B) ----------------------------------------------------------------

test("edge: NaN experience, Infinity salary and an invalid date give their error and never throw", () => {
  assert.deepEqual(candidateErrors({ yearsOfExperience: Number.NaN }), ["yearsOfExperience must be between 0 and 50"]);
  assert.deepEqual(candidateErrors({ expectedSalary: Number.POSITIVE_INFINITY }), ["expectedSalary must be greater than 0"]);
  assert.deepEqual(vacancyErrors({ salaryRangeMax: Number.POSITIVE_INFINITY }), [
    "salaryRangeMax must be greater than 0",
    "salaryRangeMax must be greater than or equal to salaryRangeMin",
  ]);
  assert.doesNotThrow(() => validateSelectionProcess({ ...validProcess, createdAt: INVALID_DATE, updatedAt: INVALID_DATE }));
  assert.deepEqual(processErrors({ createdAt: INVALID_DATE, updatedAt: INVALID_DATE }), ["createdAt must be a valid date", "updatedAt must be a valid date"]);
});

test("edge: a skills list of only spaces fails; a phone of only spaces fails", () => {
  assert.deepEqual(candidateErrors({ skills: ["  "] }), ["skills must contain at least 1 skill"]);
  assert.deepEqual(candidateErrors({ phone: "   " }), ["phone must not be empty"]);
});

test("edge: several broken rules at once are all returned, in order", () => {
  assert.deepEqual(candidateErrors({ yearsOfExperience: 60, currentSalary: 0, expectedSalary: 0, skills: [], email: "x", phone: "" }), [
    "yearsOfExperience must be between 0 and 50",
    "currentSalary must be greater than 0",
    "expectedSalary must be greater than 0",
    "skills must contain at least 1 skill",
    "email must be a valid email address",
    "phone must not be empty",
  ]);
  assert.deepEqual(ticketErrors(openTicket, { clientId: "", level: "L2", escalationSummary: "", resolvedAt: new Date("2026-11-01T00:00:00Z") }), [
    "clientId must not be empty",
    "an Open ticket must not have resolvedAt",
    "resolvedAt must be on or after createdAt",
    "an L2 ticket must have an escalationSummary",
  ]);
});

// --- isValidEmail (decision 7) -------------------------------------------------------------------

test("isValidEmail: the 3 sample emails and a@b.c are valid", () => {
  for (const candidate of sampleCandidates) assert.equal(isValidEmail(candidate.email), true, candidate.email);
  assert.equal(isValidEmail("a@b.c"), true);
});

test("isValidEmail: a@b, @b.c, a@.c, a@b., 'a b@c.d', a@@b.c and the empty string are invalid", () => {
  for (const email of ["a@b", "@b.c", "a@.c", "a@b.", "a b@c.d", "a@@b.c", ""]) {
    assert.equal(isValidEmail(email), false, JSON.stringify(email));
  }
});

// --- Inputs are never changed ----------------------------------------------------------------------

test("no validator changes its input (frozen objects passed directly)", () => {
  const candidate = Object.freeze({ ...validCandidate, skills: Object.freeze([...validCandidate.skills]) as string[] });
  const vacancy = Object.freeze({ ...sampleVacancy });
  const process = Object.freeze({ ...validProcess });
  const client = Object.freeze({ ...validClient, services: Object.freeze([...validClient.services]) as ClientCompany["services"] });
  const ticket = Object.freeze({ ...openTicket });
  assert.equal(validateCandidate(candidate).valid, true);
  assert.equal(validateVacancy(vacancy).valid, true);
  assert.equal(validateSelectionProcess(process).valid, true);
  assert.equal(validateClientCompany(client).valid, true);
  assert.equal(validateSupportTicket(ticket).valid, true);
  assert.equal(validateCandidate(Object.freeze({ ...sampleInvalidCandidate })).errors.length, 2);
});

// --- Decision 17B: a preferred skill must not repeat a required one (M3-70) --------

test("vacancy rule 7: preferredSkills must not repeat a required skill (Docker required, ' docker' preferred)", () => {
  assert.deepEqual(vacancyErrors({ requiredSkills: ["Docker", "Node.js"], preferredSkills: [" docker"] }), ["preferredSkills must not repeat a required skill"]);
});

test("vacancy rule 7: the sample vacancy and every client vacancy stay valid", () => {
  for (const vacancy of [sampleVacancy, ...sampleClientVacancies]) {
    assert.ok(!validateVacancy(vacancy).errors.includes("preferredSkills must not repeat a required skill"), vacancy.id);
  }
});

// --- Decision 17C: the stricter email check (M3-76) ---------------------------------

test("17C: isValidEmail rejects ana@mail.com., ana@mail..com, .ana@mail.com, ana.@mail.com, ana..b@mail.com, ana@.mail.com", () => {
  for (const email of ["ana@mail.com.", "ana@mail..com", ".ana@mail.com", "ana.@mail.com", "ana..b@mail.com", "ana@.mail.com"]) {
    assert.equal(isValidEmail(email), false, email);
  }
});

test("17C: isValidEmail accepts the 3 sample emails, a@b.c and ana.gomez@mail.co.uk", () => {
  for (const email of [...sampleCandidates.map((candidate) => candidate.email), "a@b.c", "ana.gomez@mail.co.uk"]) {
    assert.equal(isValidEmail(email), true, email);
  }
});
