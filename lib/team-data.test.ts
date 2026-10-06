import { describe, expect, it } from "vitest";
import { teamMembers } from "./team-data";

describe("teamMembers data", () => {
  it("contains at least one team member", () => {
    expect(teamMembers.length).toBeGreaterThan(0);
  });

  it("has unique ids for each team member", () => {
    const ids = teamMembers.map((m) => m.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("has all required fields populated", () => {
    for (const member of teamMembers) {
      expect(member.id).toBeTruthy();
      expect(member.name).toBeTruthy();
      expect(member.role).toBeTruthy();
      expect(member.department).toBeTruthy();
      expect(member.location).toBeTruthy();
      expect(member.email).toMatch(/@example\.com$/);
      expect(member.focus).toBeTruthy();
    }
  });
});

