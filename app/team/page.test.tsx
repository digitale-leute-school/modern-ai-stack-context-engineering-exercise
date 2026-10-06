import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TeamPage from "./page";
import { teamMembers } from "@/lib/team-data";

describe("Team page", () => {
  it("shows the directory summary with correct count", () => {
    render(<TeamPage />);

    expect(
      screen.getByText((content) => content.includes(`${teamMembers.length}`) && content.includes("team members")),
    ).toBeInTheDocument();
  });

  it("renders a card for each team member", () => {
    render(<TeamPage />);

    for (const member of teamMembers) {
      expect(screen.getByText(member.name)).toBeInTheDocument();
    }
  });
});

