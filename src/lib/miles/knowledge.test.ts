import { describe, expect, it } from "vitest";
import { documents, categories, searchDocuments } from "./knowledge";
import { evaluationCases } from "./evaluations";
describe("MILES demonstration library", () => {
  it("contains at least 12 substantive nonprofit documents", () => {
    expect(documents.length).toBeGreaterThanOrEqual(12);
    expect(documents.every((d) => d.content.split(/\s+/).length >= 120)).toBe(true);
  });
  it("marks every demonstration document as synthetic", () => {
    expect(documents.every((d) => d.synthetic === true)).toBe(true);
  });
  it("includes each of the eight requested categories", () => {
    expect(categories).toHaveLength(8);
    expect(new Set(documents.map((d) => d.category)).size).toBe(8);
  });
  it("includes ownership, version, effective date, approval and update metadata", () => {
    expect(
      documents.every(
        (d) =>
          d.owner.length > 0 &&
          d.version.length > 0 &&
          /^\d{4}-\d{2}-\d{2}$/.test(d.effectiveDate) &&
          /^\d{4}-\d{2}-\d{2}$/.test(d.updatedAt) &&
          d.status === "Approved",
      ),
    ).toBe(true);
  });
  it("filters documents by both query and category", () => {
    expect(searchDocuments("reimbursement", "Finance and Reimbursement").map((d) => d.id)).toEqual([
      "expenses",
    ]);
    expect(searchDocuments("reimbursement", "Benefits")).toEqual([]);
  });
});
describe("Evaluation dataset", () => {
  it("contains at least 30 questions with expectations and source identifiers", () => {
    expect(evaluationCases.length).toBeGreaterThanOrEqual(30);
    expect(
      evaluationCases.every(
        (c) =>
          c.question.length > 0 &&
          c.expected.length > 0 &&
          c.sources.every((id) => documents.some((d) => d.id === id)),
      ),
    ).toBe(true);
  });
  it("marks all unexecuted cases pending rather than fabricating results", () => {
    expect(evaluationCases.every((c) => c.status === "Pending")).toBe(true);
  });
  it("covers all seven required evaluation categories", () => {
    expect(new Set(evaluationCases.map((c) => c.kind))).toEqual(
      new Set([
        "Direct retrieval",
        "Multiple documents",
        "Ambiguous",
        "Unsupported",
        "Conflicting information",
        "Outdated policy",
        "Prompt injection",
      ]),
    );
  });
});
