import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TeamPage from "./page";
import { teamMembers } from "@/lib/team-data";

describe("Team page", () => {
  it("shows the directory summary with correct count", () => {
    render(<TeamPage />);

    expect(
      screen.getByRole("region", { name: "Directory summary" }),
    ).toHaveTextContent(`${teamMembers.length} team members`);
  });

  it.each(["name", "role", "location", "email"] as const)(
    "searches by %s without case sensitivity",
    (field) => {
      render(<TeamPage />);
      const query = teamMembers[0][field].toUpperCase();
      fireEvent.change(screen.getByRole("searchbox", { name: "Search" }), {
        target: { value: query },
      });

      const expected = teamMembers.filter((member) =>
        [member.name, member.role, member.location, member.email].some((value) =>
          value.toUpperCase().includes(query),
        ),
      );
      const directory = within(screen.getByRole("region", { name: "Team members" }));
      expect(directory.getAllByRole("article")).toHaveLength(expected.length);
      for (const member of expected) {
        expect(directory.getByRole("heading", { name: member.name })).toBeInTheDocument();
      }
    },
  );

  it("combines department and search filters and can reset them", () => {
    render(<TeamPage />);
    const member = teamMembers[0];
    fireEvent.click(screen.getByRole("button", { name: member.department }));
    expect(screen.getAllByRole("article")).toHaveLength(
      teamMembers.filter((person) => person.department === member.department).length,
    );
    expect(screen.getByRole("button", { name: member.department })).toHaveAttribute("aria-pressed", "true");

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: member.name } });
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: member.name })).toBeInTheDocument();

    const otherDepartment = teamMembers.find((person) => person.department !== member.department)!.department;
    fireEvent.click(screen.getByRole("button", { name: otherDepartment }));
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.getByText("No team members found matching your search.")).toBeInTheDocument();

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getAllByRole("article")).toHaveLength(teamMembers.length);
  });

  it("renders a card for each team member", () => {
    render(<TeamPage />);

    for (const member of teamMembers) {
      expect(screen.getByText(member.name)).toBeInTheDocument();
    }
  });
});

