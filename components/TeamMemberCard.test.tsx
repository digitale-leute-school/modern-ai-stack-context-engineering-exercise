import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TeamMemberCard } from "./TeamMemberCard";
import type { TeamMember } from "@/lib/team-data";

const makeMember = (overrides: Partial<TeamMember> = {}): TeamMember => ({
  id: "test-id",
  name: "Jane Doe",
  role: "Engineer",
  department: "Engineering",
  location: "Berlin",
  email: "jane.doe@example.com",
  focus: "Testing",
  ...overrides,
});

describe("TeamMemberCard", () => {
  it("renders member information", () => {
    const member = makeMember();
    render(<TeamMemberCard member={member} />);

    expect(screen.getByText(member.name)).toBeInTheDocument();
    expect(screen.getByText(member.role)).toBeInTheDocument();
    expect(screen.getByText(member.location)).toBeInTheDocument();
    expect(screen.getByText(member.focus)).toBeInTheDocument();
    expect(screen.getByText(member.department)).toBeInTheDocument();
  });

  it("renders email link with mailto href", () => {
    const member = makeMember();
    render(<TeamMemberCard member={member} />);

    const emailLink = screen.getByRole("link", { name: member.email });
    expect(emailLink).toHaveAttribute("href", `mailto:${member.email}`);
  });

  it("renders initials derived from the name", () => {
    const member = makeMember({ name: "Ada Lovelace" });
    render(<TeamMemberCard member={member} />);

    expect(screen.getByText("AL")).toBeInTheDocument();
  });
});

