import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("renders hero title and actions", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "A tiny app for testing agent context",
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Open team directory" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Next.js docs" })).toBeInTheDocument();
  });

  it("renders exercise overview sections", () => {
    render(<Home />);

    expect(screen.getByText("Run once without context")).toBeInTheDocument();
    expect(screen.getByText("Create project context")).toBeInTheDocument();
    expect(screen.getByText("Run again with context")).toBeInTheDocument();
  });
});

