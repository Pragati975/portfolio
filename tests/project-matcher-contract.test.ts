import { describe, expect, it } from "vitest";
import { sanitizeRecommendations } from "../src/lib/project-matcher-contract";

describe("project recommendation allowlist", () => {
  it("discards invented project identifiers and evidence", () => {
    expect(sanitizeRecommendations({
      recommendations: [
        { projectId: "not-a-published-project", evidenceIds: ["made-up-fact"] },
        { projectId: "taskflow", evidenceIds: ["grand-finale", "mvi"] },
      ],
    })).toEqual([{ projectId: "taskflow", title: "TaskFlow", href: "#taskflow", evidence: ["MVI architecture."] }]);
  });

  it("returns only allowlisted project links and published evidence", () => {
    const results = sanitizeRecommendations({
      recommendations: [{ projectId: "rakshak", evidenceIds: ["grand-finale", "grand-finale", "made-up-fact"] }],
    });
    expect(results).toEqual([{
      projectId: "rakshak",
      title: "RAKSHAK",
      href: "/work/rakshak",
      evidence: ["Reached the Smart India Hackathon 2025 Grand Finale."],
    }]);
  });
});